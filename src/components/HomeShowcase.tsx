"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Info } from "lucide-react";
import { FAQ_CATEGORIES } from "@/lib/faq";
import { PORTFOLIO_ENTRIES, type PortfolioEntry } from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";

const FEATURED_SLUGS = [
  "the-ember-and-oak",
  "maison-aurelia",
  "bun-theory",
  "timberline-craft-goods",
  "ironwood-strength-club",
  "noor-studio-apothecary",
  "losewood-agency-platform",
] as const;

export function HomePortfolioShowcase() {
  const featured = FEATURED_SLUGS.map((slug) =>
    PORTFOLIO_ENTRIES.find((entry) => entry.slug === slug)
  ).filter((entry): entry is PortfolioEntry => Boolean(entry));

  const [activeSlug, setActiveSlug] = useState<string>(
    featured[0]?.slug ?? "the-ember-and-oak"
  );

  const activeEntry =
    featured.find((item) => item.slug === activeSlug) ?? featured[0];

  if (!activeEntry) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Selector rail */}
      <div className="space-y-2.5 lg:col-span-5">
        {featured.map((entry) => {
          const isActive = entry.slug === activeEntry.slug;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActiveSlug(entry.slug)}
              aria-pressed={isActive}
              className={`w-full rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? "border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_8px_24px_-16px_rgba(31,27,22,0.3)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-card)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card)]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {entry.displayCategory}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    entry.status === "Live Production"
                      ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                      : entry.featured
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "bg-[var(--bg-raised)] text-[var(--text-secondary)]"
                  }`}
                >
                  {entry.featured ? "Featured Concept" : entry.status}
                </span>
              </div>
              <p className="mt-1.5 font-serif text-[22px] leading-snug text-[var(--text-primary)]">
                {entry.title}
              </p>
              <p className="mt-1 text-[13.5px] leading-5 text-[var(--text-secondary)]">
                {entry.positioning}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive live preview canvas */}
      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-raised)]/70 p-5 sm:p-6">
          <ProjectMockupPreview entry={activeEntry} mode="combined" />

          <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-end">
            <div className="max-w-lg">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {activeEntry.projectType} · {activeEntry.domainOrLabel}
              </p>
              <p className="mt-1.5 text-[14.5px] leading-6 text-[var(--text-secondary)]">
                {activeEntry.summary}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {activeEntry.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--text-primary)]"
                  >
                    <Check
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {feat}
                  </li>
                ))}
              </ul>
              {activeEntry.simulationDisclosure && (
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
                  <Info
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{activeEntry.simulationDisclosure}</span>
                </p>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link
                href={`/portfolio/${activeEntry.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-dark)] px-4 py-2 text-[13px] font-medium text-[#fdfbf7] transition-colors hover:bg-[#332c24]"
              >
                Inspect Case Study
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/quote?package=${activeEntry.recommendedPackageId}&ref=${activeEntry.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                Request a Similar Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const HOME_FAQ_PREVIEW_ITEMS = [
  FAQ_CATEGORIES[0]?.items[0],
  FAQ_CATEGORIES[0]?.items[3],
  FAQ_CATEGORIES[1]?.items[0],
  FAQ_CATEGORIES[2]?.items[0],
  FAQ_CATEGORIES[4]?.items[0],
  FAQ_CATEGORIES[5]?.items[0],
].filter((item): item is NonNullable<typeof item> => Boolean(item));

export function HomeFaqPreview() {
  const [openId, setOpenId] = useState<string | null>(
    HOME_FAQ_PREVIEW_ITEMS[0]?.id ?? null
  );

  return (
    <div className="divide-y divide-[var(--border-hairline)] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
      {HOME_FAQ_PREVIEW_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--bg-raised)]/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                  {String(item.number).padStart(2, "0")}
                </span>
                <span className="text-[16px] font-medium text-[var(--text-primary)]">
                  {item.question}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[var(--accent)]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pl-14 text-[14.5px] leading-6 text-[var(--text-secondary)]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
