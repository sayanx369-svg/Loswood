import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { PORTFOLIO_ENTRIES, getPortfolioBySlug } from "@/lib/portfolio";

export function generateStaticParams() {
  return PORTFOLIO_ENTRIES.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPortfolioBySlug(slug);
  if (!entry) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${entry.title} — ${entry.category}`,
    description: entry.summary,
  };
}

export default async function PortfolioDetailPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const entry = getPortfolioBySlug(slug);
  if (!entry) {
    notFound();
  }

  return (
    <>
      <PageHeader
        index={entry.index}
        eyebrow={`${entry.category} · ${entry.kind}`}
        title={entry.title}
        description={entry.summary}
        meta={entry.domainOrLabel}
      />

      <section className="bg-[var(--bg-page)] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Back to all portfolio entries
            </Link>
          </div>
          <ProjectDetailView entry={entry} />
        </div>
      </section>
    </>
  );
}
