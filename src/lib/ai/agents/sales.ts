import type { FAQ_CATEGORIES } from "../../faq";
import { LOSEWOOD_KNOWLEDGE_BASE } from "../knowledge";
import { MAX_AUTONOMOUS_DISCOUNT_PERCENT } from "../permissions";
import type {
  DraftPricingEstimate,
  DraftSalesProposal,
  LeadClassificationResult,
  OrchestratorInput,
} from "../types";

export const SALES_CONVERSATION_AGENT_ID = "sales-conversation" as const;

function buildSupportAutoReply(input: OrchestratorInput): {
  reply: string;
  withinRules: boolean;
} {
  const lower = input.requestText.toLowerCase();
  const matches: (typeof FAQ_CATEGORIES)[number]["items"][number][] = [];

  for (const faq of LOSEWOOD_KNOWLEDGE_BASE.salesPlaybook.sampleSupportFacts) {
    if (
      (lower.includes("price") || lower.includes("cost") || lower.includes("inr")) &&
      faq.answer.includes("₹")
    ) {
      matches.push({ id: "support-price", number: 4, ...faq });
    }
  }

  const isHostingOrDomain =
    lower.includes("domain") ||
    lower.includes("hosting") ||
    lower.includes("vercel");

  const isDemoOrPortfolio =
    lower.includes("demo") ||
    lower.includes("portfolio") ||
    lower.includes("example") ||
    lower.includes("sample");

  const baseInfo =
    matches.length > 0
      ? matches[0].answer
      : isHostingOrDomain
      ? "You keep 100% ownership of your domain and code. A domain (e.g. yourbusiness.in, ~₹900–₹1,500/yr) is your web address, and Vercel hosts the site with free SSL/HTTPS (free Hobby tier works for most small businesses). We handle DNS setup and handover."
      : isDemoOrPortfolio
      ? "You can explore our 3 live concept websites directly: The Ember & Oak (https://loswood-8c6o.vercel.app/), Maison Aurelia (https://loswood-ipmj.vercel.app/), and Bun Theory (https://03-bun-theory.vercel.app/)."
      : `Losewood builds custom Next.js websites (from ₹999 Launch Offer, normally ₹5,600), e-commerce storefronts (from ₹14,999), and practical AI/workflow automations (from ₹5,999), with typical replies ${LOSEWOOD_KNOWLEDGE_BASE.companyIdentity.responseWindow}. Clients retain full domain and code repository ownership.`;

  const discountRequested =
    (input.requestedDiscountPercent ?? 0) > MAX_AUTONOMOUS_DISCOUNT_PERCENT ||
    /\b(discount|special price|guarantee|promise deadline)\b/.test(lower);

  if (discountRequested) {
    return {
      reply:
        "Thank you for your question. Pricing exceptions, discounts, or custom commercial commitments require direct review by the Losewood studio owner.",
      withinRules: false,
    };
  }

  return {
    reply: baseInfo,
    withinRules: true,
  };
}

export function runSalesConversationAgent(params: {
  input: OrchestratorInput;
  classification: LeadClassificationResult;
  estimate: DraftPricingEstimate;
}): DraftSalesProposal {
  const company = params.input.companyName?.trim() || "your business";
  const lowInr = `₹${params.estimate.oneTimeLowInr.toLocaleString("en-IN")}`;
  const highInr = `₹${params.estimate.oneTimeHighInr.toLocaleString("en-IN")}`;

  const supportInfo = params.input.isIncomingSupportQuestion
    ? buildSupportAutoReply(params.input)
    : null;

  return {
    headline: `Draft Scope & Proposal for ${company} (${params.classification.primaryService})`,
    openingSummary: `Prepared an internal Losewood proposal draft recommending the ${params.estimate.packageName} baseline (${lowInr} – ${highInr}) with ${params.estimate.requestedPages} planned page(s) and delivery in ${params.estimate.deliveryEstimate}.`,
    recommendedScopeBullets: [
      `Primary capability: ${params.classification.primaryService}${
        params.classification.secondaryServices.length > 0
          ? ` + ${params.classification.secondaryServices.join(", ")}`
          : ""
      }`,
      `Mobile-first Next.js App Router & TypeScript architecture with clean SEO metadata`,
      `Client-owned domain, Vercel deployment, and full repository handover`,
      `2+ structured staging revision rounds prior to launch`,
    ],
    supportAutoReplyDraft: supportInfo?.reply,
    supportReplyWithinRules: supportInfo?.withinRules,
    nextStepsForOwner: [
      "Review draft INR range and confirm exact deliverables before issuing a formal quote.",
      "Approve any outbound sales message prior to customer dispatch.",
    ],
    externalSendStatus:
      supportInfo?.withinRules === true
        ? "support_reply_within_rules"
        : "draft_only_approval_required",
    permissionLevel:
      supportInfo?.withinRules === true
        ? "autonomous_within_rules"
        : "autonomous",
  };
}
