import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Losewood collects, uses, and protects enquiry information submitted through losewood.store.",
};

const SECTIONS = [
  {
    id: "collection",
    title: "01. Information we collect",
    paragraphs: [
      `We collect only the information you voluntarily submit through our Contact form or Start a Project / Quote Estimator on ${SITE.hostname}—including your name, email address, optional business name, optional website URL, selected package, scope choices, and project notes.`,
      "Our hosting infrastructure (Vercel) processes standard request metadata—such as IP address, browser user agent, and timestamps—for security, spam protection, rate limiting, and reliable delivery.",
    ],
  },
  {
    id: "usage",
    title: "02. How we use your information",
    paragraphs: [
      "Submitted enquiry details are used strictly to respond to your message, prepare your requested project proposal, or deliver agreed services. We never sell, rent, or trade your personal contact details to third-party brokers or marketing lists.",
      "We do not send unsolicited bulk marketing emails unless you explicitly ask to receive updates.",
    ],
  },
  {
    id: "cookies",
    title: "03. Cookies and analytics",
    paragraphs: [
      "This public website does not run invasive cross-site advertising trackers or behavioral ad cookies. Essential technical storage or request headers are used solely for secure delivery, accessibility, and form spam protection.",
    ],
  },
  {
    id: "retention",
    title: "04. Data retention and security",
    paragraphs: [
      "We retain project and contact correspondence only for as long as necessary to handle your enquiry, complete active engagements, or meet legal and invoicing obligations. All traffic to losewood.store is encrypted via HTTPS/TLS.",
    ],
  },
  {
    id: "rights",
    title: "05. Access, correction, and deletion",
    paragraphs: [
      `You may request access to, correction of, or deletion of personal contact details you have submitted to Losewood at any time by writing to ${SITE.email}. We handle privacy requests within 5 business days.`,
    ],
  },
  {
    id: "changes",
    title: "06. Future phase updates",
    paragraphs: [
      "When client-portal authentication, CRM storage, or payment gateway integrations are introduced in a later approved phase, this Privacy Policy will be updated accordingly before those features go live.",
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
        description="Clear explanation of what enquiry data Losewood collects, why it is collected, and how you can request updates or deletion."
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
              This Privacy Policy describes Losewood&apos;s current data
              handling practices on losewood.store and is provided for
              transparency rather than as formal legal advice.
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
                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
                  Related:{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Terms of Service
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
