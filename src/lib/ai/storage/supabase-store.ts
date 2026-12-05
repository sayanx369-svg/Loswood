import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getPublicSupabaseConfig } from "../../env.public";
import { getSupabaseElevatedServerKey } from "../../env.server";
import type { EmitEventInput } from "../events/contracts";
import type {
  AgentTaskRecord,
  EventDeliveryRecord,
  LosewoodDomainEvent,
  RedactedAgentRunLog,
} from "../types";
import {
  PersistenceError,
  StorageUnavailableError,
  isValidUuid,
  type CreateApprovalRecordInput,
  type EnsureBusinessInput,
  type EnsureProjectInput,
  type InsertDeliveryAttemptInput,
  type LosewoodAiStore,
  type UpsertTaskInput,
} from "./types";

function assertPrivilegedSupabaseClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new StorageUnavailableError(
      "Supabase server persistence cannot execute in browser code."
    );
  }

  const publicCfg = getPublicSupabaseConfig();
  const elevatedKey = getSupabaseElevatedServerKey();

  const missing: string[] = [];
  if (!publicCfg?.url) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!elevatedKey) missing.push("SUPABASE_SECRET_KEY");

  if (missing.length > 0 || !publicCfg || !elevatedKey) {
    throw new StorageUnavailableError(
      `Persistent Supabase server storage unavailable. Missing environment variable(s): ${missing.join(
        ", "
      )}.`,
      missing
    );
  }

  return createClient(publicCfg.url, elevatedKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function isUniqueViolation(err: { code?: string; message?: string } | null): boolean {
  return Boolean(err && (err.code === "23505" || err.message?.includes("duplicate key")));
}

export class SupabaseAiStore implements LosewoodAiStore {
  readonly kind = "supabase" as const;
  private readonly client: SupabaseClient;

  constructor(clientOverride?: SupabaseClient) {
    this.client = clientOverride ?? assertPrivilegedSupabaseClient();
  }

  async hasCompletedRunKey(idempotencyKey: string): Promise<boolean> {
    const { data, error } = await this.client
      .from("ai_domain_events")
      .select("event_id")
      .eq("idempotency_key", `run:${idempotencyKey}:complete`)
      .maybeSingle();

    if (error) {
      throw new PersistenceError("hasCompletedRunKey", error.message);
    }
    return Boolean(data);
  }

  async markRunKeyCompleted(): Promise<void> {
    // Run idempotency is backed by immutable ai_domain_events records cleanly.
  }

  async ensureBusiness(input: EnsureBusinessInput): Promise<{ businessId: string }> {
    if (input.businessId) {
      if (!isValidUuid(input.businessId)) {
        throw new PersistenceError(
          "ensureBusiness",
          "Supplied businessId must be a valid UUID."
        );
      }
      const { data: existing, error: fetchErr } = await this.client
        .from("ai_businesses")
        .select("id")
        .eq("id", input.businessId)
        .maybeSingle();
      if (fetchErr) {
        throw new PersistenceError("ensureBusiness.lookupById", fetchErr.message);
      }
      if (!existing) {
        throw new PersistenceError(
          "ensureBusiness",
          `Referenced businessId '${input.businessId}' does not exist in ai_businesses.`
        );
      }
      return { businessId: existing.id as string };
    }

    if (input.externalRef) {
      const { data: existingByRef, error: refErr } = await this.client
        .from("ai_businesses")
        .select("id")
        .eq("external_ref", input.externalRef)
        .maybeSingle();
      if (refErr) {
        throw new PersistenceError("ensureBusiness.lookupByRef", refErr.message);
      }
      if (existingByRef?.id) {
        return { businessId: existingByRef.id as string };
      }
    }

    const { data: inserted, error: insertErr } = await this.client
      .from("ai_businesses")
      .insert({
        external_ref: input.externalRef ?? null,
        name: input.name,
        industry: input.industry,
        public_website_url: input.publicWebsiteUrl ?? null,
        lifecycle_stage: input.lifecycleStage ?? "discovered",
      })
      .select("id")
      .single();

    if (insertErr || !inserted?.id) {
      throw new PersistenceError(
        "ensureBusiness.insert",
        insertErr?.message ?? "Insert returned no UUID."
      );
    }

    return { businessId: inserted.id as string };
  }

  async updateBusinessAudit(params: {
    businessId: string;
    lifecycleStage: EnsureBusinessInput["lifecycleStage"];
    auditSummary?: Record<string, unknown>;
  }): Promise<void> {
    if (!isValidUuid(params.businessId)) {
      throw new PersistenceError("updateBusinessAudit", "Invalid businessId UUID.");
    }
    const { error } = await this.client
      .from("ai_businesses")
      .update({
        lifecycle_stage: params.lifecycleStage ?? "audited",
        ...(params.auditSummary ? { latest_audit_summary: params.auditSummary } : {}),
      })
      .eq("id", params.businessId);

    if (error) {
      throw new PersistenceError("updateBusinessAudit", error.message);
    }
  }

  async ensureProject(input: EnsureProjectInput): Promise<{ projectId: string }> {
    if (!isValidUuid(input.businessId)) {
      throw new PersistenceError("ensureProject", "Invalid parent businessId UUID.");
    }

    if (input.projectId) {
      if (!isValidUuid(input.projectId)) {
        throw new PersistenceError("ensureProject", "Supplied projectId must be a valid UUID.");
      }
      const { data: existing, error: fetchErr } = await this.client
        .from("ai_projects")
        .select("id")
        .eq("id", input.projectId)
        .eq("business_id", input.businessId)
        .maybeSingle();
      if (fetchErr) {
        throw new PersistenceError("ensureProject.lookup", fetchErr.message);
      }
      if (!existing) {
        throw new PersistenceError(
          "ensureProject",
          `Referenced projectId '${input.projectId}' does not exist under business '${input.businessId}'.`
        );
      }
      return { projectId: existing.id as string };
    }

    const { data: inserted, error: insertErr } = await this.client
      .from("ai_projects")
      .insert({
        business_id: input.businessId,
        title: input.title,
        primary_service: input.primaryService,
        package_id: input.packageId,
        draft_low_inr: input.draftLowInr,
        draft_high_inr: input.draftHighInr,
        project_status: input.projectStatus ?? "scoping",
      })
      .select("id")
      .single();

    if (insertErr || !inserted?.id) {
      throw new PersistenceError(
        "ensureProject.insert",
        insertErr?.message ?? "Insert returned no project UUID."
      );
    }

    return { projectId: inserted.id as string };
  }

  async findOrCreateTask(input: UpsertTaskInput): Promise<{
    duplicate: boolean;
    task: AgentTaskRecord;
  }> {
    if (!isValidUuid(input.businessId)) {
      throw new PersistenceError("findOrCreateTask", "Invalid businessId UUID.");
    }
    if (input.projectId && !isValidUuid(input.projectId)) {
      throw new PersistenceError("findOrCreateTask", "Invalid projectId UUID.");
    }

    const { data: existing, error: lookupErr } = await this.client
      .from("ai_agent_tasks")
      .select(
        "id, idempotency_key, business_id, project_id, agent_role, status, attempt_count, max_attempts, last_error, created_at, updated_at"
      )
      .eq("idempotency_key", input.idempotencyKey)
      .maybeSingle();

    if (lookupErr) {
      throw new PersistenceError("findOrCreateTask.lookup", lookupErr.message);
    }

    if (
      existing &&
      (existing.status === "completed" || existing.status === "awaiting_approval")
    ) {
      return {
        duplicate: true,
        task: {
          taskId: existing.id as string,
          idempotencyKey: existing.idempotency_key as string,
          businessId: existing.business_id as string,
          projectId: (existing.project_id as string | null) ?? undefined,
          agentRole: existing.agent_role as AgentTaskRecord["agentRole"],
          status: existing.status as AgentTaskRecord["status"],
          attemptCount: existing.attempt_count as number,
          maxAttempts: existing.max_attempts as number,
          lastError: (existing.last_error as string | null) ?? undefined,
          createdAt: existing.created_at as string,
          updatedAt: existing.updated_at as string,
        },
      };
    }

    if (existing) {
      return {
        duplicate: false,
        task: {
          taskId: existing.id as string,
          idempotencyKey: existing.idempotency_key as string,
          businessId: existing.business_id as string,
          projectId: (existing.project_id as string | null) ?? undefined,
          agentRole: existing.agent_role as AgentTaskRecord["agentRole"],
          status: existing.status as AgentTaskRecord["status"],
          attemptCount: existing.attempt_count as number,
          maxAttempts: existing.max_attempts as number,
          lastError: (existing.last_error as string | null) ?? undefined,
          createdAt: existing.created_at as string,
          updatedAt: existing.updated_at as string,
        },
      };
    }

    const { data: created, error: createErr } = await this.client
      .from("ai_agent_tasks")
      .insert({
        idempotency_key: input.idempotencyKey,
        business_id: input.businessId,
        project_id: input.projectId ?? null,
        agent_role: input.agentRole,
        status: "running",
        attempt_count: 0,
        max_attempts: input.maxAttempts,
        input_payload: input.inputPayload,
      })
      .select(
        "id, idempotency_key, business_id, project_id, agent_role, status, attempt_count, max_attempts, last_error, created_at, updated_at"
      )
      .single();

    if (createErr || !created) {
      throw new PersistenceError(
        "findOrCreateTask.insert",
        createErr?.message ?? "Insert failed."
      );
    }

    return {
      duplicate: false,
      task: {
        taskId: created.id as string,
        idempotencyKey: created.idempotency_key as string,
        businessId: created.business_id as string,
        projectId: (created.project_id as string | null) ?? undefined,
        agentRole: created.agent_role as AgentTaskRecord["agentRole"],
        status: created.status as AgentTaskRecord["status"],
        attemptCount: created.attempt_count as number,
        maxAttempts: created.max_attempts as number,
        lastError: (created.last_error as string | null) ?? undefined,
        createdAt: created.created_at as string,
        updatedAt: created.updated_at as string,
      },
    };
  }

  async updateTaskState(params: {
    taskId: string;
    status: AgentTaskRecord["status"];
    attemptCount: number;
    outputPayload?: Record<string, unknown>;
    lastError?: string | null;
    nextRetryAt?: string | null;
  }): Promise<void> {
    if (!isValidUuid(params.taskId)) {
      throw new PersistenceError("updateTaskState", "Invalid taskId UUID.");
    }

    const { error } = await this.client
      .from("ai_agent_tasks")
      .update({
        status: params.status,
        attempt_count: params.attemptCount,
        ...(params.outputPayload !== undefined
          ? { output_payload: params.outputPayload }
          : {}),
        last_error: params.lastError ?? null,
        next_retry_at: params.nextRetryAt ?? null,
      })
      .eq("id", params.taskId);

    if (error) {
      throw new PersistenceError("updateTaskState", error.message);
    }
  }

  async insertDomainEvent(input: EmitEventInput): Promise<{
    duplicate: boolean;
    event: LosewoodDomainEvent;
  }> {
    if (!isValidUuid(input.businessId)) {
      throw new PersistenceError("insertDomainEvent", "businessId must be a valid UUID.");
    }
    if (input.projectId && !isValidUuid(input.projectId)) {
      throw new PersistenceError("insertDomainEvent", "projectId must be a valid UUID.");
    }
    if (input.taskId && !isValidUuid(input.taskId)) {
      throw new PersistenceError("insertDomainEvent", "taskId must be a valid UUID.");
    }

    const { data: inserted, error } = await this.client
      .from("ai_domain_events")
      .insert({
        idempotency_key: input.idempotencyKey,
        event_type: input.eventType,
        business_id: input.businessId,
        project_id: input.projectId ?? null,
        task_id: input.taskId ?? null,
        source_agent: input.sourceAgent,
        destination_target: input.destinationTarget,
        status: input.status ?? "dispatched",
        payload: input.payload,
        n8n_dispatch_status: "not_sent",
      })
      .select(
        "event_id, idempotency_key, event_type, business_id, project_id, task_id, source_agent, destination_target, occurred_at, status, payload"
      )
      .single();

    if (error) {
      if (isUniqueViolation(error)) {
        const { data: existing, error: fetchErr } = await this.client
          .from("ai_domain_events")
          .select(
            "event_id, idempotency_key, event_type, business_id, project_id, task_id, source_agent, destination_target, occurred_at, status, payload"
          )
          .eq("idempotency_key", input.idempotencyKey)
          .single();

        if (fetchErr || !existing) {
          throw new PersistenceError(
            "insertDomainEvent.fetchDuplicate",
            fetchErr?.message ?? "Unable to fetch existing event."
          );
        }

        return {
          duplicate: true,
          event: {
            eventId: existing.event_id as string,
            idempotencyKey: existing.idempotency_key as string,
            eventType: existing.event_type as LosewoodDomainEvent["eventType"],
            businessId: existing.business_id as string,
            projectId: (existing.project_id as string | null) ?? undefined,
            taskId: (existing.task_id as string | null) ?? undefined,
            sourceAgent: existing.source_agent as LosewoodDomainEvent["sourceAgent"],
            destinationTarget:
              existing.destination_target as LosewoodDomainEvent["destinationTarget"],
            timestamp: existing.occurred_at as string,
            status: existing.status as LosewoodDomainEvent["status"],
            payload: (existing.payload as Record<string, unknown>) ?? {},
            n8nForwardStatus: "not_sent",
          },
        };
      }
      throw new PersistenceError("insertDomainEvent.insert", error.message);
    }

    return {
      duplicate: false,
      event: {
        eventId: inserted.event_id as string,
        idempotencyKey: inserted.idempotency_key as string,
        eventType: inserted.event_type as LosewoodDomainEvent["eventType"],
        businessId: inserted.business_id as string,
        projectId: (inserted.project_id as string | null) ?? undefined,
        taskId: (inserted.task_id as string | null) ?? undefined,
        sourceAgent: inserted.source_agent as LosewoodDomainEvent["sourceAgent"],
        destinationTarget:
          inserted.destination_target as LosewoodDomainEvent["destinationTarget"],
        timestamp: inserted.occurred_at as string,
        status: inserted.status as LosewoodDomainEvent["status"],
        payload: (inserted.payload as Record<string, unknown>) ?? {},
        n8nForwardStatus: "not_sent",
      },
    };
  }

  async insertEventDeliveryAttempt(
    input: InsertDeliveryAttemptInput
  ): Promise<EventDeliveryRecord> {
    if (!isValidUuid(input.eventId)) {
      throw new PersistenceError("insertEventDeliveryAttempt", "Invalid eventId UUID.");
    }

    const { data, error } = await this.client
      .from("ai_event_deliveries")
      .insert({
        event_id: input.eventId,
        destination_target: input.destinationTarget,
        attempt_number: input.attemptNumber,
        status: input.status,
        http_status: input.httpStatus ?? null,
        error_message: input.errorMessage ?? null,
        next_retry_at: input.nextRetryAt ?? null,
        delivered_at: input.deliveredAt ?? null,
      })
      .select(
        "id, event_id, destination_target, attempt_number, status, http_status, error_message, next_retry_at, delivered_at, created_at"
      )
      .single();

    if (error || !data) {
      throw new PersistenceError(
        "insertEventDeliveryAttempt",
        error?.message ?? "Insert failed."
      );
    }

    return {
      id: data.id as string,
      eventId: data.event_id as string,
      destinationTarget: data.destination_target as string,
      attemptNumber: data.attempt_number as number,
      status: data.status as EventDeliveryRecord["status"],
      httpStatus: (data.http_status as number | null) ?? undefined,
      errorMessage: (data.error_message as string | null) ?? undefined,
      nextRetryAt: (data.next_retry_at as string | null) ?? undefined,
      deliveredAt: (data.delivered_at as string | null) ?? undefined,
      createdAt: data.created_at as string,
    };
  }

  async createApprovalRecord(input: CreateApprovalRecordInput): Promise<void> {
    if (!isValidUuid(input.businessId)) {
      throw new PersistenceError("createApprovalRecord", "Invalid businessId UUID.");
    }
    const { error } = await this.client.from("ai_approval_requests").insert({
      business_id: input.businessId,
      project_id: input.projectId && isValidUuid(input.projectId) ? input.projectId : null,
      task_id: input.taskId && isValidUuid(input.taskId) ? input.taskId : null,
      event_id: input.eventId && isValidUuid(input.eventId) ? input.eventId : null,
      action_type: input.actionType,
      status: "pending",
      summary: input.summary,
      blocking_reason: input.blockingReason,
      requested_discount_pct: input.requestedDiscountPct ?? null,
    });

    if (error) {
      throw new PersistenceError("createApprovalRecord", error.message);
    }
  }

  async insertAgentRunLog(entry: RedactedAgentRunLog): Promise<void> {
    const { error } = await this.client.from("ai_agent_runs").insert({
      run_id: entry.runId,
      created_at: entry.timestamp,
      status: entry.status,
      execution_mode: entry.executionMode,
      model_used: entry.modelUsed,
      primary_service: entry.primaryService,
      lead_tier: entry.leadTier,
      package_id: entry.packageId,
      one_time_low_inr: entry.oneTimeLowInr,
      one_time_high_inr: entry.oneTimeHighInr,
      approval_count: entry.approvalCount,
      tool_call_count: entry.toolCallCount,
      total_tokens: entry.totalTokens,
      estimated_cost_usd: entry.estimatedCostUsd,
      duration_ms: entry.durationMs,
    });

    if (error) {
      throw new PersistenceError("insertAgentRunLog", error.message);
    }
  }

  async getRecentRunLogs(limit = 25): Promise<RedactedAgentRunLog[]> {
    const { data, error } = await this.client
      .from("ai_agent_runs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw new PersistenceError("getRecentRunLogs", error.message);
    }

    return (data ?? []).map((row) => ({
      runId: row.run_id as string,
      timestamp: row.created_at as string,
      status: row.status as RedactedAgentRunLog["status"],
      executionMode: row.execution_mode as RedactedAgentRunLog["executionMode"],
      modelUsed: row.model_used as string,
      primaryService: row.primary_service as RedactedAgentRunLog["primaryService"],
      leadTier: row.lead_tier as RedactedAgentRunLog["leadTier"],
      packageId: row.package_id as RedactedAgentRunLog["packageId"],
      oneTimeLowInr: row.one_time_low_inr as number,
      oneTimeHighInr: row.one_time_high_inr as number,
      approvalCount: row.approval_count as number,
      toolCallCount: row.tool_call_count as number,
      totalTokens: row.total_tokens as number,
      estimatedCostUsd: Number(row.estimated_cost_usd),
      durationMs: row.duration_ms as number,
      persistedToSupabase: true,
    }));
  }

  async getRecentDomainEvents(limit = 25): Promise<LosewoodDomainEvent[]> {
    const { data, error } = await this.client
      .from("ai_domain_events")
      .select(
        "event_id, idempotency_key, event_type, business_id, project_id, task_id, source_agent, destination_target, occurred_at, status, payload"
      )
      .order("occurred_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw new PersistenceError("getRecentDomainEvents", error.message);
    }

    return (data ?? []).map((row) => ({
      eventId: row.event_id as string,
      idempotencyKey: row.idempotency_key as string,
      eventType: row.event_type as LosewoodDomainEvent["eventType"],
      businessId: row.business_id as string,
      projectId: (row.project_id as string | null) ?? undefined,
      taskId: (row.task_id as string | null) ?? undefined,
      sourceAgent: row.source_agent as LosewoodDomainEvent["sourceAgent"],
      destinationTarget:
        row.destination_target as LosewoodDomainEvent["destinationTarget"],
      timestamp: row.occurred_at as string,
      status: row.status as LosewoodDomainEvent["status"],
      payload: (row.payload as Record<string, unknown>) ?? {},
      n8nForwardStatus: "not_sent",
    }));
  }

  async getEventDeliveries(eventId: string): Promise<EventDeliveryRecord[]> {
    if (!isValidUuid(eventId)) {
      throw new PersistenceError("getEventDeliveries", "Invalid eventId UUID.");
    }
    const { data, error } = await this.client
      .from("ai_event_deliveries")
      .select("*")
      .eq("event_id", eventId)
      .order("attempt_number", { ascending: true });

    if (error) {
      throw new PersistenceError("getEventDeliveries", error.message);
    }

    return (data ?? []).map((d) => ({
      id: d.id as string,
      eventId: d.event_id as string,
      destinationTarget: d.destination_target as string,
      attemptNumber: d.attempt_number as number,
      status: d.status as EventDeliveryRecord["status"],
      httpStatus: (d.http_status as number | null) ?? undefined,
      errorMessage: (d.error_message as string | null) ?? undefined,
      nextRetryAt: (d.next_retry_at as string | null) ?? undefined,
      deliveredAt: (d.delivered_at as string | null) ?? undefined,
      createdAt: d.created_at as string,
    }));
  }
}
