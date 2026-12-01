"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services";

export function HeroBlueprint() {
  const [selectedSlug, setSelectedSlug] = useState(SERVICES[0].slug);
  const activeService =
    SERVICES.find((item) => item.slug === selectedSlug) ?? SERVICES[0];

  return (
    <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[0_12px_32px_rgba(31,27,22,0.06)]">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[12px] font-medium text-[var(--text-secondary)]">
            Studio specification · {activeService.index}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Losewood service disciplines"
          className="flex flex-wrap gap-1.5"
        >
          {SERVICES.map((service) => {
            const isSelected = service.slug === activeService.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`hero-panel-${service.slug}`}
                id={`hero-tab-${service.slug}`}
                onClick={() => setSelectedSlug(service.slug)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] font-medium transition-[background-color,color,border-color] duration-150 ease-[var(--ease-studio)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isSelected
                    ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                    : "bg-[var(--bg-raised)]/70 text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  {service.index}
                </span>
                <span>{service.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`hero-panel-${activeService.slug}`}
        aria-labelledby={`hero-tab-${activeService.slug}`}
        className="grid grid-cols-1 gap-8 p-5 sm:p-6 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              {activeService.previewPanel.caption}
            </p>
            <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {activeService.previewPanel.heading}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-6 text-[var(--text-secondary)]">
              {activeService.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeService.deliverables.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-5 text-[var(--text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex items-center gap-6">
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Starting from
                </p>
                <p className="mt-0.5 font-mono text-[18px] font-medium tabular-nums text-[var(--text-primary)]">
                  {activeService.startingPrice}
                </p>
              </div>
              <div className="h-7 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Typical cadence
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-[var(--text-primary)]">
                  {activeService.timeline}
                </p>
              </div>
            </div>

            <Link
              href={`/quote?service=${activeService.slug}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)]/70 px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-[background-color,border-color] duration-150 hover:bg-[var(--bg-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Start {activeService.shortTitle} Project
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
            <span className="font-mono text-[12px] font-medium text-[var(--text-primary)]">
              Technical profile
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {activeService.stack[0]}
            </span>
          </div>
          <dl className="divide-y divide-[var(--border-hairline)]">
            {activeService.previewPanel.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-3"
              >
                <dt className="text-[13px] text-[var(--text-muted)]">
                  {row.label}
                </dt>
                <dd className="text-right font-mono text-[12px] font-medium text-[var(--text-primary)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
            {activeService.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
