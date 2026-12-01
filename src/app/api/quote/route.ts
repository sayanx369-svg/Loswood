import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  checkSpamSignals,
  createReferenceId,
  validateQuotePayload,
  type QuotePayload,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`quote:${clientIp}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message: `Too many requests from your connection. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    let body: QuotePayload;
    try {
      body = (await request.json()) as QuotePayload;
    } catch {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const spamReason = checkSpamSignals(body.honeypot, body.formStartedAt);
    if (spamReason) {
      return NextResponse.json(
        { ok: false, message: spamReason },
        { status: 400 }
      );
    }

    const fieldErrors = validateQuotePayload(body);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please complete the required scope fields before submitting.",
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const referenceId = createReferenceId("Q");
    const submittedAt = new Date().toISOString();

    const record = {
      type: "quote",
      referenceId,
      submittedAt,
      name: body.name.trim(),
      email: body.email.trim(),
      company: body.company?.trim() || undefined,
      websiteUrl: body.websiteUrl?.trim() || undefined,
      services: body.services,
      selectedPackage: body.selectedPackage?.trim() || undefined,
      requestedPages:
        typeof body.requestedPages === "number" ? body.requestedPages : undefined,
      desiredFeatures: Array.isArray(body.desiredFeatures)
        ? body.desiredFeatures
        : undefined,
      addOns: Array.isArray(body.addOns) ? body.addOns : undefined,
      domainOption: body.domainOption?.trim() || undefined,
      hostingOption: body.hostingOption?.trim() || undefined,
      maintenancePlan: body.maintenancePlan?.trim() || undefined,
      estimatedRangeInr: body.estimatedRangeInr?.trim() || undefined,
      budget: body.budget.trim(),
      timeline: body.timeline.trim(),
      summary: body.summary.trim(),
    };

    const webhookUrl = process.env.LOSEWOOD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
      } catch (err) {
        console.error("[Losewood Quote] Webhook forwarding failed:", err);
      }
    }

    console.info("[Losewood Quote] Project enquiry received:", {
      referenceId,
      selectedPackage: record.selectedPackage,
      services: record.services,
      estimatedRangeInr: record.estimatedRangeInr,
      budget: record.budget,
      submittedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        message:
          "Project enquiry received. We will send a written acknowledgement and follow-up within 1 business day (Mon–Sat, IST).",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "An unexpected server error occurred. Please email hello@losewood.store directly.",
      },
      { status: 500 }
    );
  }
}
