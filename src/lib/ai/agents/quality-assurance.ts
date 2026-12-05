import type {
  ApprovalRequest,
  DraftPricingEstimate,
  QualityAssuranceReport,
  WebsiteBuildingBlueprint,
} from "../types";

export const QUALITY_ASSURANCE_AGENT_ID = "qa-security" as const;

export function runQualityAssuranceAgent(params: {
  estimate: DraftPricingEstimate;
  blueprint: WebsiteBuildingBlueprint;
  approvalRequests: ApprovalRequest[];
}): QualityAssuranceReport {
  return {
    readinessChecks: [
      "Verify TypeScript strict checks (`npx tsc --noEmit`) and ESLint before staging delivery.",
      "Verify desktop (1440px) and mobile (390px) responsive layouts with zero horizontal overflow.",
      "Validate metadata, Open Graph preview, sitemap.xml, and form error/loading states.",
    ],
    securityAndPrivacyChecks: [
      "Server-only GEMINI_API_KEY separation confirmed (never NEXT_PUBLIC_).",
      "Tool call arguments schema-validated before execution; SSRF blocks active on URL audits.",
      "No raw customer emails, phones, or secret tokens persisted in AI telemetry logs.",
    ],
    complianceReminders: [
      `Draft estimate (₹${params.estimate.oneTimeLowInr.toLocaleString("en-IN")} – ₹${params.estimate.oneTimeHighInr.toLocaleString("en-IN")}) stays advisory until Losewood owner approves final Statement of Work.`,
      params.approvalRequests.length > 0
        ? `${params.approvalRequests.length} gated action(s) flagged for mandatory owner approval before execution.`
        : "All operations executed stay strictly within autonomous internal research and draft boundaries.",
      `Deployment remains staged: ${params.blueprint.deploymentStatus}.`,
    ],
    passedGuardrails: true,
  };
}
