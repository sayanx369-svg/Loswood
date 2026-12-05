"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Info,
  Monitor,
  Smartphone,
} from "lucide-react";
import type { PortfolioEntry } from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";

type PreviewMode = "combined" | "desktop" | "desktopSecondary" | "mobile" | "liveEmbed";

export function ProjectDetailView({ entry }: { entry: PortfolioEntry }) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("combined");
  const hasSecondaryDesktop = Boolean(entry.screenshots?.desktopSecondary);
  const isExternalDemo = Boolean(entry.demoUrl?.startsWith("http"));

  const previewModes: { key: PreviewMode; label: string; icon: typeof Monitor }[] =
    [
      { key: "combined", label: "Desktop + Mobile", icon: Monitor },
      { key: "desktop", label: "Desktop View", icon: Monitor },
      ...(hasSecondaryDesktop
        ? [
            {
              key: "desktopSecondary" as const,
              label: "Experience View",
              icon: Monitor,
            },
          ]
        : []),
      { key: "mobile", label: "Mobile Frame", icon: Smartphone },
      ...(isExternalDemo
        ? [
            {
              key: "liveEmbed" as const,
              label: "Embedded Live Site",
              icon: ExternalLink,
            },
          ]
        : []),
    ];

  return (
    <div className="mx-auto max-w-6xl px-6 pb-12 pt-6 lg:px-8 lg:pb-16 lg:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[12px] text-[var(--text-muted)]">
          Case Study {entry.index} · {entry.year}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
            {entry.projectType}
          </span>
          <span
            className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
              entry.status === "Live Production"
                ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                : entry.featured
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "bg-[var(--bg-raised)] text-[var(--text-secondary)]"
            }`}
          >
            {entry.status}
          </span>
        </div>
      </div>

      {/* Preview stage */}
      <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-raised)]/65 p-5 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              {entry.index} · {entry.displayCategory} · {entry.domainOrLabel}
            </p>
            <p className="mt-1 text-[14px] font-medium text-[var(--accent)]">
              {entry.positioning}
            </p>
          </div>
          <div
            role="group"
            aria-label="Preview viewport mode"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1"
          >
            {previewModes.map((mode) => {
              const Icon = mode.icon;
              const active = previewMode === mode.key;
              return (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => setPreviewMode(mode.key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--bg-dark)] text-[#fdfbf7]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {previewMode === "liveEmbed" && entry.demoUrl ? (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#111]">
              <iframe
                src={entry.demoUrl}
                title={`${entry.title} live website preview`}
                sandbox="allow-scripts allow-same-origin allow-forms"
                className="h-[580px] w-full bg-white"
              />
            </div>
            <p className="text-[12px] text-[var(--text-muted)]">
              Some hosting security headers may restrict embedded previews. Use{" "}
              <a
                href={entry.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] underline underline-offset-4"
              >
                View Live Website
              </a>{" "}
              to open the independent deployment directly.
            </p>
          </div>
        ) : (
          <ProjectMockupPreview
            entry={entry}
            mode={previewMode === "liveEmbed" ? "combined" : previewMode}
          />
        )}

        {entry.simulationDisclosure && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 text-[13px] leading-5 text-[var(--text-secondary)]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[var(--text-primary)]">
                Demonstration scope:
              </strong>{" "}
              {entry.simulationDisclosure}
            </span>
          </div>
        )}
      </div>

      {/* Case study narrative grid */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-serif text-[26px] leading-snug text-[var(--text-primary)]">
              Project Overview & Objective
            </h2>
            <p className="mt-3 text-[15.5px] leading-7 text-[var(--text-secondary)]">
              {entry.description}
            </p>
            <p className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 text-[14.5px] leading-6 text-[var(--text-primary)]">
              <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Strategic Objective
              </span>
              <span className="mt-1.5 block">{entry.projectObjective}</span>
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <h3 className="font-serif text-[20px] text-[var(--text-primary)]">
                Business Challenge Solved
              </h3>
              <p className="mt-2.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                {entry.businessChallenge}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <h3 className="font-serif text-[20px] text-[var(--text-primary)]">
                Visual & UX Direction
              </h3>
              <p className="mt-2.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                {entry.designDirection}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-[24px] leading-snug text-[var(--text-primary)]">
              Key Features Implemented
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {entry.features.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 text-[14px] leading-6 text-[var(--text-primary)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-[24px] leading-snug text-[var(--text-primary)]">
              Technical & Architectural Notes
            </h2>
            <ul className="mt-4 space-y-2.5">
              {entry.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-[14.5px] leading-6 text-[var(--text-secondary)]"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Technologies & Tools
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Ideal For Businesses Like
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {entry.idealBusinesses.map((biz) => (
                  <li
                    key={biz}
                    className="flex items-center gap-2 text-[13.5px] text-[var(--text-secondary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {biz}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Recommended Engagement Scope
              </p>
              <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                Interested in a custom website inspired by this layout, visual
                system, or interactive workflow? Request a scoped estimate built
                around your business goals.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href={`/quote?package=${entry.recommendedPackageId}&ref=${entry.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-[14px] font-medium text-[#fdfbf7] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Request a Similar Website
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {entry.demoUrl ? (
                entry.demoUrl.startsWith("http") ? (
                  <a
                    href={entry.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-5 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-raised)]"
                  >
                    View Live Website
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={entry.demoUrl}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-5 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-raised)]"
                  >
                    View Live Website
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )
              ) : (
                <div className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-raised)]/80 px-5 py-3 font-mono text-[12.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Status: Live Deployed
                </div>
              )}

              <Link
                href={`/services#${entry.serviceSlug}`}
                className="flex w-full items-center justify-center rounded-full border border-[var(--border-hairline)] px-5 py-2.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                Explore Related Service Scope
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
