import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionIndex } from "@/components/SectionIndex";
import { SERVICES } from "@/lib/services";
import { CUSTOMER_JOURNEY, OWNERSHIP_TRANSPARENCY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services, Customer Journey & Ownership",
  description:
    "Website development, e-commerce storefronts, practical AI automation, monthly maintenance, 14-step delivery journey, and domain/hosting ownership clarity.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Services & Process"
        title="Focused engineering across four disciplines"
        description="Every service is scoped around real business outcomes, transparent INR packages, and clear domain and code ownership."
        meta="Starting from ₹14,999 · 14-step transparent delivery"
      />

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)]">
        <div className="mx-auto max-w-6xl px-6 py-4 lg:px-8">
          <nav
            aria-label="Service anchors"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {service.index}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
            <a
              href="#customer-journey"
              className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                05
              </span>
              <span>14-Step Journey</span>
            </a>
            <a
              href="#ownership-transparency"
              className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                06
              </span>
              <span>Domain &amp; Ownership</span>
            </a>
          </nav>
        </div>
      </section>

      <div className="divide-y divide-[var(--border-hairline)]">
        {SERVICES.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            className="scroll-mt-20 bg-[var(--bg-page)] py-16 lg:py-20"
          >
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                      {service.index}
                    </span>
                    <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden="true" />
                    <span className="font-mono text-[12px] text-[var(--text-muted)]">
                      {service.timeline}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-[16px] leading-7 text-[var(--text-secondary)]">
                    {service.description}
                  </p>

                  <div className="mt-6 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Ideal fit
                    </p>
                    <p className="mt-1 text-[14px] leading-6 text-[var(--text-primary)]">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/quote?service=${service.slug}`}
                      className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[14px] font-medium text-[var(--bg-page)] transition-[background-color,transform] duration-150 hover:bg-[#312b24] active:scale-[0.98]"
                    >
                      Start {service.shortTitle} Project
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    <div className="font-mono text-[13px] text-[var(--text-secondary)] tabular-nums">
                      From{" "}
                      <span className="font-medium text-[var(--text-primary)]">
                        {service.startingPrice}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
                    <h3 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                      Standard deliverables
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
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

                    <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        Primary tooling &amp; architecture
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 14-Step Customer Journey */}
      <section
        id="customer-journey"
        className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionIndex index="05" label="End-to-end customer journey" active />
            <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
              Fourteen clear steps from first visit to handover
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
              You always know what happens next, when written approval is
              requested, and when your domain and code access are handed over.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOMER_JOURNEY.map((item) => (
              <div
                key={item.step}
                className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                    {item.step}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {item.phase}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[15px] font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain, Hosting & Ownership Transparency */}
      <section
        id="ownership-transparency"
        className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionIndex index="06" label="Domain, hosting & ownership" />
            <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
              Clear separation of domain, hosting, and code
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
              Many small businesses lose access to their own website because an
              agency bundled domain registration under its own account. At
              Losewood, ownership boundaries are explicit from day one.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {OWNERSHIP_TRANSPARENCY.map((item) => (
              <div
                key={item.index}
                className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
              >
                <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                  {item.index}
                </span>
                <h3 className="mt-2.5 text-[17px] font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-[28px] leading-tight text-[var(--text-primary)] sm:text-[34px]">
              Ready to compare packages or configure your scope
            </h2>
            <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
              View our five INR packages or calculate an itemized estimate in
              under two minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="inline-flex h-11 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
            >
              Compare INR Pricing
            </Link>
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
