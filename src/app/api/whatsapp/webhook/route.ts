import { NextResponse } from "next/server";

/**
 * Meta WhatsApp Business Cloud API Webhook
 * - GET: Handles Meta's hub.verify_token & hub.challenge verification handshake.
 * - POST: Receives incoming WhatsApp messages & delivery status updates.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim() ?? "";

  if (
    mode === "subscribe" &&
    expectedToken.length > 0 &&
    token === expectedToken &&
    challenge
  ) {
    return new Response(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }

  return NextResponse.json(
    { ok: false, message: "Webhook verification failed." },
    { status: 403 }
  );
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const entryCount = Array.isArray(payload?.entry) ? payload.entry.length : 0;
    console.info("[Losewood WhatsApp Webhook] Event received:", { entryCount });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid webhook payload." },
      { status: 400 }
    );
  }
}
