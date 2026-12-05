import { NextResponse } from "next/server";

interface PlaceResult {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
}

export interface OutreachLead {
  id: string;
  name: string;
  address: string;
  phoneRaw: string | null;
  waNumber: string | null;
  websiteUri: string | null;
  hasWebsite: boolean;
  rating: number | null;
  reviewCount: number | null;
  pitchMessage: string;
  waLink: string | null;
}

function normalizeWaNumber(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return null;
}

function buildFallbackPitch(
  name: string,
  category: string,
  hasWebsite: boolean,
  demoUrl: string
): string {
  if (!hasWebsite) {
    return `Hi ${name} team! I'm Sayan from Losewood Digital Agency. I noticed you don't have a standalone website yet, so we prepared a quick ${category} demo concept for you: ${demoUrl}. We're running a ₹999 Launch Offer (normally ₹5,600) for a mobile-first site with WhatsApp ordering & Google Maps. Want to see how it looks for ${name}?`;
  }
  return `Hi ${name} team! I'm Sayan from Losewood Digital Agency. Checked your current online presence — we help ${category} brands upgrade to faster, mobile-first websites with direct WhatsApp bookings & better Google visibility (starting at our ₹999 Launch Offer). Happy to share a quick demo: ${demoUrl}`;
}

async function generateGeminiPitches(
  leads: { id: string; name: string; category: string; hasWebsite: boolean }[],
  demoUrl: string,
  geminiKey: string
): Promise<Record<string, string>> {
  if (!geminiKey || leads.length === 0) return {};

  const prompt = `You are a concise, polite sales copywriter for Losewood Digital Agency in India.
Write a short, natural 2-3 sentence WhatsApp outreach message for each business below.
Rules:
- Mention the business name naturally.
- If hasWebsite is false: mention they don't have a standalone website yet and share this demo link: ${demoUrl}
- If hasWebsite is true: mention helping them upgrade speed, mobile bookings, and Google search visibility, and share this demo link: ${demoUrl}
- Mention our ₹999 Launch Offer (normally ₹5,600).
- No hype words, no emojis spam, no exclamation marks overload.
Return ONLY valid JSON mapping each id to its message string.

Businesses:
${JSON.stringify(leads)}`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
        geminiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.5,
          },
        }),
      }
    );

    if (!res.ok) return {};
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return {};
    const parsed = JSON.parse(rawText) as Record<string, string>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function POST(request: Request) {
  const configuredAdminKey = process.env.LOSEWOOD_ADMIN_KEY?.trim() ?? "";
  if (!configuredAdminKey) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "LOSEWOOD_ADMIN_KEY is not configured in .env.local. Add a secret password there first.",
      },
      { status: 503 }
    );
  }

  const providedKey = request.headers.get("x-admin-key")?.trim() ?? "";
  if (providedKey !== configuredAdminKey) {
    return NextResponse.json(
      { ok: false, message: "Invalid admin key." },
      { status: 401 }
    );
  }

  const placesKey = process.env.GOOGLE_PLACES_API_KEY?.trim() ?? "";
  if (!placesKey) {
    return NextResponse.json(
      {
        ok: false,
        message: "GOOGLE_PLACES_API_KEY is missing in .env.local.",
      },
      { status: 503 }
    );
  }

  let body: { city?: string; category?: string; limit?: number; demoUrl?: string } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const city = (body.city ?? "Siliguri, West Bengal").trim();
  const category = (body.category ?? "cafe").trim();
  const limit = Math.min(20, Math.max(1, Number(body.limit ?? 20)));
  const demoUrl = (body.demoUrl ?? "https://losewood.store/portfolio").trim();

  try {
    const placesRes = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": placesKey,
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.internationalPhoneNumber,places.websiteUri,places.rating,places.userRatingCount",
        },
        body: JSON.stringify({
          textQuery: `${category} in ${city}`,
          maxResultCount: limit,
        }),
      }
    );

    if (!placesRes.ok) {
      const errText = await placesRes.text();
      return NextResponse.json(
        {
          ok: false,
          message: `Google Places API error (${placesRes.status}): ${errText.slice(0, 200)}`,
        },
        { status: 502 }
      );
    }

    const placesJson = (await placesRes.json()) as { places?: PlaceResult[] };
    const rawPlaces = placesJson.places ?? [];

    // Sort no-website businesses first
    const sorted = [...rawPlaces].sort((a, b) => {
      const aHas = Boolean(a.websiteUri);
      const bHas = Boolean(b.websiteUri);
      return Number(aHas) - Number(bHas);
    });

    const geminiKey = process.env.GEMINI_API_KEY?.trim() ?? "";
    const geminiInput = sorted.map((p, idx) => ({
      id: p.id ?? `lead-${idx}`,
      name: p.displayName?.text ?? "Business",
      category,
      hasWebsite: Boolean(p.websiteUri),
    }));

    const pitches = await generateGeminiPitches(geminiInput, demoUrl, geminiKey);

    const leads: OutreachLead[] = sorted.map((p, idx) => {
      const id = p.id ?? `lead-${idx}`;
      const name = p.displayName?.text ?? "Unnamed Business";
      const hasWebsite = Boolean(p.websiteUri);
      const phoneRaw =
        p.internationalPhoneNumber ?? p.nationalPhoneNumber ?? null;
      const waNumber = normalizeWaNumber(phoneRaw ?? undefined);
      const pitchMessage =
        pitches[id] ?? buildFallbackPitch(name, category, hasWebsite, demoUrl);
      const waLink = waNumber
        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(pitchMessage)}`
        : null;

      return {
        id,
        name,
        address: p.formattedAddress ?? city,
        phoneRaw,
        waNumber,
        websiteUri: p.websiteUri ?? null,
        hasWebsite,
        rating: typeof p.rating === "number" ? p.rating : null,
        reviewCount:
          typeof p.userRatingCount === "number" ? p.userRatingCount : null,
        pitchMessage,
        waLink,
      };
    });

    return NextResponse.json({ ok: true, count: leads.length, leads });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        message: err instanceof Error ? err.message : "Failed to fetch leads.",
      },
      { status: 500 }
    );
  }
}


export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim() ?? "";
  if (!cronSecret) {
    return NextResponse.json(
      { ok: false, message: "CRON_SECRET is not configured in environment variables." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization")?.trim() ?? "";
  if (authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ ok: false, message: "Unauthorized cron request." }, { status: 401 });
  }

  const adminKey = process.env.LOSEWOOD_ADMIN_KEY?.trim() ?? "";
  const origin = new URL(request.url).origin;

  const res = await fetch(`${origin}/api/outreach/daily`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: JSON.stringify({
      city: "Siliguri, West Bengal",
      category: "cafe",
      limit: 20,
      demoUrl: "https://losewood.store/portfolio",
    }),
  });

  const data = await res.json();

  const webhookUrl = process.env.LOSEWOOD_WEBHOOK_URL?.trim() ?? "";
  if (webhookUrl && data?.ok) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "daily_outreach_cron",
          ranAt: new Date().toISOString(),
          count: data.count ?? 0,
          leads: data.leads ?? [],
        }),
      });
    } catch {
      // Ignore webhook delivery error so cron still reports status
    }
  }

  return NextResponse.json({
    ok: Boolean(data?.ok),
    source: "vercel-cron",
    count: data?.count ?? 0,
    message: data?.message ?? "Daily outreach cron completed.",
  }, { status: res.status });
}
