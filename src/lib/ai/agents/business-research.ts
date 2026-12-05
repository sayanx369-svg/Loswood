import type {
  LeadClassificationResult,
  OrchestratorInput,
  ResearchReport,
} from "../types";

export const BUSINESS_RESEARCH_AGENT_ID = "business-research" as const;

export function runBusinessResearchAgent(params: {
  input: OrchestratorInput;
  classification: LeadClassificationResult;
  modelResearchReport?: ResearchReport;
}): ResearchReport {
  if (params.modelResearchReport) {
    return params.modelResearchReport;
  }

  const label = params.input.companyName?.trim() || params.classification.businessType;
  const service = params.classification.primaryService;

  const basePages =
    service === "ecommerce-websites"
      ? [
          "Home (Brand story + featured collections)",
          "Catalog / Shop with category filters & INR variants",
          "Product detail page with shipping/GST clarity",
          "Cart drawer & checkout preparation",
          "About / Sourcing & Contact / Policies",
        ]
      : service === "business-automation" || service === "ai-integrations"
      ? [
          "Intake form & webhook capture entrypoint",
          "Schema-validated enquiry classification step",
          "Human-review queue before customer-facing sends",
          "CRM / Google Sheets sync & status notifications",
        ]
      : [
          "Home (Clear positioning + primary enquiry CTA)",
          "Services / Offerings & Interactive Experience",
          "Pricing or Transparent Packages",
          "Portfolio / Proof & Case Studies",
          "About, FAQ & Direct Enquiry / WhatsApp Contact",
        ];

  return {
    executiveSummary: `${label} falls within ${params.classification.industry} seeking ${service.replace("-", " ")} tailored for mobile-first buyers and clear enquiry conversion.`,
    targetCustomerProfile: `India-first digital buyers and decision-makers evaluating ${params.classification.businessType} credibility primarily on mobile devices before booking or requesting a quote.`,
    positioningRecommendations: [
      "Lead above the fold with the core business outcome and a direct enquiry or WhatsApp CTA.",
      "Replace vague marketing claims with transparent service structure, real offerings, and local trust cues.",
      "Highlight clear turnaround, service area, and structured next steps to lower visitor hesitation.",
    ],
    keyConversionGaps: [
      "Slow or cluttered mobile layouts increase bounce rates before visitors locate key offerings.",
      "Unstructured contact flows make lead qualification and timely human follow-up harder.",
    ],
    recommendedPageStructure: basePages,
    risksAndAssumptions: [
      "Scope relies on brand photography, copy, and offerings supplied or approved by the client.",
      "Final deliverables, third-party API accounts, and registrar renewals remain transparently client-owned.",
    ],
    permissionLevel: "autonomous",
  };
}
