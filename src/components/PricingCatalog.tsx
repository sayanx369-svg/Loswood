"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, MinusCircle } from "lucide-react";
import { AGENCY_PACKAGES, type AgencyPackage } from "@/lib/pricing";

const SPEC_ROWS: readonly {
  label: string;
  key: keyof Pick<
    AgencyPackage,
    | "pagesIncluded"
    | "designCustomization"
    | "mobileResponsiveness"
    | "contactForms"
    | "whatsappIntegration"
    | "googleMapsIntegration"
    | "seoSetup"
    | "performanceOptimization"
    | "securityConfig"
    | "revisions"
    | "deliveryTime"
    | "hostingArrangements"
    | "domainArrangements"
    | "maintenanceOptions"
  >;
}[] = [
  { label: "Number of pages", key: "pagesIncluded" },
  { label: "Design customization", key: "designCustomization" },
  { label: "Mobile responsiveness", key: "mobileResponsiveness" },
  { label: "Contact forms", key: "contactForms" },
  { label: "WhatsApp integration", key: "whatsappIntegration" },
  { label: "Google Maps integration", key: "googleMapsIntegration" },
  { label: "SEO setup", key: "seoSetup" },
  { label: "Performance optimization", key: "performanceOptimization" },
  { label: "Basic security config", key: "securityConfig" },
  { label: "Revisions included", key: "revisions" },
  { label: "Estimated delivery", key: "deliveryTime" },
  { label: "Hosting arrangement", key: "hostingArrangements" },
  { label: "Domain arrangement", key: "domainArrangements" },
  { label: "Maintenance options", key: "maintenanceOptions" },
];

export function PricingCatalog() {
  const [expandedId, setExpandedId] = useState<string>("professional-business");

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AGENCY_PACKAGES.map((pkg) => {
          const isExpanded = expandedId === pkg.id;
          return (
            <article
              key={pkg.id}
              id={pkg.id}
              className={`flex flex-col justify-between rounded-[16px] border p-6 transition-[border-color] duration-150 ${
                pkg.highlighted
                  ? "border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_10px_28px_rgba(31,27,22,0.06)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-card)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                    {pkg.code}
                  </span>
                  {pkg.highlighted ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      Popular small-business tier
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {pkg.deliveryTime}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-[21px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  {pkg.name}
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-2.5 border-b border-[var(--border-hairline)] pb-4">
                  {pkg.originalPriceLabel && (
                    <span className="font-mono text-[16px] text-[var(--text-muted)] line-through tabular-nums">
                      {pkg.originalPriceLabel}
                    </span>
                  )}
                  <span className="font-mono text-[32px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                    {pkg.priceLabel}
                  </span>
                  {pkg.originalPriceLabel && (
                    <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-ink)]">
                      Offer
                    </span>
                  )}
                  <span className="font-mono text-[12px] text-[var(--text-muted)]">
                    starting (INR)
                  </span>
                </div>

                <div className="mt-4 rounded-[10px] bg-[var(--bg-page)] p-3">
                  <p className="font-mono text-[10px] text-[var(--text-muted)]">
                    Recommended for
                  </p>
                  <p className="mt-1 text-[13px] leading-5 text-[var(--text-primary)]">
                    {pkg.recommendedCustomer}
                  </p>
                </div>

                <p className="mt-4 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {pkg.summary}
                </p>

                <ul className="mt-4 space-y-2 text-[13px] leading-5 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{pkg.pagesIncluded}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{pkg.revisions}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{pkg.deliveryTime}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                <Link
                  href={`/quote?package=${pkg.id}`}
                  className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    pkg.highlighted
                      ? "bg-[var(--bg-dark)] text-[var(--bg-page)] hover:bg-[#312b24]"
                      : "border border-[var(--border-strong)] bg-[var(--bg-raised)]/65 text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  }`}
                >
                  Select &amp; customize scope
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? "" : pkg.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[8px] text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <span>
                    {isExpanded
                      ? "Hide full 17-point spec"
                      : "Inspect full spec & exclusions"}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full specification inspector for the active package */}
      {expandedId && (() => {
        const activePkg = AGENCY_PACKAGES.find((p) => p.id === expandedId);
        if (!activePkg) return null;
        return (
          <div
            id="package-spec-sheet"
            className="rounded-[18px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[12px] text-[var(--accent)]">
                  {activePkg.code} · Full specification &amp; boundaries
                </p>
                <h3 className="mt-1 font-serif text-[28px] leading-tight text-[var(--text-primary)]">
                  {activePkg.name} — {activePkg.priceLabel} starting
                </h3>
              </div>
              <Link
                href={`/quote?package=${activePkg.id}`}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[13px] font-medium text-[var(--bg-page)] hover:bg-[#312b24]"
              >
                Customize {activePkg.name}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <dl className="divide-y divide-[var(--border-hairline)] lg:col-span-8">
                {SPEC_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono text-[12px] text-[var(--text-muted)] sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-[14px] leading-6 text-[var(--text-primary)] sm:col-span-8">
                      {activePkg[row.key]}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-5 lg:col-span-4">
                <p className="font-mono text-[12px] font-medium text-[var(--text-primary)]">
                  What is NOT included
                </p>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Explicitly outside this baseline package so there are zero
                  surprises later:
                </p>
                <ul className="mt-4 space-y-3">
                  {activePkg.notIncluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-5 text-[var(--text-secondary)]"
                    >
                      <MinusCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
