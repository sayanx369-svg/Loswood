import type { PackageId } from "../pricing";

export type LosewoodServiceCategory =
  | "website-development"
  | "ecommerce-websites"
  | "website-redesign"
  | "business-automation"
  | "ai-integrations";

export const LOSEWOOD_AI_SERVICE_CATEGORIES: readonly LosewoodServiceCategory[] = [
  "website-development",
  "ecommerce-websites",
  "website-redesign",
  "business-automation",
  "ai-integrations",
] as const;

export type AgentModuleId =
  | "business-research"
  | "website-audit"
  | "lead-qualification"
  | "demo-website-builder"
  | "sales-conversation"
  | "pricing-proposal"
  | "payment-verification"
  | "final-website-builder"
  | "qa-security"
  | "delivery";

export const ALL_SPECIALIZED_AGENTS: readonly AgentModuleId[] = [
  "business-research",
  "website-audit",
  "lead-qualification",
  "demo-website-builder",
  "sales-conversation",
  "pricing-proposal",
  "payment-verification",
  "final-website-builder",
  "qa-security",
  "delivery",
] as const;

export type AiToolName =
  | "classify_lead_and_services"
  | "calculate_losewood_estimate"
  | "audit_public_website"
  | "generate_research_report"
  | "route_to_specialist_agent"
  | "emit_workflow_event"
  | "request_human_approval";

export const CANONICAL_APPROVAL_ACTION_TYPES = [
  "external_customer_message",
  "final_quotation",
  "discount_outside_limit",
  "customer_commitment",
  "payment_verification",
  "production_deployment",
  "destructive_db_or_domain_change",
  "payment_or_refund",
] as const;

export type ApprovalActionType = (typeof CANONICAL_APPROVAL_ACTION_TYPES)[number];

export type PermissionAction =
  | "internal_research"
  | "public_website_audit"
  | "lead_qualification"
  | "demo_website_build"
  | "draft_proposal"
  | "pricing_calculation"
  | "incoming_support_reply"
  | ApprovalActionType;

export type PermissionLevel =
  | "autonomous"
  | "autonomous_within_rules"
  | "approval_required";

export interface EventDeliveryRecord {
  id: string;
  eventId: string;
  destinationTarget: string;
  attemptNumber: number;
  status: "pending" | "retrying" | "delivered" | "failed" | "skipped";
  httpStatus?: number;
  errorMessage?: string;
  nextRetryAt?: string;
  deliveredAt?: string;
  createdAt: string;
}

export interface ApprovalRequest {
  id: string;
  action: ApprovalActionType;
  level: "approval_required";
  summary: string;
  targetAudience: string;
  blockingReason: string;
  status: "pending_owner_approval";
}

export type DomainEventType =
  | "business.discovered"
  | "business.audit_requested"
  | "business.audit_completed"
  | "lead.qualified"
  | "demo.build_requested"
  | "demo.build_completed"
  | "demo.review_required"
  | "outreach.approval_requested"
  | "customer.replied"
  | "proposal.created"
  | "payment.verification_requested"
  | "payment.verified"
  | "production.build_requested"
  | "production.qa_completed"
  | "delivery.approval_requested";

export interface LosewoodDomainEvent<TPayload = Record<string, unknown>> {
  eventId: string;
  idempotencyKey: string;
  eventType: DomainEventType;
  businessId: string;
  projectId?: string;
  taskId?: string;
  sourceAgent: AgentModuleId | "orchestrator" | "n8n_cloud";
  destinationTarget: AgentModuleId | "n8n_cloud" | "owner_approval_queue";
  timestamp: string;
  status: "pending" | "dispatched" | "completed" | "failed";
  payload: TPayload;
  deliveries?: EventDeliveryRecord[];
  /** Latest delivery status summary derived from ai_event_deliveries (never mutates event row) */
  n8nForwardStatus: "not_sent" | "delivered" | "retrying" | "failed" | "skipped";
}

export interface AgentTaskRecord {
  taskId: string;
  idempotencyKey: string;
  businessId: string;
  projectId?: string;
  agentRole: AgentModuleId;
  status: "pending" | "running" | "retrying" | "completed" | "failed" | "awaiting_approval";
  attemptCount: number;
  maxAttempts: number;
  lastError?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgentRoleSpec {
  id: AgentModuleId;
  name: string;
  responsibility: string;
  inputSchemaSummary: string;
  outputSchemaSummary: string;
  allowedTools: readonly AiToolName[];
  permissionLimits: string;
  errorHandling: string;
  statusReporting: string;
}

export interface LeadClassificationResult {
  industry: string;
  businessType: string;
  leadTier: "starter" | "growth" | "flagship" | "custom-automation";
  urgency: "immediate" | "near_term" | "exploratory";
  complexity: "low" | "medium" | "high";
  clarityScore: number;
  primaryService: LosewoodServiceCategory;
  secondaryServices: LosewoodServiceCategory[];
  summary: string;
  rationale: string;
}

export interface DraftPricingEstimate {
  packageId: PackageId;
  packageName: string;
  requestedPages: number;
  selectedFeatures: string[];
  selectedAddOns: string[];
  maintenancePlan: "none" | "essential" | "growth";
  requestedDiscountPercent: number;
  oneTimeLowInr: number;
  oneTimeHighInr: number;
  monthlyRetainerInr: number;
  deliveryEstimate: string;
  pricingNotes: string[];
  permissionLevel: "autonomous";
  finalQuoteRequiresOwnerApproval: true;
}

export interface WebsiteAuditFinding {
  targetUrl: string;
  reachable: boolean;
  statusCode?: number;
  usesHttps: boolean;
  title?: string;
  hasMetaDescription?: boolean;
  hasViewportMeta?: boolean;
  observations: string[];
  opportunities: string[];
  permissionLevel: "autonomous";
}

export interface ResearchReport {
  executiveSummary: string;
  targetCustomerProfile: string;
  positioningRecommendations: string[];
  keyConversionGaps: string[];
  recommendedPageStructure: string[];
  risksAndAssumptions: string[];
  permissionLevel: "autonomous";
}

export interface DemoBuildSpec {
  conceptName: string;
  targetSectionBlocks: string[];
  isolatedPreviewPolicy: string;
  reviewRequired: true;
  status: "concept_spec_ready_review_required";
}

export interface DraftSalesProposal {
  headline: string;
  openingSummary: string;
  recommendedScopeBullets: string[];
  supportAutoReplyDraft?: string;
  supportReplyWithinRules?: boolean;
  nextStepsForOwner: string[];
  externalSendStatus: "draft_only_approval_required" | "support_reply_within_rules";
  permissionLevel: "autonomous" | "autonomous_within_rules";
}

export interface PaymentVerificationCheck {
  paymentStatus: "not_connected_manual_verification_required" | "pending_owner_verification";
  gatewayConnected: false;
  requiresOwnerVerification: true;
  notes: string;
}

export interface WebsiteBuildingBlueprint {
  architectureSummary: string;
  recommendedStack: string[];
  pageBlueprint: string[];
  integrationsNeeded: string[];
  deploymentStatus: "staging_plan_only_owner_approval_for_prod";
}

export interface QualityAssuranceReport {
  readinessChecks: string[];
  securityAndPrivacyChecks: string[];
  complianceReminders: string[];
  passedGuardrails: boolean;
}

export interface DeliveryHandoverPlan {
  handoverArtifacts: string[];
  ownershipChecklist: string[];
  deliveryStatus: "awaiting_owner_delivery_approval";
}

export interface ExecutedToolCallRecord {
  toolName: AiToolName;
  validated: boolean;
  durationMs: number;
  outcome: "executed" | "rejected";
  note?: string;
}

export interface UsageAndCostSnapshot {
  model: string;
  promptTokens: number;
  candidatesTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  estimatedCostInr: number;
  dailyRequestsUsed: number;
  dailyRequestsLimit: number;
  dailyTokensUsed: number;
  dailyTokensLimit: number;
  dailyCostUsd: number;
  dailyCostLimitUsd: number;
}

export interface OrchestratorInput {
  businessId?: string;
  projectId?: string;
  idempotencyKey?: string;
  requestText: string;
  companyName?: string;
  targetWebsiteUrl?: string;
  industryHint?: string;
  requestedDeliverables?: string[];
  requestedDiscountPercent?: number;
  isIncomingSupportQuestion?: boolean;
  includeExternalContactIntent?: boolean;
  requestedFinalQuote?: boolean;
  requestedCommitment?: boolean;
  requestedPaymentVerification?: boolean;
  requestedDemoBuild?: boolean;
  requestedDeployment?: boolean;
  requestedDestructiveAction?: boolean;
  requestedPaymentAction?: boolean;
  dryRunWithoutModel?: boolean;
  modelOverride?: string;
  enabledToolsOverride?: AiToolName[];
}

export interface AgentModuleExecutionRecord {
  moduleId: AgentModuleId;
  label: string;
  status: "completed" | "skipped" | "awaiting_approval";
  summary: string;
}

export interface OrchestratorResult {
  runId: string;
  businessId: string;
  projectId?: string;
  timestamp: string;
  status:
    | "completed"
    | "awaiting_approval"
    | "fallback_completed"
    | "usage_limit_reached"
    | "duplicate_ignored"
    | "error";
  executionMode: "gemini" | "deterministic_fallback";
  modelUsed: string;
  knowledgeBaseVersion: string;
  knowledgeSectionsLoaded: string[];
  configuredTools: AiToolName[];
  selectedAgents: AgentModuleId[];
  leadAnalysis: LeadClassificationResult;
  researchReport: ResearchReport;
  websiteAudit?: WebsiteAuditFinding;
  demoBuildSpec?: DemoBuildSpec;
  draftEstimate: DraftPricingEstimate;
  draftProposal: DraftSalesProposal;
  paymentCheck?: PaymentVerificationCheck;
  websiteBlueprint: WebsiteBuildingBlueprint;
  qaReport: QualityAssuranceReport;
  deliveryPlan?: DeliveryHandoverPlan;
  agentModulesExecuted: AgentModuleExecutionRecord[];
  emittedEvents: LosewoodDomainEvent[];
  permissionsEvaluated: Record<PermissionAction, PermissionLevel>;
  approvalRequests: ApprovalRequest[];
  toolCalls: ExecutedToolCallRecord[];
  usageAndCost: UsageAndCostSnapshot;
  errorMessage?: string;
}

export interface RedactedAgentRunLog {
  runId: string;
  timestamp: string;
  status: OrchestratorResult["status"];
  executionMode: OrchestratorResult["executionMode"];
  modelUsed: string;
  primaryService: LosewoodServiceCategory;
  leadTier: LeadClassificationResult["leadTier"];
  packageId: PackageId;
  oneTimeLowInr: number;
  oneTimeHighInr: number;
  approvalCount: number;
  toolCallCount: number;
  totalTokens: number;
  estimatedCostUsd: number;
  durationMs: number;
  persistedToSupabase: boolean;
}
