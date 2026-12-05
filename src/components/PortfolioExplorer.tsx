"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, ExternalLink, Info } from "lucide-react";
import {
  FEATURED_PORTFOLIO_ENTRIES,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ENTRIES,
  type PortfolioCategory,
  type PortfolioEntry,
} from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";
import { SectionIndex } from "./SectionIndex";

function isExternalUrl(url: string) {
  return url.startsWith("http://") || url.startsWith("https://");
}

function DemoStatusAction({
  demoUrl,
  title,
  compact = false,
}: {
  demoUrl?: string;
  title: string;
  compact?: boolean;
}) {
  if (!demoUrl) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-raised)]/80 font-mono font-medium uppercase tracking-[0.06em] text-[var(--text-muted)] ${
          compact ? "px-3 py-1.5 text-[11px]" : "px-3.5 py-2 text-[12px]"
        }`}
        title="Independent Vercel deployment not active yet"
      >
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        Live Deployed
      </span>
    );
  }

  if (isExternalUrl(demoUrl)) {
    return (
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View live website for ${title}`}
        className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-raised)] ${
          compact ? "px-3 py-1.5 text-[12px]" : "px-3.5 py-2 text-[13px]"
        }`}
      >
        View Live Website
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link
      href={demoUrl}
      aria-label={`View live website for ${title}`}
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-raised)] ${
        compact ? "px-3 py-1.5 text-[12px]" : "px-3.5 py-2 text-[13px]"
      }`}
    >
      View Live Website
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </Link>
  );
}

function FeaturedProjectCard({ entry }: { entry: PortfolioEntry }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[0_14px_34px_-26px_rgba(31,27,22,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
      <Link
        href={`/portfolio/${entry.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-dark)]"
      >
        {entry.thumbnail ? (
          <Image
            src={entry.thumbnail}
            alt={`${entry.title} — ${entry.displayCategory} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <span className="font-mono text-[12px] text-[#e7dec9]">
              {entry.domainOrLabel}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f1b16]/45 via-transparent to-transparent"
        />
        <div className="absolute right-3 top-3">
          <span className="inline-flex whitespace-nowrap rounded-full border border-white/25 bg-[#1f1b16]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#fdfbf7] backdrop-blur-sm">
            {entry.projectType}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
              {entry.index}
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-secondary)]">
              {entry.displayCategory}
            </span>
          </div>
          <h3 className="font-serif text-[27px] leading-[1.12] tracking-[-0.015em] text-[var(--text-primary)]">
            <Link
              href={`/portfolio/${entry.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {entry.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-[13.5px] font-medium text-[var(--accent)]">
            {entry.positioning}
          </p>
          <p className="mt-3 text-[14.5px] leading-6 text-[var(--text-secondary)]">
            {entry.description}
          </p>
        </div>

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
            Implemented Features
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {entry.features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[13px] leading-5 text-[var(--text-primary)]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {entry.simulationDisclosure && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-raised)]/70 px-3 py-2 text-[12px] leading-4 text-[var(--text-secondary)]">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{entry.simulationDisclosure}</span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {entry.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <Link
            href={`/portfolio/${entry.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-dark)] px-4 py-2 text-[13px] font-medium text-[#fdfbf7] transition-colors hover:bg-[#332c24]"
          >
            Inspect Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={`/quote?package=${entry.recommendedPackageId}&ref=${entry.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2 text-[13px] font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#fdfbf7]"
          >
            Request a Similar Website
          </Link>
          <DemoStatusAction demoUrl={entry.demoUrl} title={entry.title} compact />
        </div>
      </div>
    </article>
  );
}

export function PortfolioExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");

  const categoryCounts = useMemo(() => {
    const counts = new Map<PortfolioCategory, number>();
    for (const entry of PORTFOLIO_ENTRIES) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredEntries = useMemo(() => {
    if (selectedCategory === "All") {
      return PORTFOLIO_ENTRIES;
    }
    return PORTFOLIO_ENTRIES.filter(
      (entry) => entry.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      {/* Portfolio Introduction + Featured Showcase */}
      <section id="featured-projects" aria-labelledby="featured-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionIndex index="01" label="Featured Flagship Work" active />
            <h2
              id="featured-heading"
              className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[40px]"
            >
              Standalone Hospitality & Food Concept Builds
            </h2>
            <p className="mt-3 text-[16px] leading-7 text-[var(--text-secondary)]">
              Each flagship showcase below is a complete custom website built by
              Losewood with original visual direction, structured menus or
              ordering flows, and responsive desktop and mobile experiences.
              Where a build is an internal concept demonstration rather than a
              client site, we label it clearly.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-raised)] md:self-end"
          >
            Start Your Project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PORTFOLIO_ENTRIES.map((entry) => (
            <FeaturedProjectCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      {/* Complete Interactive Portfolio Catalog */}
      <section
        id="portfolio-catalog"
        aria-labelledby="catalog-heading"
        className="mt-16 border-t border-[var(--border-hairline)] pt-14"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionIndex index="02" label="Full Project Archive" />
            <h2
              id="catalog-heading"
              className="mt-4 font-serif text-[28px] leading-[1.12] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[34px]"
            >
              Browse Builds by Industry Category
            </h2>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2.5 text-[12.5px] leading-5 text-[var(--text-secondary)]">
            <strong className="font-semibold text-[var(--text-primary)]">
              Transparency note:
            </strong>{" "}
            {PORTFOLIO_ENTRIES.length} total entries — live agency build,
            standalone concept demonstrations, and industry blueprints clearly
            distinguished.
          </div>
        </div>

        {/* Category filter bar */}
        <div
          role="group"
          aria-label="Filter portfolio by industry category"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-6"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            aria-pressed={selectedCategory === "All"}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
              selectedCategory === "All"
                ? "bg-[var(--bg-dark)] text-[#fdfbf7]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Work
            <span
              className={`font-mono text-[11px] ${
                selectedCategory === "All"
                  ? "text-[#dfd5c5]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {PORTFOLIO_ENTRIES.length}
            </span>
          </button>

          {PORTFOLIO_CATEGORIES.map((category) => {
            const count = categoryCounts.get(category) ?? 0;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--bg-dark)] text-[#fdfbf7]"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
                <span
                  className={`font-mono text-[11px] ${
                    active ? "text-[#dfd5c5]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project cards */}
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/65 p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[12px] text-[var(--text-muted)]">
                      {entry.index}
                    </span>
                    <span className="text-[var(--border-strong)]">·</span>
                    <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                      {entry.displayCategory}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {entry.projectType}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        entry.status === "Live Production"
                          ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                          : entry.featured
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "bg-[var(--bg-card)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {entry.status === "Concept Project · Deployed"
                        ? "Concept · Deployed"
                        : entry.status}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/portfolio/${entry.slug}`}
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  <ProjectMockupPreview entry={entry} mode="desktop" />
                </Link>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[28px] leading-[1.15] tracking-[-0.015em] text-[var(--text-primary)]">
                      <Link
                        href={`/portfolio/${entry.slug}`}
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {entry.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[13.5px] font-medium text-[var(--accent)]">
                      {entry.positioning}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                    {entry.year}
                  </span>
                </div>

                <p className="mt-3 text-[15px] leading-6 text-[var(--text-secondary)]">
                  {entry.summary}
                </p>

                <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Project Objective
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-6 text-[var(--text-secondary)]">
                    {entry.projectObjective}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Key Capabilities Delivered
                  </p>
                  <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                    {entry.features.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-5 text-[var(--text-primary)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {entry.simulationDisclosure && (
                  <p className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 px-3 py-2 text-[12px] leading-5 text-[var(--text-secondary)]">
                    {entry.simulationDisclosure}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {entry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5 mt-6">
                  <Link
                    href={`/portfolio/${entry.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-dark)] px-4 py-2 text-[13px] font-medium text-[#fdfbf7] transition-colors hover:bg-[#332c24]"
                  >
                    Open Project Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/quote?package=${entry.recommendedPackageId}&ref=${entry.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2 text-[13px] font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#fdfbf7]"
                  >
                    Request a Similar Website
                  </Link>
                  <DemoStatusAction
                    demoUrl={entry.demoUrl}
                    title={entry.title}
                    compact
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
