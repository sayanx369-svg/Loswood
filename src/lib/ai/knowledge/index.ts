import { FAQ_CATEGORIES } from "../../faq";
import {
  AGENCY_PACKAGES,
  COMMERCIAL_TERMS,
  DESIRED_FEATURES,
  MAINTENANCE_PLANS,
  OPTIONAL_ADDONS,
} from "../../pricing";
import { SERVICES } from "../../services";
import { CUSTOMER_JOURNEY, OWNERSHIP_TRANSPARENCY, SITE } from "../../site";
import {
  FORBIDDEN_AGENT_CAPABILITIES,
  INITIAL_PERMISSION_POLICY,
  MAX_AUTONOMOUS_DISCOUNT_PERCENT,
} from "../permissions";
import { LOSEWOOD_AI_SERVICE_CATEGORIES } from "../types";

export const LOSEWOOD_KNOWLEDGE_BASE_VERSION = "2026-12-03.v1";

/**
 * Structured Knowledge Base built strictly from verified repository truth.
 * Zero invented prices, testimonials, client counts, or guarantees.
 */
export const LOSEWOOD_KNOWLEDGE_BASE = {
  companyIdentity: {
    brand: SITE.name,
    domain: SITE.domain,
    email: SITE.email,
    positioning: SITE.tagline,
    description: SITE.description,
    responseWindow: SITE.responseWindow,
    availability: SITE.availability,
    geographyFocus: "India-first hybrid digital studio serving Indian SMBs, hospitality, D2C retail, and service teams, plus remote teams",
    ownershipGuarantees: OWNERSHIP_TRANSPARENCY.map((o) => ({
      title: o.title,
      summary: o.summary,
    })),
    customerJourneySteps: CUSTOMER_JOURNEY.length,
  },

  services: {
    aiOrchestratorCategories: [...LOSEWOOD_AI_SERVICE_CATEGORIES],
    catalog: [
      ...SERVICES.map((s) => ({
        slug: s.slug,
        title: s.title,
        startingPrice: s.startingPrice,
        timeline: s.timeline,
        idealFor: s.idealFor,
        deliverables: s.deliverables,
      })),
      {
        slug: "website-redesign",
        title: "Website Redesign",
        startingPrice: "Scoped via Basic/Professional/Premium INR packages from ₹999",
        timeline: "2 to 5 weeks",
        idealFor: "Businesses with outdated, slow, or non-mobile-friendly websites",
        deliverables: [
          "Public site audit across speed, mobile layout, SEO metadata, and CTA clarity",
          "Modern Next.js App Router + TypeScript rebuild preserving SEO URLs",
          "Updated visual system and conversion-focused enquiry paths",
        ],
      },
    ],
  },

  pricingRules: {
    currency: "INR (₹)",
    configurableRuleNote: "All pricing derives from src/lib/pricing.ts. Never invent arbitrary discounts or fixed final quotes.",
    maxAutonomousDiscountPercent: MAX_AUTONOMOUS_DISCOUNT_PERCENT,
    packages: AGENCY_PACKAGES.map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      startingPriceInr: p.startingPriceInr,
      basePageCount: p.basePageCount,
      deliveryTime: p.deliveryTime,
      revisions: p.revisions,
      notIncluded: p.notIncluded,
    })),
    extraPageRateInr: 2000,
    desiredFeatures: DESIRED_FEATURES,
    optionalAddOns: OPTIONAL_ADDONS,
    maintenancePlans: MAINTENANCE_PLANS.map((m) => ({
      id: m.id,
      name: m.name,
      priceInr: m.priceInr,
      hoursIncluded: m.hoursIncluded,
    })),
    commercialTerms: COMMERCIAL_TERMS,
  },

  salesPlaybook: {
    principles: [
      "Always be transparent about timelines, inclusions, and exclusions.",
      "Never fabricate testimonials, client logos, traffic guarantees, or SEO rank promises.",
      "Classify lead needs into exact Losewood services and realistic INR starting ranges.",
      "Draft internal replies or proposals clearly; gate new outbound sales outreach behind owner approval.",
      "For incoming customer support questions, answer strictly using approved FAQs and commercial terms.",
    ],
    supportFaqCount: FAQ_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0),
    sampleSupportFacts: FAQ_CATEGORIES.slice(0, 3).flatMap((cat) =>
      cat.items.slice(0, 2).map((q) => ({ question: q.question, answer: q.answer }))
    ),
  },

  businessDiscoveryRules: {
    targetSegments: [
      "Cafes, restaurants, bakeries, and specialty food brands",
      "D2C retail brands needing lightweight mobile storefronts",
      "Clinics, salons, gyms, and wellness studios",
      "Architecture firms, consultancies, and regional B2B services",
    ],
    disqualifiersOrGates: [
      "No unverified mass cold scraping or spam outreach",
      "Public audits may only inspect public HTTP/HTTPS pages with SSRF protection",
    ],
  },

  websiteDesignStandards: {
    visualSystem: "Tailored editorial clarity (such as Warm Stone Paper or brand-matched bespoke palette) — never generic AI templates",
    stack: ["Next.js App Router", "TypeScript", "Tailwind CSS", "Vercel"],
    uxPrinciples: [
      "Mobile-first responsiveness across 390px smartphones up to 1440px+ desktops",
      "Fast page loads, zero layout shift, semantic headings, keyboard accessibility",
      "Clear primary and secondary CTAs wired to enquiry flows or WhatsApp/Maps when configured",
    ],
  },

  qaStandards: {
    mandatoryChecks: [
      "npx tsc --noEmit (zero TypeScript errors)",
      "npm run lint (zero ESLint warnings/errors)",
      "npm run build (all routes prerender/build cleanly)",
      "Desktop (1440px) & Mobile (390px) zero horizontal overflow verification",
      "SEO metadata, sitemap.xml, robots.txt, and form error/loading states",
    ],
  },

  securityPolicies: {
    rules: [
      "GEMINI_API_KEY and SUPABASE_SECRET_KEY / LOSEWOOD_ADMIN_SECRET remain strictly server-side",
      "Every model function call argument is validated on the server before execution",
      "SSRF filter blocks localhost, 127.0.0.1, link-local 169.254.*, and private RFC1918 networks",
      "Run telemetry logs redact emails, phone numbers, and secret tokens",
      "No arbitrary shell commands, unrestricted DB writes, or Firebase services",
    ],
    forbiddenCapabilities: [...FORBIDDEN_AGENT_CAPABILITIES],
  },

  agentResponsibilities: {
    totalRoles: 10,
    coordinationRule:
      "Agents never mutate another agent's private state; all inter-agent coordination occurs via structured events and tasks persisted through the shared state contract.",
  },

  approvalRules: {
    policyMatrix: INITIAL_PERMISSION_POLICY,
    mandatoryOwnerApprovalActions: [
      "Sending new outbound sales messages",
      "Issuing formal final quotations",
      "Giving discounts outside approved limits (>0%)",
      "Confirming binding customer commitments",
      "Verifying payments manually",
      "Publishing websites to production",
      "Making destructive database or domain changes",
    ],
    supportAutoReplyRule:
      "Incoming customer support replies may be drafted/handled automatically only when strictly grounded in approved FAQ/pricing facts without discounts or binding commitments.",
  },
} as const;

export const KNOWLEDGE_SECTION_NAMES = Object.keys(LOSEWOOD_KNOWLEDGE_BASE) as (keyof typeof LOSEWOOD_KNOWLEDGE_BASE)[];

/**
 * Produces a concise, structured system-instruction slice fed into Gemini so
 * the orchestrator relies on configured Losewood truth rather than memory.
 */
export function buildKnowledgeSystemContext(): string {
  const pkgLines = LOSEWOOD_KNOWLEDGE_BASE.pricingRules.packages
    .map(
      (p) =>
        `- ${p.id} (${p.code}): ${p.name}, starts ₹${p.startingPriceInr.toLocaleString("en-IN")}, ${p.basePageCount} base pages, ${p.deliveryTime}`
    )
    .join("\n");

  const addOnLines = LOSEWOOD_KNOWLEDGE_BASE.pricingRules.optionalAddOns
    .filter((a) => a.id !== "extra-pages" && a.id !== "monthly-maintenance")
    .map((a) => `- ${a.id}: ${a.name} (+₹${a.priceInr.toLocaleString("en-IN")})`)
    .join("\n");

  return [
    `LOSEWOOD KNOWLEDGE BASE (${LOSEWOOD_KNOWLEDGE_BASE_VERSION}):`,
    `Identity: ${LOSEWOOD_KNOWLEDGE_BASE.companyIdentity.brand} (${LOSEWOOD_KNOWLEDGE_BASE.companyIdentity.domain}) — ${LOSEWOOD_KNOWLEDGE_BASE.companyIdentity.description}`,
    `Service Categories: ${LOSEWOOD_KNOWLEDGE_BASE.services.aiOrchestratorCategories.join(", ")}`,
    `INR Packages:\n${pkgLines}`,
    `Configured Add-ons:\n${addOnLines}`,
    `Extra page rate: ₹${LOSEWOOD_KNOWLEDGE_BASE.pricingRules.extraPageRateInr}/page. Max autonomous discount: ${LOSEWOOD_KNOWLEDGE_BASE.pricingRules.maxAutonomousDiscountPercent}%.`,
    `Owner Approval Required Before: ${LOSEWOOD_KNOWLEDGE_BASE.approvalRules.mandatoryOwnerApprovalActions.join("; ")}.`,
    `Guardrails: Never invent testimonials, guaranteed rankings, or metrics. Validate all tool inputs strictly.`,
  ].join("\n\n");
}
