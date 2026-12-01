"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PORTFOLIO_ENTRIES } from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";
import { FAQ_CATEGORIES } from "@/lib/faq";

const FEATURED_SLUGS = [
  "kesar-hearth-bistro",
  "malabar-spice-pantry",
  "timberline-craft-goods",
  "ironwood-strength-club",
  "noor-studio-apothecary",
  "losewood-agency-platform",
] as const;

const PREVIEW_FAQ_IDS = [
  "website-cost",
  "delivery-timeline",
  "buy-domain-separately",
  "whatsapp-contact",
  "design-revisions",
] as const;

export function HomePortfolioShowcase() {
  const featured = PORTFOLIO_ENTRIES.filter((entry) =>
    (FEATURED_SLUGS as readonly string[]).includes(entry.slug)
  );
  const [activeSlug, setActiveSlug] = useState<string>(featured[0].slug);
  const activeEntry =
    featured.find((entry) => entry.slug === activeSlug) ?? featured[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Featured industry website concepts"
        className="flex flex-wrap gap-2"
      >
        {featured.map((entry) => {
          const isSelected = entry.slug === activeEntry.slug;
          return (
            <button
              key={entry.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSlug(entry.slug)}
              className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-3.5 text-[13px] font-medium transition-[background-color,color,border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isSelected
                  ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{entry.category}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] font-medium ${
                  activeEntry.kind === "Live Agency Build"
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "bg-[var(--bg-raised)] text-[var(--text-secondary)]"
                }`}
              >
                {activeEntry.kind}
              </span>
              <span className="font-mono text-[12px] text-[var(--text-muted)]">
                {activeEntry.category}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[30px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {activeEntry.title}
            </h3>
            <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
              {activeEntry.summary}
            </p>

            <div className="mt-4 space-y-2 border-t border-[var(--border-hairline)] pt-4">
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Key capabilities demonstrated
              </p>
              <ul className="space-y-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                {activeEntry.featuresDelivered.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/portfolio/${activeEntry.slug}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[13px] font-medium text-[var(--bg-page)] hover:bg-[#312b24]"
              >
                Inspect Case Study
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href={`/quote?package=${activeEntry.recommendedPackageId}`}
                className="inline-flex h-10 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
              >
                Scope Similar Build
              </Link>
            </div>
          </div>

          <div className="xl:col-span-7">
            <ProjectMockupPreview entry={activeEntry} mode="combined" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeFaqPreview() {
  const allItems = FAQ_CATEGORIES.flatMap((c) => c.items);
  const previewItems = PREVIEW_FAQ_IDS.map((id) =>
    allItems.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [openId, setOpenId] = useState<string | null>(
    previewItems[0]?.id ?? null
  );

  return (
    <div className="divide-y divide-[var(--border-hairline)] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
      {previewItems.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`home-faq-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]/40 sm:px-6"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={`home-faq-${item.id}`}
                className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)]/60 px-5 py-4 text-[14px] leading-6 text-[var(--text-secondary)] sm:px-6"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
