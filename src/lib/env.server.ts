/**
 * Server-only runtime environment accessors for Gemini & Supabase server secrets.
 *
 * Security notes:
 * - Must NEVER be imported from `"use client"` components or browser code.
 * - GEMINI_API_KEY and optional SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY
 *   stay strictly server-side and are never prefixed with NEXT_PUBLIC_.
 * - Diagnostic helpers return booleans only — never raw secrets, prefixes, or lengths.
 */

import { getPublicSupabaseStatus } from "./env.public";

function assertServerContext() {
  if (typeof window !== "undefined") {
    throw new Error(
      "Server-only environment variables cannot be accessed in browser code."
    );
  }
}

export interface IntegrationReadiness {
  supabaseUrlConfigured: boolean;
  supabasePublishableKeyConfigured: boolean;
  supabasePublicReady: boolean;
  supabaseElevatedServerKeyConfigured: boolean;
  geminiConfigured: boolean;
  webhookConfigured: boolean;
}

function readRuntimeEnv(name: string): string {
  return process.env[name]?.trim() ?? "";
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getGeminiApiKey(): string | null {
  assertServerContext();
  const key = process.env.GEMINI_API_KEY?.trim() ?? "";
  return key.length > 0 ? key : null;
}

export function getSupabaseElevatedServerKey(): string | null {
  assertServerContext();
  const key =
    process.env.SUPABASE_SECRET_KEY?.trim() ??
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ??
    "";
  return key.length > 0 ? key : null;
}

export function getIntegrationReadiness(): IntegrationReadiness {
  assertServerContext();
  const publicFallback = getPublicSupabaseStatus();
  const runtimeUrl = readRuntimeEnv("NEXT_PUBLIC_SUPABASE_URL");
  const runtimePubKey = readRuntimeEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");

  const supabaseUrlConfigured =
    publicFallback.urlConfigured || isValidHttpUrl(runtimeUrl);
  const supabasePublishableKeyConfigured =
    publicFallback.publishableKeyConfigured || runtimePubKey.length > 0;

  return {
    supabaseUrlConfigured,
    supabasePublishableKeyConfigured,
    supabasePublicReady:
      supabaseUrlConfigured && supabasePublishableKeyConfigured,
    supabaseElevatedServerKeyConfigured:
      Boolean(process.env.SUPABASE_SECRET_KEY?.trim()) ||
      Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    webhookConfigured: Boolean(process.env.LOSEWOOD_WEBHOOK_URL?.trim()),
  };
}
