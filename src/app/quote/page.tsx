import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Start a Project & Custom INR Quote",
  description:
    "Configure your website, e-commerce, or AI automation scope in INR (₹) and submit a structured project enquiry to Losewood.",
};

function QuoteFormSkeleton() {
  return (
    <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-[14px] text-[var(--text-muted)]">
      Loading INR scope estimator...
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <PageHeader
        index="07"
        eyebrow="Start a Project · Custom Quotation"
        title="Configure your package and INR scope"
        description="Pick your website type, page count, WhatsApp/Maps features, optional add-ons, domain, hosting, and maintenance needs to preview a realistic INR estimate and request a written proposal."
        meta="Response within 1 business day (Mon–Sat, IST)"
      />

      <section className="bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Suspense fallback={<QuoteFormSkeleton />}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
