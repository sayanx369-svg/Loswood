import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseElevatedServerKey } from "@/lib/env.server";
import type {
  WhatsAppChatRow,
  WhatsAppMessageRow,
  WhatsAppSender,
} from "./types";

const META_GRAPH_API_VERSION = "v21.0";

function assertServerSide() {
  if (typeof window !== "undefined") {
    throw new Error(
      "WhatsApp server utilities cannot execute in browser client code."
    );
  }
}

export function getWhatsAppSupabaseClient(): SupabaseClient {
  assertServerSide();

  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const secretKey = getSupabaseElevatedServerKey();

  const missing: string[] = [];
  if (!rawUrl) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!secretKey) missing.push("SUPABASE_SECRET_KEY");

  if (missing.length > 0 || !secretKey) {
    throw new Error(
      `Supabase server client unavailable. Missing environment variable(s): ${missing.join(
        ", "
      )}.`
    );
  }

  let supabaseOrigin: string;
  try {
    supabaseOrigin = new URL(rawUrl).origin;
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be a valid HTTP/HTTPS URL.");
  }

  return createClient(supabaseOrigin, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export interface UpsertWhatsAppChatInput {
  phoneNumber: string;
  contactName?: string | null;
  lastMessageAt?: string;
  clientOverride?: SupabaseClient;
}

export async function upsertWhatsAppChat(
  input: UpsertWhatsAppChatInput
): Promise<WhatsAppChatRow> {
  const client = input.clientOverride ?? getWhatsAppSupabaseClient();
  const nowIso = input.lastMessageAt ?? new Date().toISOString();
  const normalizedPhone = input.phoneNumber.trim();
  const normalizedName = input.contactName?.trim() || null;

  const { data: existing, error: fetchError } = await client
    .from("whatsapp_chats")
    .select("*")
    .eq("phone_number", normalizedPhone)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Failed to look up whatsapp_chats: ${fetchError.message}`);
  }

  if (existing) {
    const updatePayload: Partial<WhatsAppChatRow> = {
      last_message_at: nowIso,
    };
    if (normalizedName && normalizedName !== existing.contact_name) {
      updatePayload.contact_name = normalizedName;
    }

    const { data: updated, error: updateError } = await client
      .from("whatsapp_chats")
      .update(updatePayload)
      .eq("id", existing.id)
      .select("*")
      .single();

    if (updateError || !updated) {
      throw new Error(
        `Failed to update whatsapp_chats: ${updateError?.message ?? "No row returned."}`
      );
    }
    return updated as WhatsAppChatRow;
  }

  const { data: inserted, error: insertError } = await client
    .from("whatsapp_chats")
    .insert({
      phone_number: normalizedPhone,
      contact_name: normalizedName,
      ai_paused: false,
      last_message_at: nowIso,
    })
    .select("*")
    .single();

  if (insertError) {
    // Handle race condition if another concurrent webhook inserted the same phone_number first
    if (insertError.code === "23505") {
      const { data: raced, error: raceError } = await client
        .from("whatsapp_chats")
        .select("*")
        .eq("phone_number", normalizedPhone)
        .single();
      if (raceError || !raced) {
        throw new Error(
          `Failed to resolve concurrent whatsapp_chats upsert: ${raceError?.message ?? "Not found."}`
        );
      }
      return raced as WhatsAppChatRow;
    }
    throw new Error(`Failed to insert whatsapp_chats: ${insertError.message}`);
  }

  return inserted as WhatsAppChatRow;
}

export interface LogWhatsAppMessageInput {
  chatId: string;
  phoneNumber: string;
  sender: WhatsAppSender;
  messageText: string;
  waMessageId?: string | null;
  clientOverride?: SupabaseClient;
}

export async function logWhatsAppMessage(
  input: LogWhatsAppMessageInput
): Promise<{ duplicate: boolean; message: WhatsAppMessageRow }> {
  const client = input.clientOverride ?? getWhatsAppSupabaseClient();

  if (input.waMessageId) {
    const { data: existing, error: lookupError } = await client
      .from("whatsapp_messages")
      .select("*")
      .eq("wa_message_id", input.waMessageId)
      .maybeSingle();

    if (lookupError) {
      throw new Error(
        `Failed to check whatsapp_messages idempotency: ${lookupError.message}`
      );
    }
    if (existing) {
      return { duplicate: true, message: existing as WhatsAppMessageRow };
    }
  }

  const { data: inserted, error: insertError } = await client
    .from("whatsapp_messages")
    .insert({
      chat_id: input.chatId,
      phone_number: input.phoneNumber.trim(),
      sender: input.sender,
      message_text: input.messageText,
      wa_message_id: input.waMessageId ?? null,
    })
    .select("*")
    .single();

  if (insertError || !inserted) {
    if (insertError?.code === "23505" && input.waMessageId) {
      const { data: dupRow, error: dupErr } = await client
        .from("whatsapp_messages")
        .select("*")
        .eq("wa_message_id", input.waMessageId)
        .single();
      if (!dupErr && dupRow) {
        return { duplicate: true, message: dupRow as WhatsAppMessageRow };
      }
    }
    throw new Error(
      `Failed to insert whatsapp_messages: ${insertError?.message ?? "No row returned."}`
    );
  }

  return { duplicate: false, message: inserted as WhatsAppMessageRow };
}

export async function getRecentWhatsAppMessages(params: {
  chatId: string;
  limit?: number;
  clientOverride?: SupabaseClient;
}): Promise<WhatsAppMessageRow[]> {
  const client = params.clientOverride ?? getWhatsAppSupabaseClient();
  const limit = params.limit ?? 8;

  const { data, error } = await client
    .from("whatsapp_messages")
    .select("*")
    .eq("chat_id", params.chatId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Failed to fetch whatsapp_messages: ${error.message}`);
  }

  return ((data ?? []) as WhatsAppMessageRow[]).reverse();
}

export interface SendWhatsAppTextParams {
  to: string;
  text: string;
  sender?: Exclude<WhatsAppSender, "user">;
  chatId?: string;
  contactName?: string | null;
  previewUrl?: boolean;
  clientOverride?: SupabaseClient;
  fetchImpl?: typeof fetch;
}

export interface SendWhatsAppTextResult {
  ok: true;
  waMessageId: string | null;
  chatId: string;
  loggedMessage: WhatsAppMessageRow;
}

interface MetaSendResponse {
  messaging_product?: string;
  contacts?: Array<{ input?: string; wa_id?: string }>;
  messages?: Array<{ id?: string }>;
  error?: {
    message?: string;
    type?: string;
    code?: number;
    fbtrace_id?: string;
  };
}

/**
 * Sends a WhatsApp text message via Meta Cloud API v21.0 and automatically logs
 * the outbound message to `public.whatsapp_messages` (updating `whatsapp_chats`).
 */
export async function sendWhatsAppTextMessage(
  params: SendWhatsAppTextParams
): Promise<SendWhatsAppTextResult> {
  assertServerSide();

  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() ?? "";
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim() ?? "";

  const missing: string[] = [];
  if (!phoneNumberId) missing.push("WHATSAPP_PHONE_NUMBER_ID");
  if (!accessToken) missing.push("WHATSAPP_ACCESS_TOKEN");
  if (missing.length > 0) {
    throw new Error(
      `WhatsApp Cloud API credentials missing: ${missing.join(", ")}.`
    );
  }

  const recipient = params.to.trim();
  const bodyText = params.text.trim();
  if (!recipient) {
    throw new Error("Recipient phone number (`to`) is required.");
  }
  if (!bodyText) {
    throw new Error("Message body (`text`) cannot be empty.");
  }

  const senderRole: Exclude<WhatsAppSender, "user"> = params.sender ?? "agent";
  const fetcher = params.fetchImpl ?? fetch;

  const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  const response = await fetcher(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipient,
      type: "text",
      text: {
        preview_url: Boolean(params.previewUrl),
        body: bodyText,
      },
    }),
  });

  let parsed: MetaSendResponse | null = null;
  try {
    parsed = (await response.json()) as MetaSendResponse;
  } catch {
    parsed = null;
  }

  if (!response.ok) {
    const apiMsg =
      parsed?.error?.message ??
      `Meta Graph API responded with HTTP ${response.status}.`;
    throw new Error(`WhatsApp send failed: ${apiMsg}`);
  }

  const waMessageId = parsed?.messages?.[0]?.id ?? null;
  const client = params.clientOverride ?? getWhatsAppSupabaseClient();
  const nowIso = new Date().toISOString();

  let resolvedChatId = params.chatId;
  if (!resolvedChatId) {
    const chat = await upsertWhatsAppChat({
      phoneNumber: recipient,
      contactName: params.contactName ?? null,
      lastMessageAt: nowIso,
      clientOverride: client,
    });
    resolvedChatId = chat.id;
  } else {
    const { error: touchError } = await client
      .from("whatsapp_chats")
      .update({ last_message_at: nowIso })
      .eq("id", resolvedChatId);
    if (touchError) {
      throw new Error(
        `Failed to update whatsapp_chats timestamp: ${touchError.message}`
      );
    }
  }

  const { message } = await logWhatsAppMessage({
    chatId: resolvedChatId,
    phoneNumber: recipient,
    sender: senderRole,
    messageText: bodyText,
    waMessageId,
    clientOverride: client,
  });

  return {
    ok: true,
    waMessageId,
    chatId: resolvedChatId,
    loggedMessage: message,
  };
}

export interface SendWhatsAppTemplateParams {
  to: string;
  templateName?: string;
  languageCode?: string;
  bodyVariables?: string[];
  logText?: string;
  sender?: Exclude<WhatsAppSender, "user">;
  chatId?: string;
  contactName?: string | null;
  clientOverride?: SupabaseClient;
  fetchImpl?: typeof fetch;
}

/**
 * Sends an approved WhatsApp Cloud API template message (required to initiate
 * outbound conversations outside the 24-hour customer service window) and logs
 * the outbound message to `public.whatsapp_chats` + `public.whatsapp_messages`.
 */
export async function sendWhatsAppTemplateMessage(
  params: SendWhatsAppTemplateParams
): Promise<SendWhatsAppTextResult> {
  assertServerSide();

  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() ?? "";
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim() ?? "";

  const missing: string[] = [];
  if (!phoneNumberId) missing.push("WHATSAPP_PHONE_NUMBER_ID");
  if (!accessToken) missing.push("WHATSAPP_ACCESS_TOKEN");
  if (missing.length > 0) {
    throw new Error(
      `WhatsApp Cloud API credentials missing: ${missing.join(", ")}.`
    );
  }

  const recipient = params.to.trim();
  if (!recipient) {
    throw new Error("Recipient phone number (`to`) is required.");
  }

  const templateName =
    params.templateName?.trim() ||
    process.env.WHATSAPP_OUTREACH_TEMPLATE_NAME?.trim() ||
    "hello_world";
  const languageCode =
    params.languageCode?.trim() ||
    process.env.WHATSAPP_OUTREACH_TEMPLATE_LANG?.trim() ||
    "en_US";

  const variables = (params.bodyVariables ?? [])
    .map((v) => v.trim())
    .filter(Boolean);

  // Meta's default `hello_world` sample template takes 0 body variables
  const useComponents =
    templateName !== "hello_world" && templateName !== "losewood_outreach_admin" && variables.length > 0;

  const senderRole: Exclude<WhatsAppSender, "user"> = params.sender ?? "agent";
  const fetcher = params.fetchImpl ?? fetch;
  const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  const response = await fetcher(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipient,
      type: "template",
      template: {
        name: templateName,
        language: { code: languageCode },
        ...(useComponents
          ? {
              components: [
                {
                  type: "body",
                  parameters: variables.map((value) => ({
                    type: "text",
                    text: value,
                  })),
                },
              ],
            }
          : {}),
      },
    }),
  });

  let parsed: MetaSendResponse | null = null;
  try {
    parsed = (await response.json()) as MetaSendResponse;
  } catch {
    parsed = null;
  }

  if (!response.ok) {
    const apiMsg =
      parsed?.error?.message ??
      `Meta Graph API responded with HTTP ${response.status}.`;
    throw new Error(`WhatsApp template send failed: ${apiMsg}`);
  }

  const waMessageId = parsed?.messages?.[0]?.id ?? null;
  const client = params.clientOverride ?? getWhatsAppSupabaseClient();
  const nowIso = new Date().toISOString();

  let resolvedChatId = params.chatId;
  if (!resolvedChatId) {
    const chat = await upsertWhatsAppChat({
      phoneNumber: recipient,
      contactName: params.contactName ?? null,
      lastMessageAt: nowIso,
      clientOverride: client,
    });
    resolvedChatId = chat.id;
  } else {
    const { error: touchError } = await client
      .from("whatsapp_chats")
      .update({ last_message_at: nowIso })
      .eq("id", resolvedChatId);
    if (touchError) {
      throw new Error(
        `Failed to update whatsapp_chats timestamp: ${touchError.message}`
      );
    }
  }

  const messageBody =
    params.logText?.trim() ||
    `[WhatsApp Template: ${templateName}]${
      variables.length > 0 ? ` (${variables.join(" | ")})` : ""
    }`;

  const { message } = await logWhatsAppMessage({
    chatId: resolvedChatId,
    phoneNumber: recipient,
    sender: senderRole,
    messageText: messageBody,
    waMessageId,
    clientOverride: client,
  });

  return {
    ok: true,
    waMessageId,
    chatId: resolvedChatId,
    loggedMessage: message,
  };
}
