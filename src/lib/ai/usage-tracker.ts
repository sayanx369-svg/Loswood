import { estimateTokenCost, type AiRuntimeConfig } from "./config";
import type { UsageAndCostSnapshot } from "./types";

interface DailyUsageCounters {
  dateKey: string;
  requestsUsed: number;
  promptTokens: number;
  candidatesTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
}

const globalUsageStore = globalThis as unknown as {
  __losewoodAiDailyUsage?: DailyUsageCounters;
};

function currentDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getStore(): DailyUsageCounters {
  const today = currentDateKey();
  if (
    !globalUsageStore.__losewoodAiDailyUsage ||
    globalUsageStore.__losewoodAiDailyUsage.dateKey !== today
  ) {
    globalUsageStore.__losewoodAiDailyUsage = {
      dateKey: today,
      requestsUsed: 0,
      promptTokens: 0,
      candidatesTokens: 0,
      totalTokens: 0,
      estimatedCostUsd: 0,
    };
  }
  return globalUsageStore.__losewoodAiDailyUsage;
}

export function checkUsageBudget(config: AiRuntimeConfig): {
  allowed: boolean;
  reason?: string;
  counters: DailyUsageCounters;
} {
  const counters = getStore();

  if (counters.requestsUsed >= config.dailyRequestLimit) {
    return {
      allowed: false,
      reason: `Daily AI request limit reached (${config.dailyRequestLimit} requests/day).`,
      counters,
    };
  }

  if (counters.totalTokens >= config.dailyTokenLimit) {
    return {
      allowed: false,
      reason: `Daily AI token budget reached (${config.dailyTokenLimit.toLocaleString()} tokens/day).`,
      counters,
    };
  }

  if (counters.estimatedCostUsd >= config.dailyCostLimitUsd) {
    return {
      allowed: false,
      reason: `Daily estimated AI spend limit reached ($${config.dailyCostLimitUsd.toFixed(2)} USD).`,
      counters,
    };
  }

  return { allowed: true, counters };
}

export function recordRunUsage(params: {
  config: AiRuntimeConfig;
  promptTokens: number;
  candidatesTokens: number;
  totalTokens?: number;
  countAsModelRequest: boolean;
}): UsageAndCostSnapshot {
  const counters = getStore();
  const prompt = Math.max(0, Math.floor(params.promptTokens));
  const candidates = Math.max(0, Math.floor(params.candidatesTokens));
  const total = Math.max(prompt + candidates, Math.floor(params.totalTokens ?? 0));

  const runCost = estimateTokenCost(
    params.config.model,
    prompt,
    candidates,
    params.config.inrPerUsd
  );

  if (params.countAsModelRequest) {
    counters.requestsUsed += 1;
    counters.promptTokens += prompt;
    counters.candidatesTokens += candidates;
    counters.totalTokens += total;
    counters.estimatedCostUsd = Number(
      (counters.estimatedCostUsd + runCost.estimatedCostUsd).toFixed(6)
    );
  }

  return {
    model: params.config.model,
    promptTokens: prompt,
    candidatesTokens: candidates,
    totalTokens: total,
    estimatedCostUsd: runCost.estimatedCostUsd,
    estimatedCostInr: runCost.estimatedCostInr,
    dailyRequestsUsed: counters.requestsUsed,
    dailyRequestsLimit: params.config.dailyRequestLimit,
    dailyTokensUsed: counters.totalTokens,
    dailyTokensLimit: params.config.dailyTokenLimit,
    dailyCostUsd: counters.estimatedCostUsd,
    dailyCostLimitUsd: params.config.dailyCostLimitUsd,
  };
}

export function getUsageSummarySnapshot(config: AiRuntimeConfig) {
  const counters = getStore();
  return {
    dateKey: counters.dateKey,
    requestsUsed: counters.requestsUsed,
    requestsLimit: config.dailyRequestLimit,
    totalTokensUsed: counters.totalTokens,
    tokensLimit: config.dailyTokenLimit,
    estimatedCostUsd: counters.estimatedCostUsd,
    costLimitUsd: config.dailyCostLimitUsd,
  };
}

export function resetDailyUsageForTest(): void {
  globalUsageStore.__losewoodAiDailyUsage = undefined;
}
