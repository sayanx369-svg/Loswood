import { createHmac, timingSafeEqual } from "node:crypto";
import { isValidUuid } from "../storage/types";
import {
  ALL_SPECIALIZED_AGENTS,
  type AgentModuleId,
  type DomainEventType,
  type LosewoodDomainEvent,
} from "../types";

export const DOMAIN_EVENT_TYPES: readonly DomainEventType[] = [
  "business.discovered",
  "business.audit_requested",
  "business.audit_completed",
  "lead.qualified",
  "demo.build_requested",
  "demo.build_completed",
  "demo.review_required",
  "outreach.approval_requested",
  "customer.replied",
  "proposal.created",
  "payment.verification_requested",
  "payment.verified",
  "production.build_requested",
  "production.qa_completed",
  "delivery.approval_requested",
] as const;

const VALID_EVENT_SET = new Set<string>(DOMAIN_EVENT_TYPES);
const VALID_AGENT_SET = new Set<string>(ALL_SPECIALIZED_AGENTS);

export interface EmitEventInput<TPayload = Record<string, unknown>> {
  idempotencyKey: string;
  eventType: DomainEventType;
  businessId: string;
  projectId?: string;
  taskId?: string;
  sourceAgent: LosewoodDomainEvent["sourceAgent"];
  destinationTarget: LosewoodDomainEvent["destinationTarget"];
  status?: LosewoodDomainEvent["status"];
  payload: TPayload;
}

export function isValidDomainEventType(value: unknown): value is DomainEventType {
  return typeof value === "string" && VALID_EVENT_SET.has(value);
}

export function isValidAgentOrTarget(value: unknown): boolean {
  return (
    typeof value === "string" &&
    (VALID_AGENT_SET.has(value) ||
      value === "orchestrator" ||
      value === "n8n_cloud" ||
      value === "owner_approval_queue")
  );
}

export function validateEmitEventInput(
  raw: unknown
): { ok: true; data: EmitEventInput } | { ok: false; error: string } {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, error: "Event input must be an object." };
  }
  const obj = raw as Record<string, unknown>;

  if (typeof obj.idempotencyKey !== "string" || !obj.idempotencyKey.trim()) {
    return { ok: false, error: "idempotencyKey string is required." };
  }
  if (!isValidDomainEventType(obj.eventType)) {
    return { ok: false, error: `Invalid eventType: ${String(obj.eventType)}` };
  }
  if (!isValidUuid(obj.businessId)) {
    return {
      ok: false,
      error: "businessId must be a valid canonical UUID matching ai_businesses.",
    };
  }
  if (obj.projectId !== undefined && obj.projectId !== null && !isValidUuid(obj.projectId)) {
    return { ok: false, error: "projectId must be a valid UUID when supplied." };
  }
  if (obj.taskId !== undefined && obj.taskId !== null && !isValidUuid(obj.taskId)) {
    return { ok: false, error: "taskId must be a valid UUID when supplied." };
  }
  if (!isValidAgentOrTarget(obj.sourceAgent)) {
    return { ok: false, error: `Invalid sourceAgent: ${String(obj.sourceAgent)}` };
  }
  if (!isValidAgentOrTarget(obj.destinationTarget)) {
    return {
      ok: false,
      error: `Invalid destinationTarget: ${String(obj.destinationTarget)}`,
    };
  }

  const payload =
    typeof obj.payload === "object" && obj.payload !== null && !Array.isArray(obj.payload)
      ? (obj.payload as Record<string, unknown>)
      : {};

  return {
    ok: true,
    data: {
      idempotencyKey: obj.idempotencyKey.trim().slice(0, 180),
      eventType: obj.eventType,
      businessId: obj.businessId.trim(),
      projectId:
        typeof obj.projectId === "string" && obj.projectId.trim()
          ? obj.projectId.trim()
          : undefined,
      taskId:
        typeof obj.taskId === "string" && obj.taskId.trim()
          ? obj.taskId.trim()
          : undefined,
      sourceAgent: obj.sourceAgent as AgentModuleId | "orchestrator" | "n8n_cloud",
      destinationTarget: obj.destinationTarget as LosewoodDomainEvent["destinationTarget"],
      status:
        obj.status === "pending" ||
        obj.status === "dispatched" ||
        obj.status === "completed" ||
        obj.status === "failed"
          ? obj.status
          : "dispatched",
      payload,
    },
  };
}

export function signWebhookPayload(bodyText: string, secret: string): string {
  return createHmac("sha256", secret).update(bodyText).digest("hex");
}

export function verifyWebhookSignature(
  bodyText: string,
  signatureHex: string,
  secret: string
): boolean {
  const expected = signWebhookPayload(bodyText, secret);
  const bufA = Buffer.from(expected);
  const bufB = Buffer.from(signatureHex.trim());
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Validates optional timestamp header against a strict +/- 5 minute replay window.
 */
export function isWithinReplayWindow(
  timestampHeader: string | null,
  maxSkewMs = 5 * 60 * 1000
): boolean {
  if (!timestampHeader) return true;
  const parsedMs = Number(timestampHeader) || Date.parse(timestampHeader);
  if (!Number.isFinite(parsedMs)) return false;
  return Math.abs(Date.now() - parsedMs) <= maxSkewMs;
}
