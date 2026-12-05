import { NextResponse } from "next/server";
import { dispatchEnquiryEmails } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  checkSpamSignals,
  createReferenceId,
  validateContactPayload,
  type ContactPayload,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`contact:${clientIp}`);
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

    let body: ContactPayload;
    try {
      body = (await request.json()) as ContactPayload;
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

    const fieldErrors = validateContactPayload(body);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const referenceId = createReferenceId("C");
    const submittedAt = new Date().toISOString();

    const record = {
      type: "contact",
      referenceId,
      submittedAt,
      name: body.name.trim(),
      email: body.email.trim(),
      topic: body.topic.trim(),
      message: body.message.trim(),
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
        console.error("[Losewood Contact] Webhook forwarding failed:", err);
      }
    }

    const emailResult = await dispatchEnquiryEmails({
      kind: "contact",
      referenceId,
      customerName: record.name,
      customerEmail: record.email,
      subjectSummary: record.topic,
      bodyText: [
        `Reference: ${referenceId}`,
        `Submitted: ${submittedAt}`,
        `Name: ${record.name}`,
        `Email: ${record.email}`,
        `Topic: ${record.topic}`,
        "",
        "Message:",
        record.message,
      ].join("\n"),
    });

    console.info("[Losewood Contact] Enquiry received:", {
      referenceId,
      topic: record.topic,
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
          ? "Your message has been logged and emailed to our studio team."
          : "Your message has been logged with your reference ID. Automated email delivery requires email provider configuration (you may also reach hellolosewood@gmail.com).",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "An unexpected server error occurred. Please email hellolosewood@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
