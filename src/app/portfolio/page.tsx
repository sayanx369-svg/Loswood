import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Desktop and mobile website mockups, live platform work, and concept demonstrations across seven business categories by Losewood.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Portfolio & Concept Showcase"
        title="Desktop and mobile builds across seven industries"
        description="Inspect our live agency build alongside clearly labeled concept demonstrations for restaurants, food brands, e-commerce, fitness clubs, salons, B2B firms, and AI automation."
        meta="8 showcased systems · 7 categories"
      />

      <section className="bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <PortfolioExplorer />
        </div>
      </section>
    </>
  );
}
