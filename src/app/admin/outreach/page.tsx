"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Lock, RefreshCw, Send } from "lucide-react";
import type { OutreachLead } from "@/app/api/outreach/daily/route";

const SENT_STORAGE_KEY = "losewood_outreach_sent_v1";

export default function AdminOutreachPage() {
  const [adminKey, setAdminKey] = useState("");
  const [city, setCity] = useState("Siliguri, West Bengal");
  const [category, setCategory] = useState("cafe");
  const [demoUrl, setDemoUrl] = useState("https://losewood.store/portfolio");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leads, setLeads] = useState<OutreachLead[]>([]);
  const [sentIds, setSentIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SENT_STORAGE_KEY);
      if (saved) setSentIds(JSON.parse(saved));
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const markSent = (id: string) => {
    setSentIds((prev) => {
      const next = { ...prev, [id]: true };
      try {
        window.localStorage.setItem(SENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const fetchLeads = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/outreach/daily", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ city, category, limit: 20, demoUrl }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message ?? "Failed to fetch leads.");
        return;
      }
      setLeads(data.leads ?? []);
    } catch {
      setError("Network error while fetching daily leads.");
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6">
      <div className="border-b border-[var(--border-hairline)] pb-6">
        <p className="font-mono text-[12px] text-[var(--accent)]">
          Internal Admin · Zero-API WhatsApp Outreach
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[34px]">
          Daily 20-Lead WhatsApp Outreach
        </h1>
        <p className="mt-2 max-w-[44rem] text-[15px] text-[var(--text-muted)]">
          Finds local businesses via Google Places, prioritizes those without a
          website, drafts personalized ₹999 Launch Offer pitches with Gemini,
          and gives you one-click WhatsApp send links.
        </p>
      </div>

      <form
        onSubmit={fetchLeads}
        className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div>
          <label
            htmlFor="admin-key"
            className="mb-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-muted)]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>LOSEWOOD_ADMIN_KEY</span>
          </label>
          <input
            id="admin-key"
            type="password"
            required
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Enter admin key"
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 text-[13px] text-[var(--text-primary)]"
          />
        </div>

        <div>
          <label
            htmlFor="city-input"
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            Target City
          </label>
          <input
            id="city-input"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 text-[13px] text-[var(--text-primary)]"
          />
        </div>

        <div>
          <label
            htmlFor="category-select"
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            Category
          </label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 text-[13px] text-[var(--text-primary)]"
          >
            <option value="cafe">Cafes &amp; Bakeries</option>
            <option value="restaurant">Restaurants</option>
            <option value="gym">Gyms &amp; Fitness</option>
            <option value="salon">Salons &amp; Spas</option>
            <option value="clinic">Clinics</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="demo-url"
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            Demo Link to Pitch
          </label>
          <input
            id="demo-url"
            type="url"
            value={demoUrl}
            onChange={(e) => setDemoUrl(e.target.value)}
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 text-[13px] text-[var(--text-primary)]"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-[13px] font-semibold text-[var(--accent-ink)] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>{loading ? "Finding 20..." : "Find 20 Leads"}</span>
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13px] text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {leads.length > 0 && (
        <div className="mt-8 space-y-4">
          <p className="font-mono text-[12px] text-[var(--text-muted)]">
            Found {leads.length} businesses ·{" "}
            {leads.filter((l) => !l.hasWebsite).length} without a website
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {leads.map((lead) => {
              const isSent = Boolean(sentIds[lead.id]);
              return (
                <article
                  key={lead.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    isSent
                      ? "border-[var(--border-hairline)] bg-[var(--bg-card)] opacity-65"
                      : "border-[var(--border-strong)] bg-[var(--bg-card)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-[17px] font-semibold text-[var(--text-primary)]">
                        {lead.name}
                      </h2>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                          lead.hasWebsite
                            ? "bg-stone-200 text-stone-700"
                            : "bg-[var(--accent)] text-[var(--accent-ink)]"
                        }`}
                      >
                        {lead.hasWebsite ? "Has Website" : "No Website"}
                      </span>
                    </div>

                    <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                      {lead.address}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-[12px] text-[var(--text-muted)]">
                      <span>Phone: {lead.phoneRaw ?? "Not listed"}</span>
                      {lead.rating !== null && (
                        <span>
                          Rating: {lead.rating} ({lead.reviewCount ?? 0})
                        </span>
                      )}
                    </div>

                    <p className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-3 text-[13px] leading-[1.5] text-[var(--text-primary)]">
                      {lead.pitchMessage}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {lead.waLink ? (
                      <a
                        href={lead.waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => markSent(lead.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 text-[13px] font-semibold text-[var(--accent-ink)]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{isSent ? "Sent (Open Again)" : "Send on WhatsApp"}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-[12px] text-[var(--text-muted)]">
                        No WhatsApp number listed
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => copyMessage(lead.id, lead.pitchMessage)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 text-[12px] font-medium text-[var(--text-primary)]"
                    >
                      {copiedId === lead.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Pitch</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
