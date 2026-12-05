import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Comprehensive Privacy Policy explaining how Losewood Digital Agency collects, processes, stores, and protects client, visitor, and project data on losewood.store.",
};

const SECTIONS = [
  {
    id: "overview",
    title: "01. Overview & Scope",
    paragraphs: [
      `Losewood Digital Agency ("Losewood", "we", "our", or "us") operates ${SITE.hostname} to showcase our web development, e-commerce storefront, and AI workflow automation services, and to allow prospective and active clients to request quotes, schedule consultations, and manage digital projects.`,
      "This Privacy Policy explains what personal and business information we collect, why we collect it, how we process and secure it, who we share it with when delivering hosting or technical infrastructure, and what rights you have under applicable data protection laws, including India's Digital Personal Data Protection Act (DPDPA).",
      "By browsing losewood.store, submitting an enquiry or quote form, or engaging Losewood for a website or automation project, you acknowledge the practices described in this policy.",
    ],
  },
  {
    id: "collection",
    title: "02. Information We Collect",
    paragraphs: [
      "Contact & Quote Enquiries: When you submit our Contact form or Start a Project / Quote Estimator, we collect the details you voluntarily provide—such as your full name, business or brand name, email address, phone or WhatsApp number, existing website URL, selected service package, desired page count, budget range, timeline, and project summary.",
      "Client Project & Handover Assets: When you become a Losewood client, we may collect brand guidelines, logos, product catalogs, menu items, domain registrar details, GST/billing information for invoicing, and authorized API credentials or environment variables strictly required to deploy your website or automation.",
      "Technical & Security Metadata: Our hosting and edge infrastructure (Vercel) automatically processes standard server logs—including IP address, browser user agent, referring URL, device type, and request timestamps—strictly for DDoS mitigation, spam protection, rate limiting, and reliable page delivery.",
    ],
  },
  {
    id: "usage",
    title: "03. How We Use Your Information",
    paragraphs: [
      "We use submitted enquiry data solely to evaluate your project requirements, prepare an accurate Statement of Work (SOW) or price estimate, communicate with you regarding your enquiry, and deliver agreed website, e-commerce, or automation services.",
      "For active clients, we use project assets and technical configurations exclusively to build, test, stage, deploy, and maintain your website or workflow. We never sell, rent, lease, or trade your personal contact details, client lists, or business data to third-party data brokers or advertising networks.",
      "We do not send unsolicited bulk marketing newsletters unless you have explicitly opted in or requested ongoing updates.",
    ],
  },
  {
    id: "cookies",
    title: "04. Cookies, Local Storage & Analytics",
    paragraphs: [
      "Losewood does not run invasive cross-site advertising pixels, third-party behavioral ad trackers, or retargeting cookies on losewood.store.",
      "Essential browser storage (such as localStorage or session cookies) may be used strictly for functional features—for example, preserving interactive demo cart state, remembering UI preferences, or securing authenticated admin/client portal sessions.",
      "Where privacy-friendly performance monitoring is enabled, metrics are aggregated to measure page load speed and Core Web Vitals without building personal advertising profiles.",
    ],
  },
  {
    id: "third-party",
    title: "05. Third-Party Infrastructure & Sub-Processors",
    paragraphs: [
      "To deliver fast, reliable, and modern web software, Losewood relies on trusted infrastructure providers. Depending on your project scope, data may be processed by:",
      "• Vercel Inc. — Frontend hosting, edge caching, serverless API execution, and preview deployments.\n• Supabase Inc. — Managed PostgreSQL database, Row-Level Security (RLS), and authentication services.\n• Google Cloud / Gemini API — Server-side AI classification or draft generation when AI automation features are explicitly enabled.\n• Payment Gateways (e.g., Razorpay) — When online payments are activated for an engagement or client storefront, payment card/UPI details are processed directly by the PCI-DSS compliant gateway and are never stored on Losewood servers.",
      "Clients retain direct ownership of their own domain registrars, Vercel accounts, and paid third-party API keys wherever agreed in the Statement of Work.",
    ],
  },
  {
    id: "ai-automation",
    title: "06. AI & Workflow Automation Data Handling",
    paragraphs: [
      "When Losewood builds AI-assisted enquiry triage or workflow automations, all API keys remain strictly server-side and are never exposed in client-side browser code.",
      "Enquiry payloads sent to AI models for structured classification or draft replies are processed with strict schema validation and human-in-the-loop approval gates where configured. We do not use private client business data to train public foundation models.",
    ],
  },
  {
    id: "retention",
    title: "07. Data Retention & Security Measures",
    paragraphs: [
      "We retain enquiry records, proposals, and project correspondence only for as long as necessary to respond to your request, fulfill active development or maintenance contracts, resolve disputes, and satisfy statutory accounting and tax obligations.",
      "All traffic to losewood.store is encrypted in transit via HTTPS/TLS. Backend endpoints implement input validation, honeypot spam traps, and IP-based rate limiting. Database tables use PostgreSQL Row-Level Security (RLS) so customers can never access another customer's private records.",
    ],
  },
  {
    id: "rights",
    title: "08. Your Privacy Rights",
    paragraphs: [
      "You have the right to request access to the personal information Losewood holds about you, ask for corrections to inaccurate details, withdraw consent for optional communications, or request deletion of your enquiry records (subject to legal and invoicing retention requirements).",
      `To exercise any of these rights, email us at ${SITE.email}. We verify your identity and respond to all privacy requests within 5 business days.`,
    ],
  },
  {
    id: "updates",
    title: "09. Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically as we introduce new client portal features, payment integrations, or legal compliance updates. The 'Last updated' date at the top of this page reflects the most recent revision.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        index="09"
        eyebrow="Legal"
        title="Privacy Policy"
        description="Comprehensive explanation of how Losewood Digital Agency collects, processes, secures, and respects your personal and business data."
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
                Transparency notice:
              </span>{" "}
              This Privacy Policy outlines Losewood&apos;s data protection
              practices for website visitors, enquiry submissions, and client
              builds on {SITE.hostname}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                <p className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                  Contents
                </p>
                <nav aria-label="Privacy sections" className="mt-3 flex flex-col gap-2">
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
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              {SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-8 last:border-b-0"
                >
                  <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-4 text-[15px] leading-7 text-[var(--text-secondary)]">
                    {section.paragraphs.map((p) => (
                      <p key={p} className="whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                <h2 className="text-[17px] font-semibold text-[var(--text-primary)]">
                  Questions about your data?
                </h2>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                  Write directly to{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-medium text-[var(--accent)] underline underline-offset-4"
                  >
                    {SITE.email}
                  </a>{" "}
                  or review our{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Terms of Service
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
