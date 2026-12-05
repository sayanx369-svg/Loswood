import { redactSensitiveText } from "../logger";
import type { LosewoodAiStore } from "../storage/types";
import type {
  AgentModuleId,
  AgentTaskRecord,
  EventDeliveryRecord,
  LosewoodDomainEvent,
} from "../types";
import { signWebhookPayload, type EmitEventInput } from "./contracts";

export interface WebhookSenderResult {
  delivered: boolean;
  httpStatus?: number;
  errorMessage?: string;
}

export type WebhookTransport = (
  url: string,
  headers: Record<string, string>,
  body: string
) => Promise<WebhookSenderResult>;

async function defaultHttpWebhookTransport(
  url: string,
  headers: Record<string, string>,
  body: string
): Promise<WebhookSenderResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body,
      signal: controller.signal,
    });
    return {
      delivered: res.ok,
      httpStatus: res.status,
      errorMessage: res.ok ? undefined : `Webhook returned HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      delivered: false,
      errorMessage:
        err instanceof Error ? redactSensitiveText(err.message) : "Webhook request failed",
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Emits an append-only domain event into the persistent store and records
 * webhook delivery attempts separately in `ai_event_deliveries`.
 * Never mutates the original event row during delivery retries.
 */
export async function emitDomainEvent<TPayload = Record<string, unknown>>(
  store: LosewoodAiStore,
  input: EmitEventInput<TPayload>,
  options?: {
    skipN8nForward?: boolean;
    maxDeliveryAttempts?: number;
    transportOverride?: WebhookTransport;
  }
): Promise<{
  duplicate: boolean;
  event: LosewoodDomainEvent<TPayload>;
  deliveries: EventDeliveryRecord[];
}> {
  const { duplicate, event } = await store.insertDomainEvent(
    input as EmitEventInput
  );

  if (duplicate) {
    const existingDeliveries = await store.getEventDeliveries(event.eventId);
    const latest = existingDeliveries.at(-1);
    return {
      duplicate: true,
      event: {
        ...(event as LosewoodDomainEvent<TPayload>),
        deliveries: existingDeliveries,
        n8nForwardStatus:
          latest?.status === "pending" ? "not_sent" : latest?.status ?? "skipped",
      },
      deliveries: existingDeliveries,
    };
  }

  const deliveries: EventDeliveryRecord[] = [];
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();

  if (options?.skipN8nForward || !webhookUrl) {
    const rec = await store.insertEventDeliveryAttempt({
      eventId: event.eventId,
      destinationTarget: webhookUrl ? "n8n_cloud" : "n8n_unconfigured",
      attemptNumber: 1,
      status: "skipped",
      errorMessage: webhookUrl
        ? "Delivery skipped by dry-run or internal ingest option."
        : "N8N_WEBHOOK_URL not configured.",
    });
    deliveries.push(rec);
    return {
      duplicate: false,
      event: {
        ...(event as LosewoodDomainEvent<TPayload>),
        deliveries,
        n8nForwardStatus: "skipped",
      },
      deliveries,
    };
  }

  const maxAttempts = Math.max(1, Math.min(3, options?.maxDeliveryAttempts ?? 2));
  const transport = options?.transportOverride ?? defaultHttpWebhookTransport;
  const serialized = JSON.stringify(event);

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "x-losewood-event": event.eventType,
      "x-losewood-event-id": event.eventId,
      "x-losewood-timestamp": new Date().toISOString(),
    };
    const secret = process.env.LOSEWOOD_N8N_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers["x-losewood-signature"] = signWebhookPayload(serialized, secret);
    }

    const res = await transport(webhookUrl, headers, serialized);
    const hasMoreRetries = !res.delivered && attempt < maxAttempts;
    const deliveryStatus: EventDeliveryRecord["status"] = res.delivered
      ? "delivered"
      : hasMoreRetries
      ? "retrying"
      : "failed";

    const rec = await store.insertEventDeliveryAttempt({
      eventId: event.eventId,
      destinationTarget: "n8n_cloud",
      attemptNumber: attempt,
      status: deliveryStatus,
      httpStatus: res.httpStatus,
      errorMessage: res.errorMessage,
      nextRetryAt: hasMoreRetries
        ? new Date(Date.now() + 100 * attempt).toISOString()
        : undefined,
      deliveredAt: res.delivered ? new Date().toISOString() : undefined,
    });
    deliveries.push(rec);

    if (res.delivered) break;
    if (hasMoreRetries) {
      await new Promise((r) => setTimeout(r, 40 * attempt));
    }
  }

  const latestStatus = deliveries.at(-1)?.status ?? "failed";
  return {
    duplicate: false,
    event: {
      ...(event as LosewoodDomainEvent<TPayload>),
      deliveries,
      n8nForwardStatus: latestStatus === "pending" ? "not_sent" : latestStatus,
    },
    deliveries,
  };
}

/**
 * Persists agent task creation, deduplicates completed tasks, and persists
 * retry/completed/failed transitions directly into the store.
 */
export async function executeAgentTaskWithDedupeAndRetry<TOutput>(
  store: LosewoodAiStore,
  params: {
    idempotencyKey: string;
    businessId: string;
    projectId?: string;
    agentRole: AgentModuleId;
    maxAttempts?: number;
    inputPayload?: Record<string, unknown>;
    handler: () => Promise<TOutput> | TOutput;
  }
): Promise<{
  duplicate: boolean;
  task: AgentTaskRecord;
  output?: TOutput;
}> {
  const maxAttempts = Math.max(1, Math.min(4, params.maxAttempts ?? 3));
  const { duplicate, task } = await store.findOrCreateTask({
    idempotencyKey: params.idempotencyKey,
    businessId: params.businessId,
    projectId: params.projectId,
    agentRole: params.agentRole,
    maxAttempts,
    inputPayload: params.inputPayload ?? {},
  });

  if (duplicate) {
    return { duplicate: true, task };
  }

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const output = await params.handler();
      task.attemptCount = attempt;
      task.status = "completed";
      task.lastError = undefined;
      task.updatedAt = new Date().toISOString();

      await store.updateTaskState({
        taskId: task.taskId,
        status: "completed",
        attemptCount: attempt,
        outputPayload:
          typeof output === "object" && output !== null
            ? (output as Record<string, unknown>)
            : { value: output as unknown },
        lastError: null,
        nextRetryAt: null,
      });

      return { duplicate: false, task, output };
    } catch (err) {
      const errText =
        err instanceof Error
          ? redactSensitiveText(err.message)
          : "Agent execution error";
      task.attemptCount = attempt;
      task.lastError = errText;

      if (attempt < maxAttempts) {
        const nextRetryAt = new Date(Date.now() + 40 * attempt).toISOString();
        task.status = "retrying";
        await store.updateTaskState({
          taskId: task.taskId,
          status: "retrying",
          attemptCount: attempt,
          lastError: errText,
          nextRetryAt,
        });
        await new Promise((r) => setTimeout(r, 40 * attempt));
      } else {
        task.status = "failed";
        await store.updateTaskState({
          taskId: task.taskId,
          status: "failed",
          attemptCount: attempt,
          lastError: errText,
          nextRetryAt: null,
        });
        throw err;
      }
    }
  }

  return { duplicate: false, task };
}
