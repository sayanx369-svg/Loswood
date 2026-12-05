import { NextResponse } from "next/server";
import { emitDomainEvent } from "@/lib/ai/events/bus";
import {
  isWithinReplayWindow,
  validateEmitEventInput,
  verifyWebhookSignature,
} from "@/lib/ai/events/contracts";
import { redactSensitiveText } from "@/lib/ai/logger";
import {
  PersistenceError,
  StorageUnavailableError,
  resolveAiStore,
} from "@/lib/ai/storage";
import {
  checkConfigurableRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

const MAX_WEBHOOK_BYTES = 32_768;

/**
 * Signed inbound webhook endpoint for n8n Cloud workflows to send events
 * (e.g. `customer.replied`, `payment.verified`) into Losewood's persistent
 * Supabase event bus with strict HMAC, replay window, and schema checks.
 */
export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkConfigurableRateLimit(`n8n-ingest:${clientIp}`, 30, 60_000);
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

  const configuredSecret = process.env.LOSEWOOD_N8N_WEBHOOK_SECRET?.trim() ?? "";
  if (!configuredSecret) {
    return NextResponse.json(
      {
        ok: false,
        message: "LOSEWOOD_N8N_WEBHOOK_SECRET is not configured.",
      },
      { status: 503 }
    );
  }

  const timestampHeader = request.headers.get("x-losewood-timestamp");
  if (!isWithinReplayWindow(timestampHeader)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Webhook timestamp rejected (outside replay tolerance window).",
      },
      { status: 403 }
    );
  }

  const signature = request.headers.get("x-losewood-signature")?.trim() ?? "";
  const rawBody = await request.text();

  if (Buffer.byteLength(rawBody, "utf8") > MAX_WEBHOOK_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Webhook payload exceeds 32KB limit." },
      { status: 413 }
    );
  }

  if (!signature || !verifyWebhookSignature(rawBody, signature, configuredSecret)) {
    return NextResponse.json(
      { ok: false, message: "Invalid webhook signature." },
      { status: 403 }
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed JSON event payload." },
      { status: 400 }
    );
  }

  const validated = validateEmitEventInput(parsed);
  if (!validated.ok) {
    return NextResponse.json(
      { ok: false, message: validated.error },
      { status: 422 }
    );
  }

  try {
    // Strictly persistent Supabase storage required (fails closed if missing).
    const store = resolveAiStore({ allowTestStore: false });
    const { duplicate, event } = await emitDomainEvent(store, validated.data, {
      skipN8nForward: true,
    });

    return NextResponse.json(
      {
        ok: true,
        duplicate,
        eventId: event.eventId,
        status: event.status,
      },
      { status: duplicate ? 200 : 201 }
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
        { status: 422 }
      );
    }
    return NextResponse.json(
      { ok: false, message: "Failed to ingest domain event." },
      { status: 500 }
    );
  }
}
