import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionIndex } from "@/components/SectionIndex";
import { PricingCatalog } from "@/components/PricingCatalog";
import {
  COMMERCIAL_TERMS,
  MAINTENANCE_PLANS,
  OPTIONAL_ADDONS,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing & INR Packages",
  description:
    "Transparent INR (₹) website development, e-commerce, AI automation packages, optional add-ons, and monthly maintenance plans by Losewood.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Pricing & Packages (INR)"
        title="Transparent packages built for growing businesses"
        description="Compare five clear starting packages in Indian Rupees (₹), inspect exactly what is included and excluded, explore optional add-ons, or configure a custom scope estimate."
        meta="Currency: INR (₹) · Milestone billing · No hidden charges"
      />

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionIndex index="01" label="Five core packages" active />
              <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[var(--text-secondary)]">
                Select any package to view its full 17-point scope specification
                including domain/hosting arrangements and exclusions.
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[13px] font-medium text-[var(--bg-page)] hover:bg-[#312b24]"
            >
              Open Custom Scope Estimator
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <PricingCatalog />
        </div>
      </section>

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionIndex index="02" label="Optional add-ons" />
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-[var(--text-secondary)]">
            Add specific capabilities only where your business needs them. Every
            add-on is selectable inside the custom quote estimator.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OPTIONAL_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4"
              >
                <div>
                  <p className="font-mono text-[14px] font-medium tabular-nums text-[var(--accent)]">
                    {addon.priceLabel}
                  </p>
                  <h3 className="mt-2 text-[15px] font-semibold text-[var(--text-primary)]">
                    {addon.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                    {addon.description}
                  </p>
                </div>
                <Link
                  href={`/quote?addon=${addon.id}`}
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  Add to estimate
                  <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionIndex index="03" label="Monthly website maintenance" />
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-[var(--text-secondary)]">
            Optional month-to-month retainers to keep your live site updated,
            patched, and verified. No annual lock-in.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MAINTENANCE_PLANS.map((plan) => (
              <article
                key={plan.id}
                className="flex flex-col justify-between rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] text-[var(--text-muted)]">
                      {plan.hoursIncluded}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--accent)]">
                      Month-to-month
                    </span>
                  </div>
                  <h3 className="mt-3 text-[22px] font-semibold text-[var(--text-primary)]">
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2 border-b border-[var(--border-hairline)] pb-4">
                    <span className="font-mono text-[32px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                      {plan.priceLabel}
                    </span>
                    <span className="font-mono text-[13px] text-[var(--text-muted)]">
                      / month (INR)
                    </span>
                  </div>
                  <p className="mt-4 text-[14px] leading-6 text-[var(--text-secondary)]">
                    {plan.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-6 text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={`/quote?maintenance=${plan.id}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  >
                    Include {plan.name} in quote
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-card)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionIndex index="04" label="Commercial terms & transparency" />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMERCIAL_TERMS.map((item) => (
              <div
                key={item.title}
                className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-5"
              >
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
                  Build your custom INR project estimate
                </h2>
                <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                  Pick your website type, page count, WhatsApp/Maps features,
                  add-ons, domain, hosting, and maintenance in one place.
                </p>
              </div>
            </div>
            <Link
              href="/quote"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[var(--bg-page)] hover:bg-[#312b24]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
