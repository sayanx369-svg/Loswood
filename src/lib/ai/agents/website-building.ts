import type {
  DraftPricingEstimate,
  LeadClassificationResult,
  ResearchReport,
  WebsiteBuildingBlueprint,
} from "../types";

export const WEBSITE_BUILDING_AGENT_ID = "final-website-builder" as const;

export function runWebsiteBuildingAgent(params: {
  classification: LeadClassificationResult;
  researchReport: ResearchReport;
  estimate: DraftPricingEstimate;
}): WebsiteBuildingBlueprint {
  const stack = ["Next.js App Router", "TypeScript", "Tailwind CSS", "Vercel"];
  const integrationsNeeded: string[] = [
    "Validated contact / enquiry API route with rate limiting",
  ];

  if (params.classification.primaryService === "ecommerce-websites") {
    stack.push("Typed Product & Cart State");
    integrationsNeeded.push("Razorpay-ready checkout contract (requires owner payment setup)");
  }
  if (
    params.classification.primaryService === "ai-integrations" ||
    params.classification.secondaryServices.includes("ai-integrations")
  ) {
    stack.push("Server-only Google GenAI SDK (@google/genai)");
    integrationsNeeded.push("Schema-validated Gemini handler behind server rate limits");
  }
  if (
    params.classification.primaryService === "business-automation" ||
    params.classification.secondaryServices.includes("business-automation")
  ) {
    integrationsNeeded.push("Structured CRM / Google Sheets / Supabase webhook sync");
  }

  return {
    architectureSummary: `Build ${params.estimate.requestedPages}-page ${params.estimate.packageName} targeting ${params.classification.primaryService} with zero heavy client bloat and clear mobile conversion architecture.`,
    recommendedStack: stack,
    pageBlueprint: params.researchReport.recommendedPageStructure,
    integrationsNeeded,
    deploymentStatus: "staging_plan_only_owner_approval_for_prod",
  };
}
