import type {
  AgentModuleId,
  AgentTaskRecord,
  ApprovalActionType,
  EventDeliveryRecord,
  LosewoodDomainEvent,
  LosewoodServiceCategory,
  RedactedAgentRunLog,
} from "../types";
import type { EmitEventInput } from "../events/contracts";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

export class StorageUnavailableError extends Error {
  readonly missingVars: string[];

  constructor(message: string, missingVars: string[] = []) {
    super(message);
    this.name = "StorageUnavailableError";
    this.missingVars = missingVars;
  }
}

export class PersistenceError extends Error {
  readonly operation: string;

  constructor(operation: string, message: string) {
    super(`Persistence failed during ${operation}: ${message}`);
    this.name = "PersistenceError";
    this.operation = operation;
  }
}

export type BusinessLifecycleStage =
  | "discovered"
  | "audited"
  | "qualified"
  | "demo_built"
  | "proposal_drafted"
  | "active_client"
  | "archived";

export type ProjectLifecycleStatus =
  | "scoping"
  | "demo_in_progress"
  | "demo_review_required"
  | "proposal_pending_approval"
  | "payment_pending_verification"
  | "production_build"
  | "qa_completed"
  | "delivery_pending_approval"
  | "delivered"
  | "on_hold";

export interface EnsureBusinessInput {
  businessId?: string;
  externalRef?: string;
  name: string;
  industry: string;
  publicWebsiteUrl?: string;
  lifecycleStage?: BusinessLifecycleStage;
}

export interface EnsureProjectInput {
  projectId?: string;
  businessId: string;
  title: string;
  primaryService: LosewoodServiceCategory;
  packageId: string;
  draftLowInr: number;
  draftHighInr: number;
  projectStatus?: ProjectLifecycleStatus;
}

export interface UpsertTaskInput {
  idempotencyKey: string;
  businessId: string;
  projectId?: string;
  agentRole: AgentModuleId;
  maxAttempts: number;
  inputPayload: Record<string, unknown>;
}

export interface CreateApprovalRecordInput {
  businessId: string;
  projectId?: string;
  taskId?: string;
  eventId?: string;
  actionType: ApprovalActionType;
  summary: string;
  blockingReason: string;
  requestedDiscountPct?: number;
}

export interface InsertDeliveryAttemptInput {
  eventId: string;
  destinationTarget: string;
  attemptNumber: number;
  status: EventDeliveryRecord["status"];
  httpStatus?: number;
  errorMessage?: string;
  nextRetryAt?: string;
  deliveredAt?: string;
}

export interface LosewoodAiStore {
  readonly kind: "supabase" | "memory_test";
  hasCompletedRunKey(idempotencyKey: string): Promise<boolean>;
  markRunKeyCompleted(idempotencyKey: string): Promise<void>;
  ensureBusiness(input: EnsureBusinessInput): Promise<{ businessId: string }>;
  updateBusinessAudit(params: {
    businessId: string;
    lifecycleStage: BusinessLifecycleStage;
    auditSummary?: Record<string, unknown>;
  }): Promise<void>;
  ensureProject(input: EnsureProjectInput): Promise<{ projectId: string }>;
  findOrCreateTask(input: UpsertTaskInput): Promise<{
    duplicate: boolean;
    task: AgentTaskRecord;
  }>;
  updateTaskState(params: {
    taskId: string;
    status: AgentTaskRecord["status"];
    attemptCount: number;
    outputPayload?: Record<string, unknown>;
    lastError?: string | null;
    nextRetryAt?: string | null;
  }): Promise<void>;
  insertDomainEvent(input: EmitEventInput): Promise<{
    duplicate: boolean;
    event: LosewoodDomainEvent;
  }>;
  insertEventDeliveryAttempt(
    input: InsertDeliveryAttemptInput
  ): Promise<EventDeliveryRecord>;
  createApprovalRecord(input: CreateApprovalRecordInput): Promise<void>;
  insertAgentRunLog(entry: RedactedAgentRunLog): Promise<void>;
  getRecentRunLogs(limit?: number): Promise<RedactedAgentRunLog[]>;
  getRecentDomainEvents(limit?: number): Promise<LosewoodDomainEvent[]>;
  getEventDeliveries(eventId: string): Promise<EventDeliveryRecord[]>;
}
