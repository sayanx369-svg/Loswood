import { redactSensitiveText } from "../logger";
import {
  LOSEWOOD_AI_SERVICE_CATEGORIES,
  type LeadClassificationResult,
  type LosewoodServiceCategory,
  type OrchestratorInput,
} from "../types";

export const LEAD_QUALIFICATION_AGENT_ID = "lead-qualification" as const;

function inferIndustry(
  text: string,
  hint?: string
): { industry: string; businessType: string } {
  if (hint?.trim()) {
    return {
      industry: hint.trim(),
      businessType: hint.trim(),
    };
  }
  const lower = text.toLowerCase();
  if (
    /\b(cafe|coffee|bakery|restaurant|bistro|dining|kitchen|burger|food)\b/.test(
      lower
    )
  ) {
    return {
      industry: "Hospitality & Food",
      businessType: "Restaurant, cafe, or food brand",
    };
  }
  if (
    /\b(ecommerce|e-commerce|shop|store|storefront|d2c|products|catalog|checkout|skincare|spices|tea)\b/.test(
      lower
    )
  ) {
    return {
      industry: "Retail & D2C E-commerce",
      businessType: "Online retail storefront",
    };
  }
  if (
    /\b(clinic|doctor|dental|physiotherapy|wellness|gym|fitness|salon|spa|beauty)\b/.test(
      lower
    )
  ) {
    return {
      industry: "Health, Wellness & Beauty",
      businessType: "Local studio or clinic",
    };
  }
  if (
    /\b(architect|consultant|agency|law|legal|b2b|saas|logistics|manufacturing)\b/.test(
      lower
    )
  ) {
    return {
      industry: "Professional & B2B Services",
      businessType: "Service consultancy or firm",
    };
  }
  return {
    industry: "Small & Medium Business",
    businessType: "Growing Indian business",
  };
}

export function runLeadQualificationAgent(params: {
  input: OrchestratorInput;
  modelClassification?: LeadClassificationResult;
}): LeadClassificationResult {
  if (params.modelClassification) {
    return params.modelClassification;
  }

  const lower = params.input.requestText.toLowerCase();
  const { industry, businessType } = inferIndustry(
    params.input.requestText,
    params.input.industryHint
  );

  const wantsEcommerce =
    /\b(ecommerce|e-commerce|online store|storefront|cart|checkout|catalog|d2c|products)\b/.test(
      lower
    );
  const wantsRedesign =
    Boolean(params.input.targetWebsiteUrl?.trim()) ||
    /\b(redesign|revamp|rebuild|modernize|slow website|old website|outdated)\b/.test(
      lower
    );
  const wantsAi =
    /\b(ai|gemini|llm|chatbot|triage|classification|summarize|agent)\b/.test(
      lower
    );
  const wantsAutomation =
    /\b(automation|automate|workflow|crm|google sheet|webhook|n8n|pipeline|lead routing)\b/.test(
      lower
    );

  const selected: LosewoodServiceCategory[] = [];
  if (wantsEcommerce) selected.push("ecommerce-websites");
  if (wantsRedesign) selected.push("website-redesign");
  if (wantsAi) selected.push("ai-integrations");
  if (wantsAutomation) selected.push("business-automation");
  if (!wantsEcommerce && !wantsRedesign) {
    selected.unshift("website-development");
  } else if (selected.length === 0) {
    selected.push("website-development");
  }

  const deduped = selected.filter(
    (s, idx) =>
      selected.indexOf(s) === idx && LOSEWOOD_AI_SERVICE_CATEGORIES.includes(s)
  );
  const primaryService = deduped[0] ?? "website-development";
  const secondaryServices = deduped.slice(1);

  const leadTier: LeadClassificationResult["leadTier"] =
    primaryService === "ecommerce-websites" || secondaryServices.length >= 2
      ? "flagship"
      : primaryService === "ai-integrations" ||
        primaryService === "business-automation"
      ? "custom-automation"
      : wantsRedesign || /\b(booking|menu|reservation|multi|custom)\b/.test(lower)
      ? "growth"
      : "starter";

  const urgency: LeadClassificationResult["urgency"] =
    /\b(urgent|asap|this week|immediately|next 2 weeks)\b/.test(lower)
      ? "immediate"
      : /\b(month|launch|soon|q[1-4]|planning)\b/.test(lower)
      ? "near_term"
      : "exploratory";

  const complexity: LeadClassificationResult["complexity"] =
    secondaryServices.length >= 2 || primaryService === "ecommerce-websites"
      ? "high"
      : secondaryServices.length === 1 || wantsRedesign
      ? "medium"
      : "low";

  const wordCount = params.input.requestText.trim().split(/\s+/).length;
  const clarityScore = Math.min(
    95,
    Math.max(
      45,
      45 +
        Math.min(30, wordCount) +
        (params.input.targetWebsiteUrl ? 10 : 0) +
        (params.input.companyName ? 10 : 0)
    )
  );

  return {
    industry,
    businessType,
    leadTier,
    urgency,
    complexity,
    clarityScore,
    primaryService,
    secondaryServices,
    summary: redactSensitiveText(params.input.requestText).slice(0, 260),
    rationale: `Classified primary service as ${primaryService} based on explicit scope signals (${deduped.join(
      ", "
    )}).`,
  };
}
