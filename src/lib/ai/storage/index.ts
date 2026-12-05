import { getPublicSupabaseConfig } from "../../env.public";
import { getSupabaseElevatedServerKey } from "../../env.server";
import { InMemoryTestAiStore } from "./memory-test-store";
import { SupabaseAiStore } from "./supabase-store";
import { StorageUnavailableError, type LosewoodAiStore } from "./types";

export { InMemoryTestAiStore } from "./memory-test-store";
export { SupabaseAiStore } from "./supabase-store";
export {
  PersistenceError,
  StorageUnavailableError,
  isValidUuid,
  type LosewoodAiStore,
} from "./types";

export function getPersistentStorageReadiness(): {
  ready: boolean;
  missingVars: string[];
} {
  const publicCfg = getPublicSupabaseConfig();
  const elevatedKey = getSupabaseElevatedServerKey();

  const missingVars: string[] = [];
  if (!publicCfg?.url) missingVars.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!elevatedKey) missingVars.push("SUPABASE_SECRET_KEY");

  return {
    ready: missingVars.length === 0,
    missingVars,
  };
}

/**
 * Resolves the active store.
 * - Never falls back to publishable-key access when SUPABASE_SECRET_KEY is missing.
 * - Fails closed when persistent storage is requested/required (including all production runs).
 * - Preserves InMemoryTestAiStore strictly for explicit dev/test injection.
 */
export function resolveAiStore(options?: {
  storeOverride?: LosewoodAiStore;
  allowTestStore?: boolean;
}): LosewoodAiStore {
  if (options?.storeOverride) {
    return options.storeOverride;
  }

  const readiness = getPersistentStorageReadiness();
  if (readiness.ready) {
    return new SupabaseAiStore();
  }

  if (options?.allowTestStore && process.env.NODE_ENV !== "production") {
    return new InMemoryTestAiStore();
  }

  throw new StorageUnavailableError(
    `Persistent Supabase storage unavailable. Missing environment variable(s): ${readiness.missingVars.join(
      ", "
    )}.`,
    readiness.missingVars
  );
}
