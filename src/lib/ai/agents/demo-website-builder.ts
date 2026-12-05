import type {
  DemoBuildSpec,
  LeadClassificationResult,
  OrchestratorInput,
  ResearchReport,
} from "../types";

export const DEMO_WEBSITE_BUILDER_AGENT_ID = "demo-website-builder" as const;

export function runDemoWebsiteBuilderAgent(params: {
  input: OrchestratorInput;
  classification: LeadClassificationResult;
  researchReport: ResearchReport;
}): DemoBuildSpec {
  const brand =
    params.input.companyName?.trim() || params.classification.businessType;

  return {
    conceptName: `${brand} Concept Preview (${params.classification.primaryService})`,
    targetSectionBlocks: [
      "Editorial hero with clear local value proposition & primary CTA",
      ...params.researchReport.recommendedPageStructure.slice(0, 4),
      "Responsive mobile showcase & zero-overflow verification",
    ],
    isolatedPreviewPolicy:
      "Scoped strictly as an isolated staging concept demonstration with clear placeholder/demo labels; never pushed live without owner approval.",
    reviewRequired: true,
    status: "concept_spec_ready_review_required",
  };
}
