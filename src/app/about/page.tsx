import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionIndex } from "@/components/SectionIndex";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Losewood approaches software craft, transparent pricing, accessibility, and grounded AI automation for growing businesses.",
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft over templates",
    body: "Generic layouts make serious businesses look interchangeable. We structure typography, spacing, and interactive flows around your specific offer rather than forcing your copy into a pre-built theme.",
  },
  {
    index: "02",
    title: "Practical AI, never theatre",
    body: "Artificial intelligence is useful when it removes repetitive triage, formatting, or routing friction behind typed validation and human oversight. We refuse to bolt chatbots onto pages just to claim an AI feature.",
  },
  {
    index: "03",
    title: "Accessible by default",
    body: "Keyboard navigation, semantic HTML landmarks, readable typography, and verified color contrast are part of the base engineering budget—not an expensive add-on after launch.",
  },
  {
    index: "04",
    title: "Direct senior execution",
    body: "No account-manager relay chains. When you scope a project with Losewood, you communicate directly with the people designing the system, writing the TypeScript, and verifying the build.",
  },
] as const;

const TECHNICAL_STANDARDS = [
  { label: "Application layer", value: "Next.js App Router + React + TypeScript" },
  { label: "Styling system", value: "Tailwind CSS with custom CSS variables" },
  { label: "Hosting & previews", value: "Vercel production and branch previews" },
  { label: "Quality verification", value: "Strict TypeScript, production builds, Playwright browser checks" },
  { label: "Code ownership", value: "100% client repository and account ownership on completion" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="About Losewood"
        title="A studio built around durable digital craft"
        description="Losewood pairs disciplined frontend engineering with grounded operational automation for businesses that want software they can understand, own, and rely on."
        meta={`Domain: ${SITE.hostname} · Remote-first studio`}
      />

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionIndex index="01" label="Studio perspective" active />
            <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              Why we work small and deliberately
            </h2>
          </div>
          <div className="space-y-5 text-[16px] leading-7 text-[var(--text-secondary)] lg:col-span-7">
            <p>
              Most agencies split sales from delivery: a polished pitch deck
              sets expectations, and a rotating pool of subcontractors rushes to
              glue plugins together. The result is a fragile site nobody wants
              to touch six months later.
            </p>
            <p>
              Losewood takes the opposite approach. We keep engagements focused
              on four interconnected areas—custom websites, e-commerce
              storefronts, practical AI automation, and ongoing maintenance—so
              every project receives direct architectural attention from scoping
              through deployment.
            </p>
            <p>
              We publish real INR starting packages, label concept
              demonstrations honestly, explain domain and hosting ownership in
              plain language, and write clean TypeScript codebases that your
              team can inspect and extend at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionIndex index="02" label="Operating principles" />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <article
                key={item.index}
                className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-6"
              >
                <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                  {item.index}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionIndex index="03" label="Engineering baseline" />
            <h2 className="mt-4 font-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)]">
              Standards behind every delivery
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-[var(--text-secondary)]">
              No proprietary page builders or fragile black-box runtimes. Every
              project ships on widely understood modern tooling.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-[background-color,transform] duration-150 hover:bg-[#312b24] active:scale-[0.98]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                Contact Studio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[var(--border-hairline)] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6">
              {TECHNICAL_STANDARDS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center sm:gap-6"
                >
                  <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] font-medium text-[var(--text-primary)] sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
