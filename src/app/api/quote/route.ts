import { NextResponse } from "next/server";
import { dispatchEnquiryEmails } from "@/lib/email";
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

    const emailResult = await dispatchEnquiryEmails({
      kind: "quote",
      referenceId,
      customerName: record.name,
      customerEmail: record.email,
      subjectSummary: `${record.selectedPackage ?? "Custom Scope"} (${record.estimatedRangeInr ?? record.budget})`,
      bodyText: [
        `Reference: ${referenceId}`,
        `Submitted: ${submittedAt}`,
        `Name: ${record.name}`,
        `Email: ${record.email}`,
        record.company ? `Company: ${record.company}` : null,
        record.websiteUrl ? `Website: ${record.websiteUrl}` : null,
        `Package: ${record.selectedPackage ?? "Custom"}`,
        `Estimated INR Range: ${record.estimatedRangeInr ?? record.budget}`,
        `Timeline: ${record.timeline}`,
        `Services: ${record.services.join(", ")}`,
        "",
        "Requirements Summary:",
        record.summary,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    console.info("[Losewood Quote] Project enquiry received:", {
      referenceId,
      selectedPackage: record.selectedPackage,
      services: record.services,
      estimatedRangeInr: record.estimatedRangeInr,
      budget: record.budget,
      submittedAt,
      emailDelivered: emailResult.delivered,
      notificationTarget: emailResult.recipient,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        emailDelivered: emailResult.delivered,
        supportEmail: emailResult.recipient,
        message: emailResult.delivered
          ? "Project enquiry received and emailed cleanly to hellolosewood@gmail.com."
          : "Project enquiry logged with your reference ID. Automated email delivery awaits email provider configuration (you may also email hellolosewood@gmail.com).",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "An unexpected server error occurred. Please email hellolosewood@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
