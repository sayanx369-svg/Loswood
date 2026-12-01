"use client";

import { useState } from "react";
import Link from "next/link";
import { Monitor, Smartphone, Columns2, ArrowRight, Check } from "lucide-react";
import type { PortfolioEntry } from "@/lib/portfolio";
import { ProjectMockupPreview } from "./ProjectMockupPreview";

export function ProjectDetailView({ entry }: { entry: PortfolioEntry }) {
  const [viewMode, setViewMode] = useState<"combined" | "desktop" | "mobile">(
    "combined"
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] font-medium ${
              entry.kind === "Live Agency Build"
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "bg-[var(--bg-raised)] text-[var(--text-secondary)]"
            }`}
          >
            {entry.kind}
          </span>
          <span className="font-mono text-[12px] text-[var(--text-muted)]">
            {entry.domainOrLabel}
          </span>
        </div>

        <div
          role="group"
          aria-label="Preview viewport toggle"
          className="inline-flex rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1"
        >
          {(
            [
              { id: "combined", label: "Desktop + Mobile", icon: Columns2 },
              { id: "desktop", label: "Desktop", icon: Monitor },
              { id: "mobile", label: "Mobile", icon: Smartphone },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = viewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewMode(item.id)}
                aria-pressed={active}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] px-3 text-[12px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ProjectMockupPreview entry={entry} mode={viewMode} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 lg:col-span-4">
          <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
            01 · Project objective
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
            {entry.objective}
          </p>
          <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              Technologies used
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {entry.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 lg:col-span-4">
          <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
            02 · Features delivered
          </h2>
          <ul className="mt-4 space-y-3">
            {entry.featuresDelivered.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-[14px] leading-6 text-[var(--text-secondary)]"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 lg:col-span-4">
          <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
            03 · Architecture notes
          </h2>
          <ul className="mt-4 space-y-3 text-[14px] leading-6 text-[var(--text-secondary)]">
            {entry.architectureNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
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

      <div className="flex flex-col items-start justify-between gap-5 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-[19px] font-semibold text-[var(--text-primary)]">
            Want a build tailored to your {entry.category.toLowerCase()} business
          </h2>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
            Start with the matching package in our INR scope estimator and
            customize pages, WhatsApp, Maps, or automations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {entry.liveHref && (
            <Link
              href={entry.liveHref}
              className="inline-flex h-11 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
            >
              Visit Live Site
            </Link>
          )}
          <Link
            href={`/quote?package=${entry.recommendedPackageId}`}
            className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-[background-color,transform] duration-150 hover:bg-[#312b24] active:scale-[0.98]"
          >
            Scope Similar Project
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
