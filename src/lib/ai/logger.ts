import type { LosewoodAiStore } from "./storage/types";
import type { RedactedAgentRunLog } from "./types";

/**
 * Strips emails, phone numbers, and secret-like tokens before any run summary
 * or diagnostic message is logged, persisted, or returned.
 */
export function redactSensitiveText(input: string): string {
  return input
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .replace(/(?:\+?\d[\d\s\-()]{7,}\d)/g, "[redacted-phone]")
    .replace(
      /\b(AIza[0-9A-Za-z\-_]{12,}|sk-[0-9A-Za-z\-_]{12,}|sb_secret_[0-9A-Za-z\-_]{8,}|sb_publishable_[0-9A-Za-z\-_]{8,})\b/g,
      "[redacted-key]"
    )
    .trim();
}

export async function logAgentRun(
  store: LosewoodAiStore,
  entry: Omit<RedactedAgentRunLog, "persistedToSupabase">
): Promise<RedactedAgentRunLog> {
  const record: RedactedAgentRunLog = {
    ...entry,
    persistedToSupabase: store.kind === "supabase",
  };
  await store.insertAgentRunLog(record);
  return record;
}
