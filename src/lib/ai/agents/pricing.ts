import type { PackageId } from "../../pricing";
import { validateAndCalculateEstimate } from "../tools";
import type {
  DraftPricingEstimate,
  LeadClassificationResult,
  OrchestratorInput,
} from "../types";

export const PRICING_PROPOSAL_AGENT_ID = "pricing-proposal" as const;

export function runPricingProposalAgent(params: {
  input: OrchestratorInput;
  classification: LeadClassificationResult;
  modelEstimate?: DraftPricingEstimate;
}): DraftPricingEstimate {
  if (params.modelEstimate) {
    return params.modelEstimate;
  }

  const lower = params.input.requestText.toLowerCase();
  let packageId: PackageId = "professional-business";
  let requestedPages = 8;

  if (params.classification.primaryService === "ecommerce-websites") {
    packageId = "ecommerce-website";
    requestedPages = 10;
  } else if (
    params.classification.primaryService === "ai-integrations" ||
    params.classification.primaryService === "business-automation"
  ) {
    packageId = "custom-ai-automation";
    requestedPages = 4;
  } else if (params.classification.leadTier === "flagship") {
    packageId = "premium-business";
    requestedPages = 12;
  } else if (params.classification.leadTier === "starter") {
    packageId = "basic-business";
    requestedPages = 5;
  }

  const featureIds: string[] = ["whatsapp", "google-maps"];
  if (/\b(blog|articles|cms|updates)\b/.test(lower)) featureIds.push("cms-blog");
  if (/\b(multi-step|booking|reservation|intake)\b/.test(lower)) {
    featureIds.push("multi-form");
  }

  const addOnIds: string[] = [];
  if (params.classification.secondaryServices.includes("ai-integrations")) {
    addOnIds.push("ai-chatbot");
  }
  if (params.classification.secondaryServices.includes("business-automation")) {
    addOnIds.push("business-automation");
  }
  if (/\b(reservation|table reservation|appointment|booking)\b/.test(lower)) {
    addOnIds.push("booking-system");
  }

  const maintenanceId = /\b(maintenance|retainer|upkeep|monthly care)\b/.test(lower)
    ? "essential"
    : "none";

  const calc = validateAndCalculateEstimate({
    packageId,
    requestedPages,
    featureIds,
    addOnIds,
    maintenanceId,
    requestedDiscountPercent: params.input.requestedDiscountPercent ?? 0,
  });

  if (calc.ok) {
    return calc.data;
  }

  const safeFallback = validateAndCalculateEstimate({
    packageId: "professional-business",
    requestedPages: 8,
    featureIds: ["whatsapp"],
    addOnIds: [],
    maintenanceId: "none",
    requestedDiscountPercent: params.input.requestedDiscountPercent ?? 0,
  });

  return safeFallback.ok
    ? safeFallback.data
    : {
        packageId: "professional-business",
        packageName: "Professional Business Website",
        requestedPages: 8,
        selectedFeatures: [],
        selectedAddOns: [],
        maintenancePlan: "none",
        requestedDiscountPercent: params.input.requestedDiscountPercent ?? 0,
        oneTimeLowInr: 29999,
        oneTimeHighInr: 34500,
        monthlyRetainerInr: 0,
        deliveryEstimate: "2 to 3 weeks",
        pricingNotes: ["Standard Losewood Professional Business package baseline."],
        permissionLevel: "autonomous",
        finalQuoteRequiresOwnerApproval: true,
      };
}
