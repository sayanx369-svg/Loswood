/**
 * Public (client-safe) runtime environment accessors.
 *
 * Security notes:
 * - Only NEXT_PUBLIC_* variables may live here.
 * - Uses static property access (`process.env.NEXT_PUBLIC_*`) so Next.js can
 *   inline public values safely into client bundles when configured.
 * - Never add Gemini keys or Supabase service_role/secret keys to this file.
 */

export interface PublicSupabaseConfig {
  url: string;
  publishableKey: string;
}

function normalizeHttpsUrl(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString().replace(/\/$/, "");
    }
    return "";
  } catch {
    return "";
  }
}

export function getPublicSupabaseStatus(): {
  urlConfigured: boolean;
  publishableKeyConfigured: boolean;
  ready: boolean;
} {
  const url = normalizeHttpsUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  return {
    urlConfigured: url.length > 0,
    publishableKeyConfigured: publishableKey.length > 0,
    ready: url.length > 0 && publishableKey.length > 0,
  };
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig | null {
  const url = normalizeHttpsUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  if (!url || !publishableKey) {
    return null;
  }

  return { url, publishableKey };
}
