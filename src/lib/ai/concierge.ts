import { GoogleGenAI, Type, type Content, type Schema } from "@google/genai";
import { FAQ_CATEGORIES } from "@/lib/faq";
import { PORTFOLIO_ENTRIES } from "@/lib/portfolio";
import { AGENCY_PACKAGES, MAINTENANCE_PLANS } from "@/lib/pricing";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { getGeminiApiKey } from "@/lib/env.server";
import { getAiRuntimeConfig } from "./config";
import { runWithTimeoutAndRetry } from "./gemini-client";
import { redactSensitiveText } from "./logger";
import { checkUsageBudget, recordRunUsage } from "./usage-tracker";

export interface ConciergeChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ConciergeSuggestedAction {
  label: string;
  href: string;
}

export interface ConciergeChatResult {
  reply: string;
  suggestedAction: ConciergeSuggestedAction | null;
  model: string;
}

export const ALLOWED_CONCIERGE_ROUTES: ReadonlyMap<string, string> = new Map([
  ["/", "Explore Losewood Home"],
  ["/services", "Explore Services"],
  ["/pricing", "View INR Pricing"],
  ["/quote", "Start a Custom Quote"],
  ["/portfolio", "Browse Portfolio"],
  ["/portfolio/the-ember-and-oak", "View The Ember & Oak"],
  ["/portfolio/maison-aurelia", "View Maison Aurelia"],
  ["/portfolio/bun-theory", "View Bun Theory"],
  ["/about", "About Losewood"],
  ["/faq", "Read Studio FAQ"],
  ["/contact", "Contact Studio"],
]);

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        "Clear, helpful conversational reply grounded in Losewood's real services, INR pricing, portfolio, and studio details.",
    },
    suggestedHref: {
      type: Type.STRING,
      nullable: true,
      description:
        "Optional exact relative route on losewood.store when helpful, e.g. /quote, /pricing, /portfolio, /portfolio/the-ember-and-oak, /portfolio/maison-aurelia, /portfolio/bun-theory, /services, /contact, /faq, /about.",
    },
    suggestedLabel: {
      type: Type.STRING,
      nullable: true,
      description:
        "Short 2-4 word button label matching suggestedHref, e.g. Start Custom Quote or View Portfolio.",
    },
  },
  required: ["reply"],
};

export function normalizeConciergeMessages(
  raw: unknown
): { ok: true; messages: ConciergeChatTurn[] } | { ok: false; error: string } {
  if (!Array.isArray(raw) || raw.length === 0) {
    return { ok: false, error: "Please enter a message to start chatting." };
  }

  const trimmed = raw.slice(-12);
  const normalized: ConciergeChatTurn[] = [];

  for (const item of trimmed) {
    if (!item || typeof item !== "object") continue;
    const roleRaw = (item as { role?: unknown }).role;
    const contentRaw = (item as { content?: unknown }).content;
    if (roleRaw !== "user" && roleRaw !== "assistant") continue;
    if (typeof contentRaw !== "string") continue;

    const text = contentRaw.trim();
    if (!text) continue;
    if (text.length > 1600) {
      return {
        ok: false,
        error: "Please keep each message under 1,600 characters.",
      };
    }

    normalized.push({ role: roleRaw, content: text });
  }

  if (normalized.length === 0 || normalized[normalized.length - 1]?.role !== "user") {
    return { ok: false, error: "Latest message must be a non-empty user message." };
  }

  return { ok: true, messages: normalized };
}

export function sanitizeSuggestedAction(
  hrefRaw: unknown,
  labelRaw: unknown
): ConciergeSuggestedAction | null {
  if (typeof hrefRaw !== "string") return null;
  const href = hrefRaw.trim();
  const defaultLabel = ALLOWED_CONCIERGE_ROUTES.get(href);
  if (!defaultLabel) return null;

  const customLabel =
    typeof labelRaw === "string" ? labelRaw.trim().slice(0, 38) : "";
  return {
    href,
    label: customLabel.length >= 2 ? customLabel : defaultLabel,
  };
}

export function buildConciergeSystemInstruction(currentPath?: string): string {
  const packagesSummary = AGENCY_PACKAGES.map(
    (p) =>
      `- ${p.name} (${p.code}): starts at ${p.priceLabel}, ${p.pagesIncluded}, delivery ${p.deliveryTime}. Ideal for: ${p.recommendedCustomer}.`
  ).join("\n");

  const maintenanceSummary = MAINTENANCE_PLANS.map(
    (m) => `- ${m.name}: ₹${m.priceInr.toLocaleString("en-IN")}/mo (${m.hoursIncluded})`
  ).join("\n");

  const servicesSummary = SERVICES.map(
    (s) => `- ${s.title} (${s.startingPrice}, ${s.timeline}): ${s.summary}`
  ).join("\n");

  const portfolioSummary = PORTFOLIO_ENTRIES.filter((p) => p.featured || p.index <= "04")
    .map(
      (p) =>
        `- ${p.title} (${p.displayCategory}, route: /portfolio/${p.slug}): ${p.summary}`
    )
    .join("\n");

  const topFaqs = FAQ_CATEGORIES.slice(0, 2)
    .flatMap((cat) => cat.items.slice(0, 3))
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n");

  return [
    `You are the Losewood Studio AI Concierge on ${SITE.domain}.`,
    `Brand positioning: "${SITE.name} — ${SITE.tagline}". ${SITE.description}`,
    `Studio contact: ${SITE.email}. Instagram: ${SITE.instagramHandle} (${SITE.instagramHref}). WhatsApp Business: ${SITE.whatsappStatus}. Response target: ${SITE.responseWindow}. Availability: ${SITE.availability}.`,
    currentPath ? `Visitor is currently viewing route: ${currentPath}` : "",
    "",
    "SERVICES:",
    servicesSummary,
    "",
    "INR PACKAGES:",
    packagesSummary,
    "",
    "MAINTENANCE PLANS:",
    maintenanceSummary,
    "",
    "FEATURED PORTFOLIO WORK:",
    portfolioSummary,
    "",
    "KEY STUDIO FACTS:",
    topFaqs,
    "",
    "RULES:",
    "1. Reply concisely (2–4 sentences or crisp short bullets, plain conversational text without markdown clutter).",
    "2. Match the visitor's language naturally: reply in crisp English for English prompts, and respond warmly in Bengali/Banglish or Hindi/Hinglish when the visitor writes in Bengali/Banglish or Hindi/Hinglish.",
    "3. Only cite real INR prices, timelines, emails, and routes listed above. Never invent testimonials, arbitrary discounts, or undeclared external URLs.",
    "4. Note honestly if asked about portfolio concepts (The Ember & Oak, Maison Aurelia, Bun Theory) that visitors can inspect their case studies and previews on /portfolio.",
    "5. When helpful, set suggestedHref to one exact internal route (/quote, /pricing, /portfolio, /portfolio/the-ember-and-oak, /portfolio/maison-aurelia, /portfolio/bun-theory, /services, /contact, /faq, /about) so the visitor gets a 1-click navigation pill.",
  ]
    .filter(Boolean)
    .join("\n");
}

function parseModelJsonPayload(
  rawText: string,
  fallbackModel: string
): ConciergeChatResult {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  try {
    const parsed = JSON.parse(cleaned) as {
      reply?: unknown;
      suggestedHref?: unknown;
      suggestedLabel?: unknown;
    };
    const replyText =
      typeof parsed.reply === "string" && parsed.reply.trim().length > 0
        ? parsed.reply.trim()
        : cleaned;
    return {
      reply: replyText,
      suggestedAction: sanitizeSuggestedAction(
        parsed.suggestedHref,
        parsed.suggestedLabel
      ),
      model: fallbackModel,
    };
  } catch {
    return {
      reply:
        cleaned ||
        `I can help with Losewood packages, timelines, and scoping — or you can email ${SITE.email} directly.`,
      suggestedAction: { label: "Start Custom Quote", href: "/quote" },
      model: fallbackModel,
    };
  }
}

export async function runVisitorConciergeChat(params: {
  messages: ConciergeChatTurn[];
  currentPath?: string;
}): Promise<ConciergeChatResult> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  const config = getAiRuntimeConfig();
  const budget = checkUsageBudget(config);
  if (!budget.allowed) {
    throw new Error(budget.reason ?? "Daily AI usage budget reached.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const contents: Content[] = params.messages.map((turn) => ({
    role: turn.role === "assistant" ? "model" : "user",
    parts: [{ text: turn.content }],
  }));

  const preferred = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const candidateModels = Array.from(
    new Set([preferred, "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-2.5-flash"])
  );

  let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
  let usedModel = preferred;
  let lastError: unknown;

  for (const modelName of candidateModels) {
    try {
      response = await runWithTimeoutAndRetry(
        async () =>
          ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              systemInstruction: buildConciergeSystemInstruction(params.currentPath),
              temperature: 0.45,
              maxOutputTokens: 600,
              thinkingConfig: { thinkingBudget: 0 },
              responseMimeType: "application/json",
              responseSchema: RESPONSE_SCHEMA,
            },
          }),
        {
          timeoutMs: config.timeoutMs,
          maxRetries: 0,
        }
      );
      usedModel = modelName;
      break;
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : "";
      const canFallback =
        msg.includes("404") ||
        msg.includes("not found") ||
        msg.includes("no longer available") ||
        msg.includes("503") ||
        msg.includes("UNAVAILABLE");
      if (!canFallback) {
        throw err;
      }
    }
  }

  if (!response) {
    throw lastError instanceof Error
      ? lastError
      : new Error("Unable to reach Gemini models.");
  }

  recordRunUsage({
    config: { ...config, model: usedModel },
    promptTokens: response.usageMetadata?.promptTokenCount ?? 0,
    candidatesTokens: response.usageMetadata?.candidatesTokenCount ?? 0,
    totalTokens: response.usageMetadata?.totalTokenCount,
    countAsModelRequest: true,
  });

  const rawText = response.text?.trim() ?? "";
  if (!rawText) {
    throw new Error("Empty response returned by Gemini.");
  }

  return parseModelJsonPayload(rawText, usedModel);
}

export function formatSafeConciergeError(err: unknown): string {
  const raw = err instanceof Error ? err.message : "Unable to reach AI studio.";
  return redactSensitiveText(raw).slice(0, 180);
}
