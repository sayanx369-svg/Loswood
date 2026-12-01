"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ENTRIES,
  type PortfolioCategory,
} from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";

type FilterValue = "All" | PortfolioCategory;

export function PortfolioExplorer() {
  const [filter, setFilter] = useState<FilterValue>("All");

  const visibleEntries =
    filter === "All"
      ? PORTFOLIO_ENTRIES
      : PORTFOLIO_ENTRIES.filter((entry) => entry.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-3 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 text-[14px] leading-6 text-[var(--text-secondary)]">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p>
          <span className="font-medium text-[var(--text-primary)]">
            Transparent portfolio standard:
          </span>{" "}
          Entry 01 (<span className="font-mono text-[13px]">losewood.store</span>)
          is our live agency build. Entries 02–08 are clearly labeled{" "}
          <span className="font-medium text-[var(--text-primary)]">
            Concept Demonstrations
          </span>{" "}
          and{" "}
          <span className="font-medium text-[var(--text-primary)]">
            Internal Reference Systems
          </span>{" "}
          showing real responsive UI and workflow patterns across seven
          industries—never fabricated client stories or invented metrics.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter portfolio by category"
        className="flex flex-wrap gap-2"
      >
        {(["All", ...PORTFOLIO_CATEGORIES] as const).map((category) => {
          const isActive = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={isActive}
              className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-3.5 text-[13px] font-medium transition-[background-color,color,border-color] duration-150 ease-[var(--ease-studio)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isActive
                  ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {category === "All" ? "All categories" : category}
            </button>
          );
        })}
      </div>

      <div className="space-y-8">
        {visibleEntries.map((entry) => (
          <article
            key={entry.slug}
            id={entry.slug}
            className="scroll-mt-24 rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--text-muted)]">
                  {entry.index}
                </span>
                <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                  {entry.category}
                </span>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  · {entry.year}
                </span>
              </div>
              <span
                className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] font-medium ${
                  entry.kind === "Live Agency Build"
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "bg-[var(--bg-raised)] text-[var(--text-secondary)]"
                }`}
              >
                {entry.kind}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-start gap-8 xl:grid-cols-12">
              <div className="xl:col-span-5">
                <p className="font-mono text-[12px] text-[var(--text-muted)]">
                  {entry.domainOrLabel}
                </p>
                <h2 className="mt-2 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
                  {entry.title}
                </h2>
                <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
                  {entry.summary}
                </p>

                <div className="mt-4 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Project objective
                  </p>
                  <p className="mt-1 text-[13px] leading-6 text-[var(--text-primary)]">
                    {entry.objective}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Features delivered
                  </p>
                  <ul className="mt-2 space-y-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                    {entry.featuresDelivered.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {entry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/portfolio/${entry.slug}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[13px] font-medium text-[var(--bg-page)] transition-[background-color,transform] duration-150 hover:bg-[#312b24] active:scale-[0.98]"
                  >
                    Open project case study
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/quote?package=${entry.recommendedPackageId}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
                  >
                    Request similar build
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="xl:col-span-7">
                <ProjectMockupPreview entry={entry} mode="combined" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
