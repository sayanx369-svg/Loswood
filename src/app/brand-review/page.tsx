import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Menu } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  ProposedBotanicalSymbol,
  ProposedBrandMark,
} from "@/components/ProposedBrandMark";
import { SectionIndex } from "@/components/SectionIndex";

export const metadata: Metadata = {
  title: "Brand Identity Review (Staging)",
  description:
    "Staging review sheet for the proposed Losewood botanical-L SVG identity system across light, dark, mobile, favicon, and social assets.",
  robots: { index: false, follow: false },
};

const ICON_SIZES = [16, 24, 32, 48, 64] as const;

export default function BrandReviewPage() {
  return (
    <>
      <PageHeader
        index="ID"
        eyebrow="Staging Brand Identity Review · Production Unchanged"
        title="Losewood — Botanical L Brand System"
        description="Scalable vector recreation inspired by your minimalist champagne, ivory, and charcoal botanical-L reference. The live header, footer, and favicon remain untouched pending your approval."
        meta="SVG Assets · Light & Dark · Mobile Verified"
      />

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-4 text-[14px]">
          <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>
              <strong>Staging Preview Only:</strong> Stored under{" "}
              <code className="font-mono text-[12.5px]">
                public/brand/proposed/
              </code>{" "}
              so existing production branding is preserved until approved.
            </span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </Link>
        </div>

        {/* 1. Primary Horizontal Lockups */}
        <section aria-labelledby="lockups-heading">
          <SectionIndex index="01" label="Primary Horizontal Lockups" active />
          <h2
            id="lockups-heading"
            className="mt-4 font-serif text-[32px] leading-tight text-[var(--text-primary)]"
          >
            Light &amp; Dark Background Variations
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[var(--text-secondary)]">
            Warm champagne-beige and ivory over deep charcoal for dark canvases,
            paired with charcoal-to-warm-bronze contrast calibrated for Warm
            Stone Paper (<code className="font-mono text-[12.5px]">#f7f4ee</code>).
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Dark surface */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#2d261f] bg-[#171411] p-8 sm:p-10">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-[#9e907f]">
                <span>Dark Charcoal · Primary</span>
                <span>#171411 / #D7BE9D / #F5EFE6</span>
              </div>
              <div className="my-10 flex items-center justify-center py-4">
                <ProposedBrandMark
                  variant="horizontal"
                  tone="dark"
                  size="lg"
                  showTagline
                  href={null}
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#9e907f]">
                <span>Standalone SVG:</span>
                <span>logo-horizontal-dark.svg</span>
              </div>
            </div>

            {/* Light Warm Stone Paper surface */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-page)] p-8 sm:p-10">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-[var(--text-muted)]">
                <span>Warm Stone Paper · Light</span>
                <span>#F7F4EE / #1F1B16 / #7B5D41</span>
              </div>
              <div className="my-10 flex items-center justify-center py-4">
                <ProposedBrandMark
                  variant="horizontal"
                  tone="light"
                  size="lg"
                  showTagline
                  href={null}
                />
              </div>
              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                <span>Standalone SVG:</span>
                <span>logo-horizontal-light.svg</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Icon-Only Scalability + Favicon + App Icon */}
        <section
          aria-labelledby="icons-heading"
          className="border-t border-[var(--border-hairline)] pt-12"
        >
          <SectionIndex index="02" label="Icon-Only, Favicon & App Icon" />
          <h2
            id="icons-heading"
            className="mt-4 font-serif text-[30px] leading-tight text-[var(--text-primary)]"
          >
            Scalability Across Small &amp; Display Sizes
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Dark & light scale strip */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-[#2d261f] bg-[#171411] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9e907f]">
                  Icon-Only · Dark Surface (16px – 64px)
                </p>
                <div className="mt-5 flex flex-wrap items-end gap-6">
                  {ICON_SIZES.map((px) => (
                    <div key={px} className="flex flex-col items-center gap-2">
                      <ProposedBotanicalSymbol
                        size={px}
                        tone="dark"
                        decorative={false}
                      />
                      <span className="font-mono text-[11px] text-[#9e907f]">
                        {px}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Icon-Only · Light Surface (16px – 64px)
                </p>
                <div className="mt-5 flex flex-wrap items-end gap-6">
                  {ICON_SIZES.map((px) => (
                    <div key={px} className="flex flex-col items-center gap-2">
                      <ProposedBotanicalSymbol
                        size={px}
                        tone="light"
                        decorative={false}
                      />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {px}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Favicon & App Icon files */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Favicon &amp; App Icon Assets
                </p>
                <div className="mt-6 flex items-center gap-8">
                  <div className="flex flex-col items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/proposed/favicon.svg"
                      alt="Proposed 32x32 Favicon"
                      width={32}
                      height={32}
                      className="rounded-[7px] shadow-sm"
                    />
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      favicon.svg (32px)
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/proposed/app-icon.svg"
                      alt="Proposed 512x512 App Icon"
                      width={96}
                      height={96}
                      className="rounded-2xl shadow-md"
                    />
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      app-icon.svg (512px)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3.5 font-mono text-[11.5px] text-[var(--text-secondary)]">
                Simulated Browser Tab:
                <div className="mt-2 inline-flex w-full items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1.5 text-[12px] text-[var(--text-primary)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/proposed/favicon.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                  <span className="truncate font-sans font-medium">
                    Losewood — Websites &amp; AI Workflows
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Real UI Context Previews: Navbar, Mobile Header, Footer, Loading */}
        <section
          aria-labelledby="context-heading"
          className="border-t border-[var(--border-hairline)] pt-12"
        >
          <SectionIndex index="03" label="UI Context & Mobile Readability" />
          <h2
            id="context-heading"
            className="mt-4 font-serif text-[30px] leading-tight text-[var(--text-primary)]"
          >
            Navbar, Mobile Bar, Footer &amp; Loading State Previews
          </h2>

          <div className="mt-8 space-y-6">
            {/* Desktop Navbar mockup */}
            <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-page)]">
              <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/70 px-5 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                Desktop Navbar Lockup (Light Warm Stone Paper)
              </div>
              <div className="flex h-16 items-center justify-between px-6">
                <ProposedBrandMark
                  variant="horizontal"
                  tone="light"
                  size="sm"
                  href={null}
                />
                <div className="hidden items-center gap-5 text-[13.5px] font-medium text-[var(--text-secondary)] sm:flex">
                  <span>Services</span>
                  <span>Pricing</span>
                  <span>Portfolio</span>
                  <span>About</span>
                  <span>FAQ</span>
                  <span>Contact</span>
                </div>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[13.5px] font-medium text-[var(--bg-page)]">
                  Start a Project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Mobile 375px Navbar mockup */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 lg:col-span-5">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Mobile Header Check (360px container)
                </p>
                <div className="mx-auto mt-4 flex h-14 max-w-[340px] items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4">
                  <ProposedBrandMark
                    variant="horizontal"
                    tone="light"
                    size="sm"
                    href={null}
                  />
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)]">
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Footer & Loading state */}
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-raised)]/65 p-5">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Footer With Tagline
                  </p>
                  <div className="mt-4">
                    <ProposedBrandMark
                      variant="horizontal"
                      tone="light"
                      size="md"
                      showTagline
                      href={null}
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#2d261f] bg-[#171411] p-6 text-center">
                  <ProposedBotanicalSymbol size={40} tone="dark" />
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B9A996]">
                    Preparing Workspace…
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Social Sharing / Open Graph SVG */}
        <section
          aria-labelledby="og-heading"
          className="border-t border-[var(--border-hairline)] pt-12"
        >
          <SectionIndex index="04" label="Social Sharing & Open Graph" />
          <h2
            id="og-heading"
            className="mt-4 font-serif text-[30px] leading-tight text-[var(--text-primary)]"
          >
            1200×630 Open Graph Preview Asset
          </h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#110F0D] shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/proposed/og-social-preview.svg"
              alt="Proposed Losewood 1200x630 Open Graph Social Share Preview"
              width={1200}
              height={630}
              className="h-auto w-full"
            />
          </div>
        </section>
      </div>
    </>
  );
}
