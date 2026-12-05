import { OWNERSHIP_TRANSPARENCY } from "../../site";
import type {
  DeliveryHandoverPlan,
  DraftPricingEstimate,
  WebsiteBuildingBlueprint,
} from "../types";

export const DELIVERY_AGENT_ID = "delivery" as const;

export function runDeliveryAgent(params: {
  estimate: DraftPricingEstimate;
  blueprint: WebsiteBuildingBlueprint;
}): DeliveryHandoverPlan {
  return {
    handoverArtifacts: [
      "Verified staging preview link tested on desktop (1440px) and mobile (390px)",
      `Client-owned Git repository & ${params.blueprint.recommendedStack.join(" / ")} build notes`,
      "Plain-language domain/DNS & Vercel environment configuration guide",
      `Included ${params.estimate.packageName} revision log & final QA report`,
    ],
    ownershipChecklist: OWNERSHIP_TRANSPARENCY.map(
      (o) => `${o.title}: ${o.summary}`
    ),
    deliveryStatus: "awaiting_owner_delivery_approval",
  };
}
