import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PORTFOLIO_ENTRIES, getPortfolioBySlug } from "@/lib/portfolio";

export function generateStaticParams() {
  return PORTFOLIO_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPortfolioBySlug(slug);
  if (!entry) return { title: "Demo Not Found" };
  return {
    title: `${entry.title} — Live Interactive Demo`,
    description: entry.summary,
  };
}

export default async function DemoViewerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getPortfolioBySlug(slug);
  if (!entry) notFound();

  const { theme } = entry.mockup;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: theme.surface, color: theme.ink }}
    >
      {/* Top Demo Bar */}
      <div
        className="sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md sm:px-6"
        style={{
          borderColor: `${theme.ink}22`,
          backgroundColor: `${theme.surface}e6`,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            href={`/portfolio/${entry.slug}`}
            className="inline-flex items-center gap-2 text-[13px] font-medium hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Case Study</span>
          </Link>
          <span className="font-mono text-[11px]" style={{ color: theme.muted }}>
            {entry.mockup.urlDisplay} · Losewood Interactive Demo
          </span>
          <Link
            href="/quote"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12px] font-semibold"
            style={{ backgroundColor: theme.accent, color: theme.accentText }}
          >
            <span>Build Similar Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Interactive Brand Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="font-mono text-[12px]" style={{ color: theme.accent }}>
          {entry.displayCategory} · {entry.year}
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.03] tracking-[-0.03em]">
          {entry.mockup.heroHeadline}
        </h1>
        <p
          className="mt-5 max-w-2xl text-[17px] leading-[1.6]"
          style={{ color: theme.muted }}
        >
          {entry.mockup.heroSubhead}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#highlights"
            className="inline-flex h-11 items-center rounded-lg px-6 text-[14px] font-semibold"
            style={{ backgroundColor: theme.accent, color: theme.accentText }}
          >
            {entry.mockup.primaryAction}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-lg border px-6 text-[14px] font-medium"
            style={{ borderColor: `${theme.ink}33` }}
          >
            {entry.mockup.secondaryAction}
          </Link>
        </div>
      </section>

      {/* Highlights / Menu / Catalog */}
      <section
        id="highlights"
        className="border-t py-14"
        style={{ borderColor: `${theme.ink}18` }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em]">
            Featured Experience
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {entry.mockup.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border p-6"
                style={{
                  backgroundColor: theme.card,
                  borderColor: `${theme.ink}1a`,
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-semibold">{item.title}</h3>
                  {item.badge && (
                    <span
                      className="font-mono text-[13px] font-semibold"
                      style={{ color: theme.accent }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[14px]" style={{ color: theme.muted }}>
                  {item.meta}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center"
            style={{
              backgroundColor: theme.card,
              borderColor: `${theme.ink}1a`,
            }}
          >
            <div>
              <p className="font-mono text-[11px]" style={{ color: theme.accent }}>
                {entry.mockup.mobileHighlight.label}
              </p>
              <p className="mt-1 text-[16px] font-semibold">
                {entry.mockup.mobileHighlight.value}
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex h-10 items-center justify-center rounded-lg px-5 text-[13px] font-semibold"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              Request This Style for Your Business
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
