import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  ShoppingBag,
  Workflow,
  ShieldCheck,
  Check,
} from "lucide-react";
import { HeroBlueprint } from "@/components/HeroBlueprint";
import { SectionIndex } from "@/components/SectionIndex";
import { BrandMark } from "@/components/BrandMark";
import { SocialConnectShowcase } from "@/components/SocialConnectShowcase";
import {
  HomeFaqPreview,
  HomePortfolioShowcase,
} from "@/components/HomeShowcase";
import { PORTFOLIO_ENTRIES } from "@/lib/portfolio";
import { SERVICES } from "@/lib/services";
import { AGENCY_PACKAGES } from "@/lib/pricing";
import { OWNERSHIP_TRANSPARENCY, SITE } from "@/lib/site";

const SERVICE_ICONS = {
  "website-development": Layers,
  "ecommerce-development": ShoppingBag,
  "ai-automation": Workflow,
  "website-maintenance": ShieldCheck,
} as const;

const WHY_LOSEWOOD = [
  {
    index: "01",
    title: "Built for mobile buyers in India",
    detail:
      "Fast Next.js pages, readable pricing, Google Maps directions, and WhatsApp-ready enquiry buttons tuned for everyday smartphone connections.",
  },
  {
    index: "02",
    title: "Transparent INR packages",
    detail:
      "Clear starting packages from ₹999 with explicit revision rounds, itemized exclusions, and zero hidden renewal markups.",
  },
  {
    index: "03",
    title: "Full domain & code ownership",
    detail:
      "Register your domain under your own name, host under your own Vercel account, and receive clean TypeScript source code on completion.",
  },
  {
    index: "04",
    title: "Practical AI without hype",
    detail:
      "Structured enquiry sorting and workflow automation with schema validation and human approval—never unverified chatbots.",
  },
] as const;

const JOURNEY_PHASES = [
  {
    phase: "Steps 01–04",
    title: "Explore & configure scope",
    detail:
      "Compare our 5 INR packages, pick pages, features, and add-ons in the estimator, and submit your enquiry.",
  },
  {
    phase: "Steps 05–10",
    title: "Proposal & milestone kickoff",
    detail:
      "Receive a reply within 1 business day (Mon–Sat, IST), align on requirements, and approve a written Statement of Work.",
  },
  {
    phase: "Steps 11–12",
    title: "Build & staging review",
    detail:
      "Test live preview links on your phone and desktop and request your included revision rounds before launch.",
  },
  {
    phase: "Steps 13–14",
    title: "Launch & handover",
    detail:
      "Connect your domain with SSL, verify all forms, and receive repository access and handover documentation.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-page)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] lg:block"
        >
          <Image
            src="/images/hero-studio.jpg"
            alt=""
            fill
            priority
            sizes="64vw"
            className="object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #f7f4ee 0%, rgba(247,244,238,0.82) 14%, rgba(247,244,238,0) 34%), linear-gradient(180deg, rgba(247,244,238,0) 76%, #f7f4ee 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="max-w-xl animate-studio-enter">
            <SectionIndex
              index="00"
              label={`Losewood · ${SITE.hostname} · Packages in INR (₹)`}
              active
            />
            <h1 className="mt-5 font-serif text-[40px] leading-[1.03] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[54px] lg:text-[64px]">
              Websites, storefronts, and AI workflows built to hold up
            </h1>
            <p className="mt-5 max-w-[36rem] text-[17px] leading-[1.6] text-[var(--text-secondary)] sm:text-[18px]">
              Losewood helps small businesses, restaurants, retail brands, and
              service teams launch custom Next.js websites, online stores, and
              practical enquiry automations—with honest INR pricing starting at{" "}
              <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                ₹999
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/quote"
                className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[15px] font-medium text-[var(--bg-page)] transition-[background-color,transform] duration-150 ease-[var(--ease-studio)] hover:bg-[#312b24] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex h-12 items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-5 text-[15px] font-medium text-[var(--text-primary)] transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-studio)] hover:bg-[var(--bg-raised)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            {/* Compact framed studio image on mobile viewports */}
            <div className="relative mt-8 h-44 overflow-hidden rounded-[12px] border border-[var(--border-hairline)] lg:hidden">
              <Image
                src="/images/hero-studio.jpg"
                alt="Losewood architectural studio still life with walnut block and brass scale"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-right"
              />
            </div>
          </div>

          <div className="mt-10 lg:mt-16">
            <HeroBlueprint />
          </div>
        </div>
      </section>

      {/* Who Losewood Helps & Why Choose Us */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionIndex index="01" label="Why businesses choose Losewood" />
            <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[40px]">
              Built for owners who want clarity, not agency fluff
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_LOSEWOOD.map((item) => (
              <div
                key={item.index}
                className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-5"
              >
                <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                  {item.index}
                </span>
                <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Interactive Website Showcase */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionIndex index="02" label="Website showcase" active />
              <h2 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]">
                Desktop and mobile concepts across industries
              </h2>
              <p className="mt-3 text-[16px] leading-7 text-[var(--text-secondary)]">
                Switch between industries to inspect real layout structure,
                menus, catalogs, and mobile screens. Concept demonstrations are
                always labeled transparently.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              Explore all {PORTFOLIO_ENTRIES.length} portfolio entries
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <HomePortfolioShowcase />
          </div>
        </div>
      </section>

      {/* Four Core Services */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionIndex index="03" label="Core services" />
              <h2 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]">
                Everything needed from launch to upkeep
              </h2>
              <p className="mt-3 text-[16px] leading-7 text-[var(--text-secondary)]">
                Start with a focused business website or combine storefront and
                automation workflows under one written scope.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              Compare full service specs
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug];
              return (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-6 transition-[border-color] duration-150 hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--text-muted)]">
                        {service.index}
                      </span>
                      <Icon
                        className="h-[18px] w-[18px] text-[var(--text-muted)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[12px] text-[var(--text-muted)]">
                        From
                      </span>
                      <span className="font-mono text-[16px] font-medium tabular-nums text-[var(--text-primary)]">
                        {service.startingPrice}
                      </span>
                    </div>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INR Pricing Preview */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionIndex index="04" label="Transparent INR packages" />
              <h2 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]">
                Clear starting pricing before you enquire
              </h2>
              <p className="mt-3 text-[16px] leading-7 text-[var(--text-secondary)]">
                Five distinct packages tailored for Indian businesses, plus a
                custom scope estimator for exact page counts and add-ons.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              Inspect full 17-point comparison
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AGENCY_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[14px] border p-5 ${
                  pkg.highlighted
                    ? "border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_6px_20px_rgba(31,27,22,0.05)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-card)]"
                }`}
              >
                <div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {pkg.code}
                  </span>
                  <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[var(--text-primary)]">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 font-mono text-[24px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                    {pkg.priceLabel}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {pkg.deliveryTime}
                  </p>
                  <p className="mt-3 text-[13px] leading-5 text-[var(--text-secondary)]">
                    {pkg.pagesIncluded}
                  </p>
                </div>

                <Link
                  href={`/quote?package=${pkg.id}`}
                  className="mt-5 inline-flex h-9 items-center justify-center gap-1 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                >
                  Select
                  <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Journey & Domain Ownership Summary */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionIndex index="05" label="How a project works" />
              <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
                A 14-step journey from enquiry to handover
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {JOURNEY_PHASES.map((phase) => (
                  <div
                    key={phase.phase}
                    className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-5"
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                      {phase.phase}
                    </span>
                    <h3 className="mt-2 text-[16px] font-semibold text-[var(--text-primary)]">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-[var(--text-secondary)]">
                      {phase.detail}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/services#customer-journey"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                See all 14 steps in detail
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-6">
                <p className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                  Domain &amp; ownership guarantee
                </p>
                <h3 className="mt-3 text-[20px] font-semibold text-[var(--text-primary)]">
                  Your domain stays yours
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {OWNERSHIP_TRANSPARENCY.map((point) => (
                    <li
                      key={point.index}
                      className="flex items-start gap-2.5 text-[13px] leading-6 text-[var(--text-secondary)]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-medium text-[var(--text-primary)]">
                          {point.title}:
                        </strong>{" "}
                        {point.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionIndex index="06" label="Questions answered" />
              <h2 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
                Straightforward answers before you commit
              </h2>
            </div>
            <Link
              href="/faq"
              className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              Read all 45 FAQs
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <HomeFaqPreview />
          </div>
        </div>
      </section>

      {/* Social Connect Showcase */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SocialConnectShowcase compact heading="Follow & connect on Instagram" />
        </div>
      </section>

      {/* Final Conversion Section */}
      <section className="bg-[var(--bg-page)] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-dark)] px-6 py-12 text-[var(--bg-page)] sm:px-10 lg:px-12 lg:py-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <BrandMark variant="horizontal" tone="dark" showSubtitle href={null} />
                <h2 className="mt-6 font-serif text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[44px]">
                  Ready to build a website your customers actually trust
                </h2>
                <p className="mt-4 max-w-2xl text-[16px] leading-7 text-[#d2cbc0]">
                  Configure your pages, features, and INR estimate in under two
                  minutes—or write to {SITE.email} and receive a personal reply{" "}
                  {SITE.responseWindow.toLowerCase()}.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <Link
                  href="/quote"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--bg-page)] px-6 text-[15px] font-medium text-[var(--bg-dark)] transition-[background-color,transform] duration-150 hover:bg-[#ebe4d8] active:scale-[0.98]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#ffffff28] px-6 text-[15px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[#ffffff10]"
                >
                  Send a General Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
