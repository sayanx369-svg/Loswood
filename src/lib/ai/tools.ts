import type { FunctionDeclaration } from "@google/genai";
import {
  AGENCY_PACKAGES,
  DESIRED_FEATURES,
  OPTIONAL_ADDONS,
  calculateProjectEstimate,
  type PackageId,
} from "../pricing";
import { DOMAIN_EVENT_TYPES, isValidAgentOrTarget, isValidDomainEventType } from "./events/contracts";
import { redactSensitiveText } from "./logger";
import {
  MAX_AUTONOMOUS_DISCOUNT_PERCENT,
  createApprovalRequest,
} from "./permissions";
import {
  ALL_SPECIALIZED_AGENTS,
  CANONICAL_APPROVAL_ACTION_TYPES,
  LOSEWOOD_AI_SERVICE_CATEGORIES,
  type AgentModuleId,
  type AiToolName,
  type ApprovalActionType,
  type ApprovalRequest,
  type DomainEventType,
  type DraftPricingEstimate,
  type LeadClassificationResult,
  type LosewoodDomainEvent,
  type LosewoodServiceCategory,
  type ResearchReport,
  type WebsiteAuditFinding,
} from "./types";

const SELECTABLE_ADDON_IDS = OPTIONAL_ADDONS.filter(
  (a) => a.id !== "extra-pages" && a.id !== "monthly-maintenance"
).map((a) => a.id);

const VALID_PACKAGE_IDS = new Set<string>(AGENCY_PACKAGES.map((p) => p.id));
const VALID_FEATURE_IDS = new Set<string>(DESIRED_FEATURES.map((f) => f.id));
const VALID_ADDON_IDS = new Set<string>(SELECTABLE_ADDON_IDS);
const VALID_SERVICES = new Set<string>(LOSEWOOD_AI_SERVICE_CATEGORIES);
const VALID_AGENT_IDS = new Set<string>(ALL_SPECIALIZED_AGENTS);

const APPROVAL_ACTIONS = new Set<string>(CANONICAL_APPROVAL_ACTION_TYPES);

export type ToolExecutionOutcome<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export const AI_TOOL_DECLARATIONS: Record<AiToolName, FunctionDeclaration> = {
  classify_lead_and_services: {
    name: "classify_lead_and_services",
    description:
      "Classify an incoming business enquiry, identify industry & complexity, and select matching Losewood service categories.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        industry: {
          type: "string",
          description:
            "Primary business vertical such as Hospitality & Food, Healthcare, Retail & D2C, Consulting.",
        },
        businessType: {
          type: "string",
          description:
            "Specific business model, e.g. Specialty coffee house, Multi-specialty clinic, D2C food brand.",
        },
        leadTier: {
          type: "string",
          enum: ["starter", "growth", "flagship", "custom-automation"],
        },
        urgency: {
          type: "string",
          enum: ["immediate", "near_term", "exploratory"],
        },
        complexity: {
          type: "string",
          enum: ["low", "medium", "high"],
        },
        clarityScore: {
          type: "integer",
          minimum: 1,
          maximum: 100,
        },
        primaryService: {
          type: "string",
          enum: [...LOSEWOOD_AI_SERVICE_CATEGORIES],
        },
        secondaryServices: {
          type: "array",
          items: {
            type: "string",
            enum: [...LOSEWOOD_AI_SERVICE_CATEGORIES],
          },
          maxItems: 4,
        },
        summary: { type: "string" },
        rationale: { type: "string" },
      },
      required: [
        "industry",
        "businessType",
        "leadTier",
        "urgency",
        "complexity",
        "clarityScore",
        "primaryService",
        "secondaryServices",
        "summary",
        "rationale",
      ],
    },
  },

  route_to_specialist_agent: {
    name: "route_to_specialist_agent",
    description:
      "Select and assign specialized Losewood AI agent modules to execute distinct parts of the request.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        targetAgents: {
          type: "array",
          items: {
            type: "string",
            enum: [...ALL_SPECIALIZED_AGENTS],
          },
          minItems: 1,
          maxItems: 10,
        },
        routingRationale: { type: "string" },
      },
      required: ["targetAgents", "routingRationale"],
    },
  },

  calculate_losewood_estimate: {
    name: "calculate_losewood_estimate",
    description:
      "Calculate an official INR draft estimate using Losewood pricing packages, page counts, features, add-ons, and optional maintenance plans.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        packageId: {
          type: "string",
          enum: [
            "basic-business",
            "professional-business",
            "premium-business",
            "ecommerce-website",
            "custom-ai-automation",
          ],
        },
        requestedPages: {
          type: "integer",
          minimum: 1,
          maximum: 40,
        },
        featureIds: {
          type: "array",
          items: {
            type: "string",
            enum: DESIRED_FEATURES.map((f) => f.id),
          },
        },
        addOnIds: {
          type: "array",
          items: {
            type: "string",
            enum: SELECTABLE_ADDON_IDS,
          },
        },
        maintenanceId: {
          type: "string",
          enum: ["none", "essential", "growth"],
        },
        requestedDiscountPercent: {
          type: "number",
          minimum: 0,
          maximum: 100,
        },
      },
      required: ["packageId", "requestedPages"],
    },
  },

  audit_public_website: {
    name: "audit_public_website",
    description:
      "Perform a safe read-only audit on a public https:// website URL to inspect title, HTTPS, viewport meta, and conversion opportunities.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        targetUrl: {
          type: "string",
          description: "Public HTTP or HTTPS URL of the prospect website.",
        },
      },
      required: ["targetUrl"],
    },
  },

  generate_research_report: {
    name: "generate_research_report",
    description:
      "Compile structured business & market positioning findings, conversion opportunities, recommended page map, and scope assumptions.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        executiveSummary: { type: "string" },
        targetCustomerProfile: { type: "string" },
        positioningRecommendations: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 6,
        },
        keyConversionGaps: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 6,
        },
        recommendedPageStructure: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 10,
        },
        risksAndAssumptions: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 6,
        },
      },
      required: [
        "executiveSummary",
        "targetCustomerProfile",
        "positioningRecommendations",
        "keyConversionGaps",
        "recommendedPageStructure",
        "risksAndAssumptions",
      ],
    },
  },

  emit_workflow_event: {
    name: "emit_workflow_event",
    description:
      "Request emission of a validated workflow lifecycle event into Losewood's shared Supabase/n8n event bus.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        eventType: {
          type: "string",
          enum: [...DOMAIN_EVENT_TYPES],
        },
        destinationTarget: {
          type: "string",
          enum: [...ALL_SPECIALIZED_AGENTS, "n8n_cloud", "owner_approval_queue"],
        },
        summary: { type: "string" },
      },
      required: ["eventType", "destinationTarget", "summary"],
    },
  },

  request_human_approval: {
    name: "request_human_approval",
    description:
      "Log a required owner approval gate before outbound sales messages, final quotations, discounts outside limits, commitments, payment verification, production publishing, or destructive DB/domain actions.",
    parametersJsonSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        action: {
          type: "string",
          enum: [...CANONICAL_APPROVAL_ACTION_TYPES],
        },
        summary: { type: "string" },
        targetAudience: { type: "string" },
        blockingReason: { type: "string" },
      },
      required: ["action", "summary", "targetAudience", "blockingReason"],
    },
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asNonEmptyString(value: unknown, maxLen = 600): string | null {
  if (typeof value !== "string") return null;
  const cleaned = redactSensitiveText(value).slice(0, maxLen).trim();
  return cleaned.length > 0 ? cleaned : null;
}

function asStringArray(
  value: unknown,
  maxItems = 10,
  maxLen = 240
): string[] | null {
  if (!Array.isArray(value) || value.length > maxItems) return null;
  const out: string[] = [];
  for (const item of value) {
    const cleaned = asNonEmptyString(item, maxLen);
    if (!cleaned) return null;
    out.push(cleaned);
  }
  return out;
}

export function validateSafePublicUrl(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "0.0.0.0" ||
    host.startsWith("127.") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    host.startsWith("169.254.") ||
    host === "::1" ||
    host.startsWith("fc") ||
    host.startsWith("fd") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return null;
  }

  return parsed.toString();
}

export function validateRouteToAgentsArgs(raw: unknown): ToolExecutionOutcome<{
  targetAgents: AgentModuleId[];
  routingRationale: string;
}> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Routing arguments must be an object." };
  }
  if (!Array.isArray(raw.targetAgents) || raw.targetAgents.length === 0) {
    return { ok: false, error: "targetAgents must be a non-empty array." };
  }

  const targetAgents: AgentModuleId[] = [];
  for (const item of raw.targetAgents) {
    if (typeof item !== "string" || !VALID_AGENT_IDS.has(item)) {
      return { ok: false, error: `Invalid specialist agent role: ${String(item)}` };
    }
    if (!targetAgents.includes(item as AgentModuleId)) {
      targetAgents.push(item as AgentModuleId);
    }
  }

  const routingRationale = asNonEmptyString(raw.routingRationale, 400);
  if (!routingRationale) {
    return { ok: false, error: "routingRationale string is required." };
  }

  return { ok: true, data: { targetAgents, routingRationale } };
}

export function validateClassifyLeadArgs(
  raw: unknown
): ToolExecutionOutcome<LeadClassificationResult> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Lead classification arguments must be an object." };
  }

  const industry = asNonEmptyString(raw.industry, 100);
  const businessType = asNonEmptyString(raw.businessType, 120);
  const summary = asNonEmptyString(raw.summary, 500);
  const rationale = asNonEmptyString(raw.rationale, 500);

  const leadTier = raw.leadTier;
  const urgency = raw.urgency;
  const complexity = raw.complexity;
  const clarityScore = raw.clarityScore;
  const primaryService = raw.primaryService;
  const secondaryServicesRaw = raw.secondaryServices;

  if (!industry || !businessType || !summary || !rationale) {
    return { ok: false, error: "Missing required descriptive fields for lead classification." };
  }

  if (
    leadTier !== "starter" &&
    leadTier !== "growth" &&
    leadTier !== "flagship" &&
    leadTier !== "custom-automation"
  ) {
    return { ok: false, error: "Invalid leadTier value." };
  }

  if (urgency !== "immediate" && urgency !== "near_term" && urgency !== "exploratory") {
    return { ok: false, error: "Invalid urgency value." };
  }

  if (complexity !== "low" && complexity !== "medium" && complexity !== "high") {
    return { ok: false, error: "Invalid complexity value." };
  }

  if (
    typeof clarityScore !== "number" ||
    !Number.isInteger(clarityScore) ||
    clarityScore < 1 ||
    clarityScore > 100
  ) {
    return { ok: false, error: "clarityScore must be an integer between 1 and 100." };
  }

  if (typeof primaryService !== "string" || !VALID_SERVICES.has(primaryService)) {
    return { ok: false, error: "Invalid primaryService category." };
  }

  if (!Array.isArray(secondaryServicesRaw)) {
    return { ok: false, error: "secondaryServices must be an array." };
  }

  const secondaryServices: LosewoodServiceCategory[] = [];
  for (const item of secondaryServicesRaw) {
    if (typeof item !== "string" || !VALID_SERVICES.has(item)) {
      return { ok: false, error: `Invalid secondary service category: ${String(item)}` };
    }
    if (
      item !== primaryService &&
      !secondaryServices.includes(item as LosewoodServiceCategory)
    ) {
      secondaryServices.push(item as LosewoodServiceCategory);
    }
  }

  return {
    ok: true,
    data: {
      industry,
      businessType,
      leadTier,
      urgency,
      complexity,
      clarityScore,
      primaryService: primaryService as LosewoodServiceCategory,
      secondaryServices,
      summary,
      rationale,
    },
  };
}

export function validateAndCalculateEstimate(
  raw: unknown
): ToolExecutionOutcome<DraftPricingEstimate> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Pricing tool arguments must be an object." };
  }

  const packageId = raw.packageId;
  if (typeof packageId !== "string" || !VALID_PACKAGE_IDS.has(packageId)) {
    return { ok: false, error: `Unsupported packageId: ${String(packageId)}` };
  }

  const requestedPages = raw.requestedPages;
  if (
    typeof requestedPages !== "number" ||
    !Number.isInteger(requestedPages) ||
    requestedPages < 1 ||
    requestedPages > 40
  ) {
    return { ok: false, error: "requestedPages must be an integer between 1 and 40." };
  }

  const featureIds = Array.isArray(raw.featureIds)
    ? raw.featureIds.filter(
        (id): id is string => typeof id === "string" && VALID_FEATURE_IDS.has(id)
      )
    : [];
  if (
    Array.isArray(raw.featureIds) &&
    raw.featureIds.some((id) => typeof id !== "string" || !VALID_FEATURE_IDS.has(id))
  ) {
    return { ok: false, error: "One or more featureIds are invalid." };
  }

  const addOnIds = Array.isArray(raw.addOnIds)
    ? raw.addOnIds.filter(
        (id): id is string =>
          typeof id === "string" &&
          VALID_ADDON_IDS.has(id) &&
          id !== "monthly-maintenance"
      )
    : [];
  if (
    Array.isArray(raw.addOnIds) &&
    raw.addOnIds.some((id) => typeof id !== "string" || !VALID_ADDON_IDS.has(id))
  ) {
    return { ok: false, error: "One or more addOnIds are invalid." };
  }

  const maintenanceId =
    raw.maintenanceId === "essential" || raw.maintenanceId === "growth"
      ? raw.maintenanceId
      : raw.maintenanceId === undefined || raw.maintenanceId === "none"
      ? "none"
      : null;

  if (maintenanceId === null) {
    return { ok: false, error: "maintenanceId must be 'none', 'essential', or 'growth'." };
  }

  const requestedDiscountPercent =
    typeof raw.requestedDiscountPercent === "number" &&
    Number.isFinite(raw.requestedDiscountPercent)
      ? raw.requestedDiscountPercent
      : raw.requestedDiscountPercent === undefined
      ? 0
      : null;

  if (
    requestedDiscountPercent === null ||
    requestedDiscountPercent < 0 ||
    requestedDiscountPercent > 100
  ) {
    return {
      ok: false,
      error: "requestedDiscountPercent must be a number between 0 and 100.",
    };
  }

  const pkg = AGENCY_PACKAGES.find((p) => p.id === packageId)!;
  const calc = calculateProjectEstimate({
    packageId: packageId as PackageId,
    requestedPages,
    selectedFeatureIds: featureIds,
    selectedAddOnIds: addOnIds,
    maintenanceId,
  });

  const pricingNotes: string[] = [
    `Calculated from configured Losewood ${pkg.code} baseline (${pkg.priceLabel}).`,
    `Includes ${pkg.revisions} and ${pkg.pagesIncluded}.`,
  ];
  if (calc.extraPagesCount > 0) {
    pricingNotes.push(
      `Includes ${calc.extraPagesCount} extra page(s) at ₹2,000/page (+₹${calc.extraPagesCostInr.toLocaleString("en-IN")}).`
    );
  }
  if (requestedDiscountPercent > MAX_AUTONOMOUS_DISCOUNT_PERCENT) {
    pricingNotes.push(
      `Requested ${requestedDiscountPercent}% discount was NOT deducted autonomously; owner approval is required for any discount above ${MAX_AUTONOMOUS_DISCOUNT_PERCENT}%.`
    );
  }
  pricingNotes.push(
    "Excludes direct domain registrar fees, third-party API usage, and applicable taxes."
  );

  return {
    ok: true,
    data: {
      packageId: pkg.id,
      packageName: pkg.name,
      requestedPages,
      selectedFeatures: featureIds,
      selectedAddOns: addOnIds,
      maintenancePlan: maintenanceId,
      requestedDiscountPercent,
      oneTimeLowInr: calc.oneTimeLowInr,
      oneTimeHighInr: calc.oneTimeHighInr,
      monthlyRetainerInr: calc.monthlyRetainerInr,
      deliveryEstimate: pkg.deliveryTime,
      pricingNotes,
      permissionLevel: "autonomous",
      finalQuoteRequiresOwnerApproval: true,
    },
  };
}

export async function validateAndAuditWebsite(
  raw: unknown,
  options?: { skipLiveFetch?: boolean }
): Promise<ToolExecutionOutcome<WebsiteAuditFinding>> {
  if (!isRecord(raw) || typeof raw.targetUrl !== "string") {
    return { ok: false, error: "targetUrl string is required for website audit." };
  }

  const safeUrl = validateSafePublicUrl(raw.targetUrl);
  if (!safeUrl) {
    return {
      ok: false,
      error:
        "Invalid or disallowed URL. Only public http:// or https:// addresses are permitted.",
    };
  }

  const usesHttps = safeUrl.startsWith("https://");
  if (options?.skipLiveFetch) {
    return {
      ok: true,
      data: {
        targetUrl: safeUrl,
        reachable: false,
        usesHttps,
        observations: [
          "Public audit performed in offline/dry-run mode (live network fetch skipped).",
          usesHttps ? "Target URL uses HTTPS." : "Target URL does not default to HTTPS.",
        ],
        opportunities: [
          "Evaluate mobile Core Web Vitals, above-the-fold CTA clarity, and structured meta tags on staging.",
        ],
        permissionLevel: "autonomous",
      },
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(safeUrl, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "Losewood-Public-Audit/1.0 (+https://losewood.store)",
        Accept: "text/html",
      },
    });
    const html = (await res.text()).slice(0, 65_000);
    const titleMatch = html.match(/<title[^>]*>([^<]{1,160})<\/title>/i);
    const hasMetaDescription = /<meta[^>]+name=["']description["'][^>]*>/i.test(html);
    const hasViewportMeta = /<meta[^>]+name=["']viewport["'][^>]*>/i.test(html);

    const observations: string[] = [
      `HTTP ${res.status} response received.`,
      usesHttps ? "Site serves over HTTPS." : "Site URL is plain HTTP (TLS upgrade recommended).",
    ];
    if (titleMatch?.[1]) {
      observations.push(`Page <title> detected: "${titleMatch[1].trim()}"`);
    }
    if (!hasMetaDescription) {
      observations.push("No standard meta description tag found in initial HTML.");
    }
    if (!hasViewportMeta) {
      observations.push("No mobile viewport meta tag detected.");
    }

    const opportunities: string[] = [
      "Audit above-the-fold CTA hierarchy and enquiry path friction on Indian mobile viewports.",
    ];
    if (!hasMetaDescription || !titleMatch?.[1]) {
      opportunities.push("Strengthen SEO titles, descriptions, and Open Graph previews.");
    }

    return {
      ok: true,
      data: {
        targetUrl: safeUrl,
        reachable: res.ok,
        statusCode: res.status,
        usesHttps,
        title: titleMatch?.[1]?.trim(),
        hasMetaDescription,
        hasViewportMeta,
        observations,
        opportunities,
        permissionLevel: "autonomous",
      },
    };
  } catch {
    return {
      ok: true,
      data: {
        targetUrl: safeUrl,
        reachable: false,
        usesHttps,
        observations: [
          "Could not complete live fetch within 5s timeout or target blocked automated inspection.",
        ],
        opportunities: [
          "Review domain SSL configuration, TTFB server speed, and manual desktop/mobile UX before scoping redesign.",
        ],
        permissionLevel: "autonomous",
      },
    };
  } finally {
    clearTimeout(timeout);
  }
}

export function validateResearchReportArgs(
  raw: unknown
): ToolExecutionOutcome<ResearchReport> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Research report arguments must be an object." };
  }

  const executiveSummary = asNonEmptyString(raw.executiveSummary, 800);
  const targetCustomerProfile = asNonEmptyString(raw.targetCustomerProfile, 500);
  const positioningRecommendations = asStringArray(raw.positioningRecommendations, 6);
  const keyConversionGaps = asStringArray(raw.keyConversionGaps, 6);
  const recommendedPageStructure = asStringArray(raw.recommendedPageStructure, 10);
  const risksAndAssumptions = asStringArray(raw.risksAndAssumptions, 6);

  if (
    !executiveSummary ||
    !targetCustomerProfile ||
    !positioningRecommendations?.length ||
    !keyConversionGaps?.length ||
    !recommendedPageStructure?.length ||
    !risksAndAssumptions?.length
  ) {
    return {
      ok: false,
      error: "Research report is missing required structured arrays or summaries.",
    };
  }

  return {
    ok: true,
    data: {
      executiveSummary,
      targetCustomerProfile,
      positioningRecommendations,
      keyConversionGaps,
      recommendedPageStructure,
      risksAndAssumptions,
      permissionLevel: "autonomous",
    },
  };
}

export function validateWorkflowEventArgs(raw: unknown): ToolExecutionOutcome<{
  eventType: DomainEventType;
  destinationTarget: LosewoodDomainEvent["destinationTarget"];
  summary: string;
}> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Workflow event arguments must be an object." };
  }
  if (!isValidDomainEventType(raw.eventType)) {
    return { ok: false, error: `Unsupported eventType: ${String(raw.eventType)}` };
  }
  if (!isValidAgentOrTarget(raw.destinationTarget)) {
    return {
      ok: false,
      error: `Invalid destinationTarget: ${String(raw.destinationTarget)}`,
    };
  }
  const summary = asNonEmptyString(raw.summary, 300);
  if (!summary) {
    return { ok: false, error: "Event summary is required." };
  }

  return {
    ok: true,
    data: {
      eventType: raw.eventType,
      destinationTarget:
        raw.destinationTarget as LosewoodDomainEvent["destinationTarget"],
      summary,
    },
  };
}

export function validateHumanApprovalArgs(
  raw: unknown
): ToolExecutionOutcome<ApprovalRequest> {
  if (!isRecord(raw)) {
    return { ok: false, error: "Approval request arguments must be an object." };
  }

  const action = raw.action;
  if (typeof action !== "string" || !APPROVAL_ACTIONS.has(action)) {
    return {
      ok: false,
      error: `Unsupported or invalid approval action: ${String(action)}`,
    };
  }

  const summary = asNonEmptyString(raw.summary, 300);
  const targetAudience = asNonEmptyString(raw.targetAudience, 160);
  const blockingReason = asNonEmptyString(raw.blockingReason, 350);

  if (!summary || !targetAudience || !blockingReason) {
    return {
      ok: false,
      error: "Approval request requires summary, targetAudience, and blockingReason.",
    };
  }

  return {
    ok: true,
    data: createApprovalRequest({
      action: action as ApprovalActionType,
      summary,
      targetAudience,
      blockingReason,
    }),
  };
}
