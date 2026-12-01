import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TOTAL_FAQ_COUNT } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ — 45 Answers on Pricing, Domains, Process & AI",
  description:
    "Detailed, honest answers to 45 common customer questions about Losewood INR packages, revisions, domain ownership, hosting, WhatsApp, and AI automation.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Frequently Asked Questions"
        title="Honest answers to 45 customer questions"
        description="Everything small businesses and teams ask before starting a project—covering INR pricing, domain ownership, revisions, mobile readiness, maintenance, and practical AI boundaries."
        meta={`${TOTAL_FAQ_COUNT} questions across 7 categories`}
      />

      <section className="bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <FaqAccordion />

          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
                Still unsure which package fits your business
              </h2>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                Send a message or try our live INR scope estimator—we reply
                within 1 business day (Mon–Sat, IST).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
              >
                Contact Studio
              </Link>
              <Link
                href="/quote"
                className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[var(--bg-dark)] px-4 text-[14px] font-medium text-[var(--bg-page)] hover:bg-[#312b24]"
              >
                Start a Project
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
