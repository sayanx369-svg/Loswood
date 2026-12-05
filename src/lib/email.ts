import { SITE } from "./site";

export const SUPPORT_NOTIFICATION_EMAIL =
  process.env.SUPPORT_NOTIFICATION_EMAIL?.trim() || SITE.email;

export interface EmailProviderStatus {
  configured: boolean;
  provider: "resend";
  recipient: string;
  missingVars: string[];
}

export interface EmailDispatchResult {
  configured: boolean;
  delivered: boolean;
  recipient: string;
  missingVars: string[];
  error?: string;
}

export function getEmailProviderStatus(): EmailProviderStatus {
  const missingVars: string[] = [];
  if (!process.env.RESEND_API_KEY?.trim()) missingVars.push("RESEND_API_KEY");
  if (!process.env.EMAIL_FROM_ADDRESS?.trim()) missingVars.push("EMAIL_FROM_ADDRESS");

  return {
    configured: missingVars.length === 0,
    provider: "resend",
    recipient: SUPPORT_NOTIFICATION_EMAIL,
    missingVars,
  };
}

async function sendViaResend(params: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<{ ok: boolean; error?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: params.from,
        to: params.to,
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      return { ok: false, error: `Email provider returned HTTP ${res.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error sending transactional email." };
  } finally {
    clearTimeout(timer);
  }
}

export async function dispatchEnquiryEmails(params: {
  kind: "contact" | "quote";
  referenceId: string;
  customerName: string;
  customerEmail: string;
  subjectSummary: string;
  bodyText: string;
}): Promise<EmailDispatchResult> {
  if (typeof window !== "undefined") {
    throw new Error("dispatchEnquiryEmails must execute strictly on the server.");
  }

  const status = getEmailProviderStatus();
  if (!status.configured) {
    return {
      configured: false,
      delivered: false,
      recipient: status.recipient,
      missingVars: status.missingVars,
    };
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const fromAddress = process.env.EMAIL_FROM_ADDRESS!.trim();

  // 1. Send admin notification to Losewood support inbox (hellolosewood@gmail.com)
  const adminRes = await sendViaResend({
    apiKey,
    from: fromAddress,
    to: [SUPPORT_NOTIFICATION_EMAIL],
    replyTo: params.customerEmail,
    subject: `[Losewood ${params.kind.toUpperCase()} ${params.referenceId}] ${params.subjectSummary}`,
    text: params.bodyText,
  });

  if (!adminRes.ok) {
    return {
      configured: true,
      delivered: false,
      recipient: SUPPORT_NOTIFICATION_EMAIL,
      missingVars: [],
      error: adminRes.error,
    };
  }

  // 2. Send customer acknowledgement email (best-effort after admin inbox succeeds)
  await sendViaResend({
    apiKey,
    from: fromAddress,
    to: [params.customerEmail],
    replyTo: SUPPORT_NOTIFICATION_EMAIL,
    subject: `Losewood received your enquiry (${params.referenceId})`,
    text: [
      `Hello ${params.customerName},`,
      "",
      `Thank you for contacting Losewood (${SITE.domain}).`,
      `Your enquiry reference is ${params.referenceId}.`,
      "",
      `We typically reply ${SITE.responseWindow.toLowerCase()} from ${SUPPORT_NOTIFICATION_EMAIL}.`,
      "",
      "Regards,",
      "Losewood — Digital Experiences. Crafted with Purpose.",
      SUPPORT_NOTIFICATION_EMAIL,
    ].join("\n"),
  });

  return {
    configured: true,
    delivered: true,
    recipient: SUPPORT_NOTIFICATION_EMAIL,
    missingVars: [],
  };
}
