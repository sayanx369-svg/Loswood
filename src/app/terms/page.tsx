import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Informational Terms of Service covering website access, INR proposals, domain ownership, hosting, and project deliverables at Losewood.",
};

const SECTIONS = [
  {
    id: "overview",
    title: "01. Scope and acceptance",
    paragraphs: [
      `These Terms of Service govern your access to ${SITE.hostname} and any enquiries, proposals, or digital services provided by ${SITE.name}. By browsing this website or submitting a contact or project enquiry form, you agree to these terms.`,
      "Specific client engagements for Website Development, E-commerce Development, AI Business Automation, or Website Maintenance are additionally governed by a written Statement of Work (SOW) approved by both parties. Where a signed SOW differs from these general terms, the SOW controls.",
    ],
  },
  {
    id: "proposals",
    title: "02. INR estimates, proposals, and payment",
    paragraphs: [
      "Prices displayed on our Pricing page and Scope Estimator represent standard starting ranges in Indian Rupees (INR). Final fixed pricing, applicable taxes, and milestone schedules are confirmed in writing after administrator review of your requirements.",
      "Unless otherwise stated in a signed SOW, project engagements are invoiced 50% upon kickoff to reserve studio capacity and 50% upon staging sign-off prior to production launch. Monthly maintenance retainers are billed monthly and may be cancelled with 14 days written notice before the next billing date. Live payment processing is not activated on this website in the current phase.",
    ],
  },
  {
    id: "domain-hosting",
    title: "03. Domain, hosting, and asset ownership",
    paragraphs: [
      "Domain registration and third-party hosting subscriptions are separate from website development unless explicitly included in a signed SOW. Customers are encouraged to register domains under their own registrar accounts and retain full control over renewals.",
      "Existing customer domains can be connected to a Losewood-built website via DNS configuration without transferring domain ownership away from the customer.",
      "Custom source code and configured repository/hosting access transfer only as defined in the signed project agreement and upon settlement of final milestone invoices. Customers do not acquire ownership over third-party frameworks, licensed fonts, or internal studio reference tooling not included in the signed agreement.",
    ],
  },
  {
    id: "client-responsibilities",
    title: "04. Client materials and revisions",
    paragraphs: [
      "You confirm that logos, copy, product catalogs, brand assets, and third-party API credentials supplied to Losewood are properly licensed and authorized for use. Included revision rounds are specified per package (2 to 4 rounds) and apply during staging review.",
    ],
  },
  {
    id: "ai-and-third-party",
    title: "05. Third-party services and AI automation",
    paragraphs: [
      "Websites, storefronts, and AI workflows may integrate with third-party platforms such as Vercel, domain registrars, WhatsApp Business providers, payment gateways (in future phases), and commercial LLM APIs. Those third-party services operate under their own terms, uptime, and usage pricing.",
      "While Losewood implements typed schema validation and human-review safeguards, automated outputs should be reviewed appropriately for your business context before relying on them for commercial commitments.",
    ],
  },
  {
    id: "liability",
    title: "06. Warranties and limitation of liability",
    paragraphs: [
      "This public website is provided on an as-is basis. Losewood does not promise guaranteed search rankings, guaranteed sales volumes, or permanent uninterrupted uptime. For paid client projects, verified in-scope defects reported within 30 days of production launch are corrected at no extra charge.",
      "To the maximum extent permitted by applicable law, Losewood's aggregate liability relating to this website or a project engagement shall not exceed the fees actually paid by you to Losewood under the relevant agreement during the three months preceding the claim.",
    ],
  },
  {
    id: "contact-legal",
    title: "07. Contact regarding these terms",
    paragraphs: [
      `Questions about these Terms of Service or a project proposal can be directed to ${SITE.email}.`,
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <PageHeader
        index="08"
        eyebrow="Legal"
        title="Terms of Service"
        description="Plain-language terms covering website use, INR proposals, domain and code ownership boundaries, and project deliverables."
        meta={`Last updated: ${SITE.lastUpdatedLegal}`}
      />

      <section className="bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 text-[13px] leading-6 text-[var(--text-secondary)]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p>
              <span className="font-medium text-[var(--text-primary)]">
                Informational notice:
              </span>{" "}
              These Terms of Service are provided as general studio operating
              terms for losewood.store and do not constitute formal legal advice
              or attorney-reviewed counsel. Commercial engagements are finalized
              via written project agreements.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                <p className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                  Contents
                </p>
                <nav aria-label="Terms sections" className="mt-3 flex flex-col gap-2">
                  {SECTIONS.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-[13px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
                  Related:{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              {SECTIONS.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-8 last:border-b-0"
                >
                  <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {section.title}
                  </h2>
                  <div className="mt-3 max-w-[68ch] space-y-4 text-[15px] leading-7 text-[var(--text-secondary)]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
