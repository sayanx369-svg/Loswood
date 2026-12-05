import { NextResponse } from "next/server";
import { getIntegrationReadiness } from "@/lib/env.server";
import { checkConfigurableRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  formatSafeConciergeError,
  normalizeConciergeMessages,
  runVisitorConciergeChat,
} from "@/lib/ai/concierge";
import { SITE } from "@/lib/site";

export async function GET() {
  const readiness = getIntegrationReadiness();
  return NextResponse.json({
    ok: true,
    provider: "gemini",
    configured: readiness.geminiConfigured,
    supportEmail: SITE.email,
  });
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkConfigurableRateLimit(`ai-chat:${clientIp}`, 25, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many chat messages right now. Please wait ${rate.retryAfterSeconds}s or email ${SITE.email}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const record = (body ?? {}) as { messages?: unknown; currentPath?: unknown };
  const normalized = normalizeConciergeMessages(record.messages);
  if (!normalized.ok) {
    return NextResponse.json(
      { ok: false, message: normalized.error },
      { status: 422 }
    );
  }

  const currentPath =
    typeof record.currentPath === "string"
      ? record.currentPath.slice(0, 100)
      : undefined;

  try {
    const result = await runVisitorConciergeChat({
      messages: normalized.messages,
      currentPath,
    });

    return NextResponse.json({
      ok: true,
      provider: "gemini",
      model: result.model,
      reply: result.reply,
      suggestedAction: result.suggestedAction,
    });
  } catch (err) {
    const safeDetail = formatSafeConciergeError(err);
    const missingKey = safeDetail.toLowerCase().includes("not configured");
    return NextResponse.json(
      {
        ok: false,
        message: missingKey
          ? `Studio AI is currently offline while Gemini credentials are configured. You can reach us at ${SITE.email}.`
          : `Studio AI could not complete that reply right now. Please try again or reach us at ${SITE.email}.`,
        detail: safeDetail,
      },
      { status: missingKey ? 503 : 500 }
    );
  }
}
