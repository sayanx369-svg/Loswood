import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ChefHat,
  Coffee,
  Dumbbell,
  Scissors,
  ShoppingBag,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { SectionIndex } from "@/components/SectionIndex";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Losewood digital experiences — flagship hospitality and food website builds alongside e-commerce, fitness, beauty, and business web concepts.",
  alternates: { canonical: `${SITE.domain}/portfolio` },
};

const INDUSTRY_CAPABILITIES = [
  {
    title: "Restaurants & Cafés",
    slug: "the-ember-and-oak",
    packageId: "premium-business",
    icon: Coffee,
    outcome:
      "Editorial storytelling, interactive menu systems, gallery showcases, and table reservation enquiries designed to raise direct bookings.",
  },
  {
    title: "Food Brands & Cloud Kitchens",
    slug: "bun-theory",
    packageId: "ecommerce-website",
    icon: ChefHat,
    outcome:
      "Fast menu browsing, custom combo builders, transparent order flows, and mobile-first ordering UX built for repeat customers.",
  },
  {
    title: "Retail & E-commerce",
    slug: "timberline-craft-goods",
    packageId: "ecommerce-website",
    icon: ShoppingBag,
    outcome:
      "Clean category filtering, high-clarity variant selection, slide-over bag flows, and structured product architecture.",
  },
  {
    title: "Fitness & Wellness",
    slug: "ironwood-strength-club",
    packageId: "professional-business",
    icon: Dumbbell,
    outcome:
      "Coaching team profiles, membership tier comparisons, schedule clarity, and low-friction trial booking funnels.",
  },
  {
    title: "Beauty & Salons",
    slug: "noor-studio-apothecary",
    packageId: "professional-business",
    icon: Scissors,
    outcome:
      "Treatment menus with transparent pricing, practitioner pairing, warm editorial tone, and appointment request flows.",
  },
  {
    title: "Professional & Local Businesses",
    slug: "aravalli-structural-consultants",
    packageId: "professional-business",
    icon: Building2,
    outcome:
      "Credible authority positioning, structured capability pages, fast technical performance, and scoped enquiry intake.",
  },
] as const;

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Selected Work & Concept Blueprints"
        title="Digital Experiences Built Around Real Business Needs."
        description="Explore how thoughtful design, purposeful functionality, and modern technology can transform the way businesses present themselves online."
        meta="Hospitality · Food · E-commerce · Service Brands"
      />

      <PortfolioExplorer />

      {/* Agency Conversion & Industry Positioning Section */}
      <section
        aria-labelledby="agency-sales-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-raised)]/45"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionIndex index="03" label="Custom Digital Architecture" />
              <h2
                id="agency-sales-heading"
                className="mt-4 font-serif text-[34px] leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[44px]"
              >
                Your Business. Your Brand. Your Digital Experience.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-7 text-[var(--text-secondary)]">
                We partner with ambitious brands across hospitality, food,
                retail, fitness, beauty, and local services to build digital
                products that elevate perception, communicate clarity, and turn
                visitors into inquiries.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-raised)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-[23px] leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-6 text-[var(--text-secondary)]">
                      {item.outcome}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      View industry example
                    </Link>
                    <Link
                      href={`/quote?package=${item.packageId}&ref=${item.slug}`}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      Scope similar
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing Conversion Callout */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-dark)] px-7 py-12 text-[#fdfbf7] sm:px-12 sm:py-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#cbbca8]">
                  Partner With Losewood
                </p>
                <h3 className="mt-3 font-serif text-[32px] leading-[1.1] tracking-[-0.02em] text-[#fdfbf7] sm:text-[42px]">
                  We Don&apos;t Just Build Websites. We Build Digital Experiences
                  Around Your Business.
                </h3>
                <p className="mt-4 text-[15.5px] leading-7 text-[#d4c8b8]">
                  Share your goals, timeline, and the customer journey you want
                  to elevate. We scope every build transparently around real
                  business requirements and clean engineering.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-[14.5px] font-medium text-[#fdfbf7] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Let&apos;s Build Your Website
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#featured-projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[14.5px] font-medium text-[#fdfbf7] transition-colors hover:border-white/45 hover:bg-white/10"
                >
                  Explore Our Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
