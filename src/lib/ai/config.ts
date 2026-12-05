import type { AiToolName } from "./types";

export const SUPPORTED_GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-pro",
] as const;

export type SupportedGeminiModel = (typeof SUPPORTED_GEMINI_MODELS)[number];

export const ALL_AI_TOOLS: readonly AiToolName[] = [
  "classify_lead_and_services",
  "calculate_losewood_estimate",
  "audit_public_website",
  "generate_research_report",
  "route_to_specialist_agent",
  "emit_workflow_event",
  "request_human_approval",
] as const;

export interface AiRuntimeConfig {
  model: string;
  enabledTools: AiToolName[];
  temperature: number;
  maxOutputTokens: number;
  maxToolTurns: number;
  timeoutMs: number;
  maxRetries: number;
  dailyRequestLimit: number;
  dailyTokenLimit: number;
  dailyCostLimitUsd: number;
  inrPerUsd: number;
}

/**
 * Approximate public API token pricing in USD per 1M tokens for internal budget tracking.
 */
const MODEL_RATES_USD_PER_1M: Record<
  string,
  { input: number; output: number }
> = {
  "gemini-2.5-flash": { input: 0.15, output: 0.6 },
  "gemini-2.5-flash-lite": { input: 0.075, output: 0.3 },
  "gemini-2.5-pro": { input: 1.25, output: 10.0 },
};

function parsePositiveNumber(
  raw: string | undefined,
  fallback: number
): number {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function getAiRuntimeConfig(overrides?: {
  modelOverride?: string;
  enabledToolsOverride?: AiToolName[];
}): AiRuntimeConfig {
  const envModel = process.env.GEMINI_MODEL?.trim();
  const candidateModel = overrides?.modelOverride?.trim() || envModel || "gemini-2.5-flash";

  const enabledTools =
    overrides?.enabledToolsOverride && overrides.enabledToolsOverride.length > 0
      ? overrides.enabledToolsOverride.filter((t): t is AiToolName =>
          ALL_AI_TOOLS.includes(t)
        )
      : [...ALL_AI_TOOLS];

  return {
    model: candidateModel,
    enabledTools: enabledTools.length > 0 ? enabledTools : [...ALL_AI_TOOLS],
    temperature: 0.25,
    maxOutputTokens: 2048,
    maxToolTurns: 5,
    timeoutMs: parsePositiveNumber(process.env.AI_REQUEST_TIMEOUT_MS, 20000),
    maxRetries: Math.min(3, Math.floor(parsePositiveNumber(process.env.AI_MAX_RETRIES, 2))),
    dailyRequestLimit: parsePositiveNumber(process.env.AI_DAILY_REQUEST_LIMIT, 100),
    dailyTokenLimit: parsePositiveNumber(process.env.AI_DAILY_TOKEN_LIMIT, 250_000),
    dailyCostLimitUsd: parsePositiveNumber(process.env.AI_DAILY_USD_LIMIT, 2.0),
    inrPerUsd: 86,
  };
}

export function estimateTokenCost(
  model: string,
  promptTokens: number,
  candidatesTokens: number,
  inrPerUsd = 86
): { estimatedCostUsd: number; estimatedCostInr: number } {
  const rate = MODEL_RATES_USD_PER_1M[model] ?? MODEL_RATES_USD_PER_1M["gemini-2.5-flash"];
  const usd =
    (Math.max(0, promptTokens) / 1_000_000) * rate.input +
    (Math.max(0, candidatesTokens) / 1_000_000) * rate.output;
  const roundedUsd = Number(usd.toFixed(6));
  const roundedInr = Number((usd * inrPerUsd).toFixed(4));
  return {
    estimatedCostUsd: roundedUsd,
    estimatedCostInr: roundedInr,
  };
}
