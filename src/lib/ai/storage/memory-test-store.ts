import { randomUUID } from "node:crypto";
import type { EmitEventInput } from "../events/contracts";
import {
  CANONICAL_APPROVAL_ACTION_TYPES,
  type AgentTaskRecord,
  type EventDeliveryRecord,
  type LosewoodDomainEvent,
  type RedactedAgentRunLog,
} from "../types";
import {
  PersistenceError,
  isValidUuid,
  type BusinessLifecycleStage,
  type CreateApprovalRecordInput,
  type EnsureBusinessInput,
  type EnsureProjectInput,
  type InsertDeliveryAttemptInput,
  type LosewoodAiStore,
  type UpsertTaskInput,
} from "./types";

const APPROVAL_ACTION_SET = new Set<string>(CANONICAL_APPROVAL_ACTION_TYPES);

/**
 * Isolated development/test storage adapter that mirrors PostgreSQL FK, UUID,
 * unique idempotency, CHECK constraint, and append-only event rules strictly
 * without ever impersonating production persistence.
 */
export class InMemoryTestAiStore implements LosewoodAiStore {
  readonly kind = "memory_test" as const;

  readonly businesses = new Map<
    string,
    {
      id: string;
      externalRef?: string;
      name: string;
      industry: string;
      lifecycleStage: BusinessLifecycleStage;
      auditSummary?: Record<string, unknown>;
    }
  >();
  readonly projects = new Map<string, { id: string; businessId: string; title: string }>();
  readonly tasks = new Map<string, AgentTaskRecord>();
  readonly tasksByKey = new Map<string, AgentTaskRecord>();
  readonly events = new Map<string, LosewoodDomainEvent>();
  readonly eventsByKey = new Map<string, LosewoodDomainEvent>();
  readonly deliveries: EventDeliveryRecord[] = [];
  readonly approvals: (CreateApprovalRecordInput & { id: string; status: "pending" })[] = [];
  readonly runLogs: RedactedAgentRunLog[] = [];
  readonly completedRunKeys = new Set<string>();

  async hasCompletedRunKey(idempotencyKey: string): Promise<boolean> {
    return this.completedRunKeys.has(idempotencyKey);
  }

  async markRunKeyCompleted(idempotencyKey: string): Promise<void> {
    this.completedRunKeys.add(idempotencyKey);
  }

  async ensureBusiness(input: EnsureBusinessInput): Promise<{ businessId: string }> {
    if (input.businessId) {
      if (!isValidUuid(input.businessId)) {
        throw new PersistenceError("ensureBusiness", "businessId must be a valid UUID.");
      }
      if (!this.businesses.has(input.businessId)) {
        throw new PersistenceError(
          "ensureBusiness",
          `Foreign key missing: businessId '${input.businessId}' does not exist.`
        );
      }
      return { businessId: input.businessId };
    }

    if (input.externalRef) {
      for (const b of this.businesses.values()) {
        if (b.externalRef === input.externalRef) {
          return { businessId: b.id };
        }
      }
    }

    const id = randomUUID();
    this.businesses.set(id, {
      id,
      externalRef: input.externalRef,
      name: input.name,
      industry: input.industry,
      lifecycleStage: input.lifecycleStage ?? "discovered",
    });
    return { businessId: id };
  }

  async updateBusinessAudit(params: {
    businessId: string;
    lifecycleStage: BusinessLifecycleStage;
    auditSummary?: Record<string, unknown>;
  }): Promise<void> {
    const biz = this.businesses.get(params.businessId);
    if (!biz) {
      throw new PersistenceError("updateBusinessAudit", "Unknown businessId UUID.");
    }
    biz.lifecycleStage = params.lifecycleStage;
    biz.auditSummary = params.auditSummary;
  }

  async ensureProject(input: EnsureProjectInput): Promise<{ projectId: string }> {
    if (!isValidUuid(input.businessId) || !this.businesses.has(input.businessId)) {
      throw new PersistenceError(
        "ensureProject",
        "Foreign key violation: parent businessId does not exist."
      );
    }

    if (input.projectId) {
      if (!isValidUuid(input.projectId) || !this.projects.has(input.projectId)) {
        throw new PersistenceError("ensureProject", "Unknown projectId UUID.");
      }
      return { projectId: input.projectId };
    }

    const id = randomUUID();
    this.projects.set(id, {
      id,
      businessId: input.businessId,
      title: input.title,
    });
    return { projectId: id };
  }

  async findOrCreateTask(input: UpsertTaskInput): Promise<{
    duplicate: boolean;
    task: AgentTaskRecord;
  }> {
    if (!isValidUuid(input.businessId) || !this.businesses.has(input.businessId)) {
      throw new PersistenceError(
        "findOrCreateTask",
        "Foreign key violation: parent businessId does not exist."
      );
    }
    if (
      input.projectId &&
      (!isValidUuid(input.projectId) || !this.projects.has(input.projectId))
    ) {
      throw new PersistenceError(
        "findOrCreateTask",
        "Foreign key violation: parent projectId does not exist."
      );
    }

    const existing = this.tasksByKey.get(input.idempotencyKey);
    if (existing) {
      const duplicate =
        existing.status === "completed" || existing.status === "awaiting_approval";
      return { duplicate, task: existing };
    }

    const now = new Date().toISOString();
    const task: AgentTaskRecord = {
      taskId: randomUUID(),
      idempotencyKey: input.idempotencyKey,
      businessId: input.businessId,
      projectId: input.projectId,
      agentRole: input.agentRole,
      status: "running",
      attemptCount: 0,
      maxAttempts: input.maxAttempts,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.set(task.taskId, task);
    this.tasksByKey.set(input.idempotencyKey, task);
    return { duplicate: false, task };
  }

  async updateTaskState(params: {
    taskId: string;
    status: AgentTaskRecord["status"];
    attemptCount: number;
    outputPayload?: Record<string, unknown>;
    lastError?: string | null;
    nextRetryAt?: string | null;
  }): Promise<void> {
    const task = this.tasks.get(params.taskId);
    if (!task) {
      throw new PersistenceError("updateTaskState", "Unknown taskId UUID.");
    }
    task.status = params.status;
    task.attemptCount = params.attemptCount;
    task.lastError = params.lastError ?? undefined;
    task.updatedAt = new Date().toISOString();
  }

  async insertDomainEvent(input: EmitEventInput): Promise<{
    duplicate: boolean;
    event: LosewoodDomainEvent;
  }> {
    if (!isValidUuid(input.businessId) || !this.businesses.has(input.businessId)) {
      throw new PersistenceError(
        "insertDomainEvent",
        "Foreign key violation: businessId must reference an existing ai_businesses UUID."
      );
    }
    if (
      input.projectId &&
      (!isValidUuid(input.projectId) || !this.projects.has(input.projectId))
    ) {
      throw new PersistenceError(
        "insertDomainEvent",
        "Foreign key violation: projectId does not exist."
      );
    }
    if (
      input.taskId &&
      (!isValidUuid(input.taskId) || !this.tasks.has(input.taskId))
    ) {
      throw new PersistenceError(
        "insertDomainEvent",
        "Foreign key violation: taskId does not exist."
      );
    }

    const existing = this.eventsByKey.get(input.idempotencyKey);
    if (existing) {
      return { duplicate: true, event: existing };
    }

    const event: LosewoodDomainEvent = Object.freeze({
      eventId: randomUUID(),
      idempotencyKey: input.idempotencyKey,
      eventType: input.eventType,
      businessId: input.businessId,
      projectId: input.projectId,
      taskId: input.taskId,
      sourceAgent: input.sourceAgent,
      destinationTarget: input.destinationTarget,
      timestamp: new Date().toISOString(),
      status: input.status ?? "dispatched",
      payload: Object.freeze({ ...input.payload }),
      n8nForwardStatus: "not_sent",
    });

    this.events.set(event.eventId, event);
    this.eventsByKey.set(event.idempotencyKey, event);
    return { duplicate: false, event };
  }

  async insertEventDeliveryAttempt(
    input: InsertDeliveryAttemptInput
  ): Promise<EventDeliveryRecord> {
    if (!isValidUuid(input.eventId) || !this.events.has(input.eventId)) {
      throw new PersistenceError(
        "insertEventDeliveryAttempt",
        "Foreign key violation: eventId does not exist in ai_domain_events."
      );
    }
    const collision = this.deliveries.find(
      (d) =>
        d.eventId === input.eventId &&
        d.destinationTarget === input.destinationTarget &&
        d.attemptNumber === input.attemptNumber
    );
    if (collision) {
      throw new PersistenceError(
        "insertEventDeliveryAttempt",
        "Unique constraint violation on (event_id, destination_target, attempt_number)."
      );
    }

    const rec: EventDeliveryRecord = {
      id: randomUUID(),
      eventId: input.eventId,
      destinationTarget: input.destinationTarget,
      attemptNumber: input.attemptNumber,
      status: input.status,
      httpStatus: input.httpStatus,
      errorMessage: input.errorMessage,
      nextRetryAt: input.nextRetryAt,
      deliveredAt: input.deliveredAt,
      createdAt: new Date().toISOString(),
    };
    this.deliveries.push(rec);
    return rec;
  }

  async createApprovalRecord(input: CreateApprovalRecordInput): Promise<void> {
    if (!isValidUuid(input.businessId) || !this.businesses.has(input.businessId)) {
      throw new PersistenceError(
        "createApprovalRecord",
        "Foreign key violation: businessId does not exist."
      );
    }
    if (!APPROVAL_ACTION_SET.has(input.actionType)) {
      throw new PersistenceError(
        "createApprovalRecord",
        `CHECK constraint violation: unsupported actionType '${input.actionType}'.`
      );
    }

    this.approvals.push({
      ...input,
      id: randomUUID(),
      status: "pending",
    });
  }

  async insertAgentRunLog(entry: RedactedAgentRunLog): Promise<void> {
    this.runLogs.unshift(entry);
    if (this.runLogs.length > 50) {
      this.runLogs.length = 50;
    }
  }

  async getRecentRunLogs(limit = 25): Promise<RedactedAgentRunLog[]> {
    return this.runLogs.slice(0, limit);
  }

  async getRecentDomainEvents(limit = 25): Promise<LosewoodDomainEvent[]> {
    return Array.from(this.events.values()).reverse().slice(0, limit);
  }

  async getEventDeliveries(eventId: string): Promise<EventDeliveryRecord[]> {
    return this.deliveries.filter((d) => d.eventId === eventId);
  }
}
