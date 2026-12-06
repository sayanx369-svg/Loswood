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
  city?: string;
  category?: string;
}

const INDIA_CITIES = [
  "Kolkata, West Bengal",
  "Bengaluru, Karnataka",
  "Mumbai, Maharashtra",
  "South Delhi, Delhi",
  "Pune, Maharashtra",
  "Hyderabad, Telangana",
  "Ahmedabad, Gujarat",
  "Jaipur, Rajasthan",
  "Chandigarh",
  "Kochi, Kerala",
  "Guwahati, Assam",
  "Siliguri, West Bengal",
  "Lucknow, Uttar Pradesh",
  "Indore, Madhya Pradesh",
  "Surat, Gujarat",
  "Bhubaneswar, Odisha",
  "Patna, Bihar",
  "Ranchi, Jharkhand",
  "Dehradun, Uttarakhand",
  "Panaji, Goa",
  "Coimbatore, Tamil Nadu",
  "Nagpur, Maharashtra",
  "Bhopal, Madhya Pradesh",
  "Mysuru, Karnataka",
];

const TARGET_CATEGORIES = [
  "specialty cafe",
  "aesthetic dental clinic",
  "luxury unisex salon",
  "boutique gym",
  "cloud kitchen restaurant",
  "interior design studio",
  "real estate agency",
  "coaching institute",
  "boutique hotel",
  "veterinary pet clinic",
  "designer jewelry store",
  "artisan bakery",
];

function getDailyRotation(): { city: string; category: string } {
  const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const city = INDIA_CITIES[dayNumber % INDIA_CITIES.length];
  const category =
    TARGET_CATEGORIES[
      (dayNumber + Math.floor(dayNumber / INDIA_CITIES.length)) %
        TARGET_CATEGORIES.length
    ];
  return { city, category };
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
  city: string,
  hasWebsite: boolean,
  demoUrl: string
): string {
  const shortCity = city.split(",")[0].trim();
  if (!hasWebsite) {
    return `Hi ${name} team! I'm Sayan from Losewood Digital Agency. I noticed ${name} in ${shortCity} doesn't have a standalone website yet, so we prepared a quick ${category} demo concept: ${demoUrl}. We're running a ₹999 Launch Offer (normally ₹5,600) for a mobile-first site with WhatsApp ordering & Google Maps. Want to see how it looks for ${name}?`;
  }
  return `Hi ${name} team! I'm Sayan from Losewood Digital Agency. Checked your current online presence in ${shortCity} — we help ${category} brands upgrade to faster, mobile-first websites with direct WhatsApp bookings & better Google visibility (starting at our ₹999 Launch Offer). Happy to share a quick demo: ${demoUrl}`;
}

async function generateGeminiPitches(
  leads: {
    id: string;
    name: string;
    category: string;
    city: string;
    hasWebsite: boolean;
  }[],
  demoUrl: string,
  geminiKey: string
): Promise<Record<string, string>> {
  if (!geminiKey || leads.length === 0) return {};

  const prompt = `You are a concise, polite sales copywriter for Losewood Digital Agency in India.
Write a short, natural 2-3 sentence WhatsApp outreach message for each business below.
Rules:
- Mention the business name and city naturally.
- If hasWebsite is false: mention they don't have a standalone website yet and share this demo link: ${demoUrl}
- If hasWebsite is true: mention helping them upgrade speed, mobile bookings, and Google search visibility, and share this demo link: ${demoUrl}
- Mention our ₹999 Launch Offer (normally ₹5,600).
- No hype words, no emoji spam, no exclamation mark overload.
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

async function saveLeadsToSupabase(
  leads: OutreachLead[],
  city: string,
  category: string
): Promise<{ saved: number; skipped: number; error?: string }> {
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "").replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SECRET_KEY?.trim() ?? "";

  if (!supabaseUrl || !serviceKey || leads.length === 0) {
    return { saved: 0, skipped: leads.length, error: "Supabase credentials missing" };
  }

  const rows = leads.map((lead) => {
    const safeRef = `places_${lead.id.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80)}`;
    return {
      reference_id: safeRef,
      source: "contact_form",
      status: "new",
      name: lead.name,
      email: `${safeRef.toLowerCase()}@outreach.losewood.store`,
      phone: lead.waNumber ?? lead.phoneRaw,
      company: lead.name,
      website_url: lead.websiteUri,
      topic: "daily_outreach",
      services: ["website", category],
      budget_label: "₹999 Launch Offer",
      summary: `${city} | ${category} | ${lead.hasWebsite ? "Has Website" : "No Website"}`,
      raw_payload: {
        ...lead,
        city,
        category,
        savedAt: new Date().toISOString(),
      },
    };
  });

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/leads?on_conflict=reference_id`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          Prefer: "resolution=ignore-duplicates,return=representation",
        },
        body: JSON.stringify(rows),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      return { saved: 0, skipped: leads.length, error: errText.slice(0, 200) };
    }

    const inserted = (await res.json()) as unknown[];
    const saved = Array.isArray(inserted) ? inserted.length : 0;
    return { saved, skipped: Math.max(0, leads.length - saved) };
  } catch (err) {
    return {
      saved: 0,
      skipped: leads.length,
      error: err instanceof Error ? err.message : "Supabase insert failed",
    };
  }
}

export async function POST(request: Request) {
  const configuredAdminKey = process.env.LOSEWOOD_ADMIN_KEY?.trim() ?? "";
  if (!configuredAdminKey) {
    return NextResponse.json(
      {
        ok: false,
        message: "LOSEWOOD_ADMIN_KEY is not configured in environment variables.",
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
        message: "GOOGLE_PLACES_API_KEY is missing in environment variables.",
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

  const rotated = getDailyRotation();
  const city = (body.city?.trim() || rotated.city).trim();
  const category = (body.category?.trim() || rotated.category).trim();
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
      city,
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
        pitches[id] ??
        buildFallbackPitch(name, category, city, hasWebsite, demoUrl);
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
        city,
        category,
      };
    });

    const dbResult = await saveLeadsToSupabase(leads, city, category);

    return NextResponse.json({
      ok: true,
      city,
      category,
      count: leads.length,
      db: dbResult,
      leads,
    });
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
  const adminKey = process.env.LOSEWOOD_ADMIN_KEY?.trim() ?? "";
  const authHeader = request.headers.get("authorization")?.trim() ?? "";
  const providedAdminKey = request.headers.get("x-admin-key")?.trim() ?? "";

  // Admin dashboard fetch: return saved Pan-India leads from Supabase
  if (adminKey && providedAdminKey === adminKey) {
    const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "").replace(/\/+$/, "");
    const serviceKey = process.env.SUPABASE_SECRET_KEY?.trim() ?? "";
    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { ok: false, message: "Supabase credentials not configured." },
        { status: 503 }
      );
    }

    const res = await fetch(
      `${supabaseUrl}/rest/v1/leads?topic=eq.daily_outreach&order=created_at.desc&limit=100`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, message: "Failed to load saved leads from Supabase." },
        { status: 502 }
      );
    }

    const rows = (await res.json()) as { raw_payload?: OutreachLead }[];
    const leads = rows
      .map((r) => r.raw_payload)
      .filter((item): item is OutreachLead => Boolean(item && item.id));

    return NextResponse.json({ ok: true, count: leads.length, leads });
  }

  // Vercel Cron execution
  if (!cronSecret) {
    return NextResponse.json(
      { ok: false, message: "CRON_SECRET is not configured in environment variables." },
      { status: 503 }
    );
  }

  if (authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized cron request." },
      { status: 401 }
    );
  }

  const origin = new URL(request.url).origin;
  const target = getDailyRotation();

  const res = await fetch(`${origin}/api/outreach/daily`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: JSON.stringify({
      city: target.city,
      category: target.category,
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
          city: target.city,
          category: target.category,
          count: data.count ?? 0,
          db: data.db ?? null,
          leads: data.leads ?? [],
        }),
      });
    } catch {
      // Ignore webhook delivery error
    }
  }

  return NextResponse.json(
    {
      ok: Boolean(data?.ok),
      source: "vercel-cron",
      city: target.city,
      category: target.category,
      count: data?.count ?? 0,
      db: data?.db ?? null,
      message:
        data?.message ??
        `Daily Pan-India outreach completed for ${target.category} in ${target.city}.`,
    },
    { status: res.status }
  );
}
