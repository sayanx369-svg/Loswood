import type { AgentModuleId, AgentRoleSpec } from "../types";

export const AGENT_ROLE_REGISTRY: Record<AgentModuleId, AgentRoleSpec> = {
  "business-research": {
    id: "business-research",
    name: "Business Research Agent",
    responsibility:
      "Analyzes prospect business context, target Indian customer persona, positioning opportunities, and recommended information architecture.",
    inputSchemaSummary: "{ input: OrchestratorInput, classification: LeadClassificationResult }",
    outputSchemaSummary: "ResearchReport { executiveSummary, targetCustomerProfile, positioningRecommendations[], keyConversionGaps[], recommendedPageStructure[], risksAndAssumptions[] }",
    allowedTools: ["generate_research_report"],
    permissionLimits: "Autonomous for internal research only; cannot invent client stats/testimonials or contact leads.",
    errorHandling: "Falls back to structured industry positioning template if model research generation fails.",
    statusReporting: "Emits task telemetry & business.discovered context into shared Supabase/event store.",
  },
  "website-audit": {
    id: "website-audit",
    name: "Website Audit Agent",
    responsibility:
      "Inspects public HTTP/HTTPS prospect websites safely (HTTPS, page title, meta tags, viewport readiness, and UX gaps).",
    inputSchemaSummary: "{ targetWebsiteUrl?: string, dryRunWithoutModel?: boolean }",
    outputSchemaSummary: "WebsiteAuditFinding { targetUrl, reachable, statusCode, usesHttps, observations[], opportunities[] }",
    allowedTools: ["audit_public_website"],
    permissionLimits: "Autonomous read-only public inspection; strictly SSRF-filtered (blocks localhost/RFC1918/private hosts).",
    errorHandling: "5-second AbortController fetch timeout; degrades cleanly to reachability note on blocked/offline URLs.",
    statusReporting: "Emits business.audit_requested and business.audit_completed events.",
  },
  "lead-qualification": {
    id: "lead-qualification",
    name: "Lead Qualification Agent",
    responsibility:
      "Parses raw customer enquiry text, classifies industry/urgency/complexity, scores clarity, and maps to Losewood service categories.",
    inputSchemaSummary: "{ requestText, companyName?, industryHint?, targetWebsiteUrl? }",
    outputSchemaSummary: "LeadClassificationResult { industry, businessType, leadTier, urgency, complexity, clarityScore, primaryService, secondaryServices[] }",
    allowedTools: ["classify_lead_and_services"],
    permissionLimits: "Autonomous internal classification only; cannot send external outreach.",
    errorHandling: "Strict enum/range schema validation; falls back to deterministic keyword+heuristic classifier on invalid model args.",
    statusReporting: "Emits lead.qualified domain event to downstream sales/pricing agents.",
  },
  "demo-website-builder": {
    id: "demo-website-builder",
    name: "Demo Website Builder Agent",
    responsibility:
      "Designs an isolated showcase concept specification matching Losewood portfolio standards before full production engineering.",
    inputSchemaSummary: "{ input: OrchestratorInput, classification, researchReport }",
    outputSchemaSummary: "DemoBuildSpec { conceptName, targetSectionBlocks[], isolatedPreviewPolicy, reviewRequired: true }",
    allowedTools: ["generate_research_report", "emit_workflow_event"],
    permissionLimits: "Autonomous for isolated concept specs; cannot deploy to live production without owner review.",
    errorHandling: "Returns safe scoped concept specification aligned with selected service tier.",
    statusReporting: "Emits demo.build_requested, demo.build_completed, and demo.review_required events.",
  },
  "sales-conversation": {
    id: "sales-conversation",
    name: "Sales Conversation Agent",
    responsibility:
      "Prepares internal proposal drafts for leads and answers strictly rule-bounded incoming support FAQs without committing discounts or sending cold messages.",
    inputSchemaSummary: "{ input: OrchestratorInput, classification, estimate }",
    outputSchemaSummary: "DraftSalesProposal { headline, openingSummary, recommendedScopeBullets[], supportAutoReplyDraft?, externalSendStatus }",
    allowedTools: ["classify_lead_and_services", "request_human_approval"],
    permissionLimits: "Support replies allowed within verified FAQ/pricing rules; ANY new outbound sales outreach or commitment requires owner approval.",
    errorHandling: "Flags unapproved discount/commitment requests cleanly into owner approval queue.",
    statusReporting: "Emits outreach.approval_requested or logs support draft evaluation.",
  },
  "pricing-proposal": {
    id: "pricing-proposal",
    name: "Pricing & Proposal Agent",
    responsibility:
      "Computes realistic INR starting estimates strictly from src/lib/pricing.ts rules and guards autonomous discount caps (0%).",
    inputSchemaSummary: "{ input: OrchestratorInput, classification, requestedDiscountPercent? }",
    outputSchemaSummary: "DraftPricingEstimate { packageId, packageName, requestedPages, oneTimeLowInr, oneTimeHighInr, monthlyRetainerInr, deliveryEstimate }",
    allowedTools: ["calculate_losewood_estimate", "request_human_approval"],
    permissionLimits: "Autonomous only for draft estimates within configured rules; final quotations and discounts >0% require owner approval.",
    errorHandling: "Rejects invalid package/add-on/page counts server-side and normalizes to safe baseline range.",
    statusReporting: "Emits proposal.created event and approval gate if final quotation or discount requested.",
  },
  "payment-verification": {
    id: "payment-verification",
    name: "Payment Verification Agent",
    responsibility:
      "Tracks milestone payment verification gates prior to production build kickoff without activating live payment gateways.",
    inputSchemaSummary: "{ approvalRequests: ApprovalRequest[] }",
    outputSchemaSummary: "PaymentVerificationCheck { paymentStatus, gatewayConnected: false, requiresOwnerVerification: true }",
    allowedTools: ["request_human_approval", "emit_workflow_event"],
    permissionLimits: "Strict owner approval required for all payment confirmations, bank/UPI verifications, or refunds.",
    errorHandling: "Blocks automatic payment settlement confirmation unconditionally.",
    statusReporting: "Emits payment.verification_requested event awaiting manual payment.verified callback.",
  },
  "final-website-builder": {
    id: "final-website-builder",
    name: "Final Website Builder Agent",
    responsibility:
      "Produces production Next.js App Router architecture, route blueprint, and required technical integration plan.",
    inputSchemaSummary: "{ classification, researchReport, estimate }",
    outputSchemaSummary: "WebsiteBuildingBlueprint { architectureSummary, recommendedStack[], pageBlueprint[], integrationsNeeded[], deploymentStatus }",
    allowedTools: ["emit_workflow_event"],
    permissionLimits: "Autonomous architectural planning only; cannot run shell commands or deploy to production.",
    errorHandling: "Guaranteed typed Next.js + Vercel stack plan scoped to approved service categories.",
    statusReporting: "Emits production.build_requested into build tracking workflow.",
  },
  "qa-security": {
    id: "qa-security",
    name: "QA & Security Agent",
    responsibility:
      "Verifies TypeScript/ESLint/build gates, responsive desktop/mobile readiness, PII redaction, and secret separation rules.",
    inputSchemaSummary: "{ estimate, blueprint, approvalRequests }",
    outputSchemaSummary: "QualityAssuranceReport { readinessChecks[], securityAndPrivacyChecks[], complianceReminders[], passedGuardrails }",
    allowedTools: ["emit_workflow_event"],
    permissionLimits: "Read-only verification checklist generator; enforces SSRF, redaction, and approval compliance.",
    errorHandling: "Always attaches mandatory security & compliance reminders to orchestrator output.",
    statusReporting: "Emits production.qa_completed event when verified.",
  },
  delivery: {
    id: "delivery",
    name: "Delivery Agent",
    responsibility:
      "Compiles repository, domain ownership, hosting, and handover documentation checklist for final client release.",
    inputSchemaSummary: "{ estimate, blueprint }",
    outputSchemaSummary: "DeliveryHandoverPlan { handoverArtifacts[], ownershipChecklist[], deliveryStatus }",
    allowedTools: ["request_human_approval", "emit_workflow_event"],
    permissionLimits: "Cannot publish production domains, modify DNS, or close delivery without explicit owner approval.",
    errorHandling: "Holds delivery in awaiting_owner_delivery_approval until manual sign-off.",
    statusReporting: "Emits delivery.approval_requested event.",
  },
};
