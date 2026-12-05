import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/ai/admin-auth";
import { AGENT_ROLE_REGISTRY } from "@/lib/ai/agents/registry";
import {
  ALL_AI_TOOLS,
  SUPPORTED_GEMINI_MODELS,
  getAiRuntimeConfig,
} from "@/lib/ai/config";
import {
  KNOWLEDGE_SECTION_NAMES,
  LOSEWOOD_KNOWLEDGE_BASE_VERSION,
} from "@/lib/ai/knowledge";
import { redactSensitiveText } from "@/lib/ai/logger";
import { runLosewoodOrchestrator } from "@/lib/ai/orchestrator";
import {
  FORBIDDEN_AGENT_CAPABILITIES,
  INITIAL_PERMISSION_POLICY,
} from "@/lib/ai/permissions";
import {
  PersistenceError,
  StorageUnavailableError,
  getPersistentStorageReadiness,
  resolveAiStore,
} from "@/lib/ai/storage";
import type { AiToolName } from "@/lib/ai/types";
import { getUsageSummarySnapshot } from "@/lib/ai/usage-tracker";
import { getIntegrationReadiness } from "@/lib/env.server";
import {
  checkConfigurableRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

const MAX_REQUEST_BYTES = 32_768;

export async function GET(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkConfigurableRateLimit(`admin-ai-get:${clientIp}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Rate limit exceeded. Retry in ${rate.retryAfterSeconds}s.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const auth = verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, message: auth.reason ?? "Unauthorized." },
      { status: 403 }
    );
  }

  const config = getAiRuntimeConfig();
  const storageReadiness = getPersistentStorageReadiness();

  let recentLogs: Awaited<ReturnType<ReturnType<typeof resolveAiStore>["getRecentRunLogs"]>> = [];
  let recentEvents: Awaited<ReturnType<ReturnType<typeof resolveAiStore>["getRecentDomainEvents"]>> = [];
  let storageError: string | undefined;

  if (storageReadiness.ready) {
    try {
      const store = resolveAiStore();
      [recentLogs, recentEvents] = await Promise.all([
        store.getRecentRunLogs(20),
        store.getRecentDomainEvents(20),
      ]);
    } catch (err) {
      storageError =
        err instanceof Error
          ? redactSensitiveText(err.message)
          : "Failed to read persistent Supabase storage.";
    }
  }

  return NextResponse.json(
    {
      ok: true,
      authMode: auth.mode,
      integrations: getIntegrationReadiness(),
      persistentStorage: {
        ready: storageReadiness.ready,
        missingVars: storageReadiness.missingVars,
        error: storageError,
      },
      config: {
        defaultModel: config.model,
        supportedModels: SUPPORTED_GEMINI_MODELS,
        enabledTools: config.enabledTools,
        allTools: ALL_AI_TOOLS,
        timeoutMs: config.timeoutMs,
        maxRetries: config.maxRetries,
        maxToolTurns: config.maxToolTurns,
      },
      permissions: INITIAL_PERMISSION_POLICY,
      forbiddenCapabilities: FORBIDDEN_AGENT_CAPABILITIES,
      knowledgeBase: {
        version: LOSEWOOD_KNOWLEDGE_BASE_VERSION,
        sections: KNOWLEDGE_SECTION_NAMES,
      },
      agentRolesCount: Object.keys(AGENT_ROLE_REGISTRY).length,
      usage: getUsageSummarySnapshot(config),
      recentLogs,
      recentEvents,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkConfigurableRateLimit(`admin-ai-post:${clientIp}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Rate limit exceeded. Retry in ${rate.retryAfterSeconds}s.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const auth = verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, message: auth.reason ?? "Unauthorized." },
      { status: 403 }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request body exceeds 32KB limit." },
      { status: 413 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, message: "JSON payload must be an object." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const requestText =
    typeof body.requestText === "string" ? body.requestText.trim() : "";
  if (requestText.length < 10 || requestText.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please supply a requirement description (10–3000 characters).",
      },
      { status: 422 }
    );
  }

  const enabledToolsOverride = Array.isArray(body.enabledToolsOverride)
    ? body.enabledToolsOverride.filter(
        (t): t is AiToolName =>
          typeof t === "string" && (ALL_AI_TOOLS as readonly string[]).includes(t)
      )
    : undefined;

  const dryRunWithoutModel = Boolean(body.dryRunWithoutModel);

  try {
    const store = resolveAiStore({ allowTestStore: dryRunWithoutModel });
    const result = await runLosewoodOrchestrator(
      {
        requestText,
        companyName:
          typeof body.companyName === "string"
            ? body.companyName.trim().slice(0, 120)
            : undefined,
        targetWebsiteUrl:
          typeof body.targetWebsiteUrl === "string"
            ? body.targetWebsiteUrl.trim().slice(0, 300)
            : undefined,
        industryHint:
          typeof body.industryHint === "string"
            ? body.industryHint.trim().slice(0, 100)
            : undefined,
        idempotencyKey:
          typeof body.idempotencyKey === "string"
            ? body.idempotencyKey.trim().slice(0, 140)
            : undefined,
        includeExternalContactIntent: Boolean(body.includeExternalContactIntent),
        requestedFinalQuote: Boolean(body.requestedFinalQuote),
        requestedDiscountPercent:
          typeof body.requestedDiscountPercent === "number"
            ? body.requestedDiscountPercent
            : undefined,
        isIncomingSupportQuestion: Boolean(body.isIncomingSupportQuestion),
        requestedDemoBuild: Boolean(body.requestedDemoBuild),
        requestedCommitment: Boolean(body.requestedCommitment),
        requestedPaymentVerification: Boolean(body.requestedPaymentVerification),
        requestedDeployment: Boolean(body.requestedDeployment),
        requestedDestructiveAction: Boolean(body.requestedDestructiveAction),
        requestedPaymentAction: Boolean(body.requestedPaymentAction),
        dryRunWithoutModel,
        modelOverride:
          typeof body.modelOverride === "string"
            ? body.modelOverride.trim().slice(0, 80)
            : undefined,
        enabledToolsOverride,
      },
      { storeOverride: store }
    );

    const recentLogs = await store.getRecentRunLogs(20);
    return NextResponse.json(
      {
        ok: true,
        storageBackend: store.kind,
        result,
        recentLogs,
      },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json(
        {
          ok: false,
          code: "storage_unavailable",
          missingVars: err.missingVars,
          message: err.message,
        },
        { status: 503 }
      );
    }
    if (err instanceof PersistenceError) {
      return NextResponse.json(
        {
          ok: false,
          code: "persistence_error",
          message: redactSensitiveText(err.message),
        },
        { status: 500 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        message:
          err instanceof Error
            ? redactSensitiveText(err.message)
            : "Orchestrator execution failed.",
      },
      { status: 500 }
    );
  }
}
