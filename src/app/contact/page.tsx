import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, ArrowRight, Check, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BrandMark } from "@/components/BrandMark";
import { ContactForm } from "@/components/ContactForm";
import { SocialConnectShowcase } from "@/components/SocialConnectShowcase";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Losewood for website development, e-commerce storefronts, INR package questions, or practical AI automation enquiries.",
};

const ENQUIRY_CHECKLIST = [
  "Your business type and what customers should do on your website",
  "Rough number of pages or products you need online",
  "Whether you need WhatsApp enquiry links, Google Maps, or booking flows",
  "If you already own a domain or need guidance registering one",
] as const;

const AFTER_SUBMIT_STEPS = [
  {
    step: "01",
    title: "Instant reference & intake check",
    detail:
      "You receive a unique reference number immediately on submission so your enquiry is never lost.",
  },
  {
    step: "02",
    title: "Personal studio reply",
    detail: `We review your message and respond by email ${SITE.responseWindow.toLowerCase()} with clear follow-up questions.`,
  },
  {
    step: "03",
    title: "Focused scope discussion",
    detail:
      "We align on features, timeline, and domain/hosting ownership via email or scheduled call before sending a written proposal.",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="06"
        eyebrow="Contact Losewood"
        title="Start a conversation"
        description="Have questions about a package, domain ownership, or technical fit? Send a message directly or use our INR custom estimator for full project scoping."
        meta={`Response target: ${SITE.responseWindow}`}
      />

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <BrandMark variant="horizontal" tone="light" showSubtitle href={null} />

              <div className="mt-6 space-y-5 border-t border-[var(--border-hairline)] pt-5">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Business email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Response target
                    </p>
                    <p className="text-[15px] font-medium text-[var(--text-primary)]">
                      {SITE.responseWindow}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                      {SITE.availability}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Instagram &amp; WhatsApp Business
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <a
                        href={SITE.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-1 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        Instagram ({SITE.instagramHandle})
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                      <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        WhatsApp · {SITE.whatsappStatus}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-5 text-[var(--text-secondary)]">
                      Follow or message{" "}
                      <a
                        href={SITE.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                      >
                        {SITE.instagramHandle}
                      </a>{" "}
                      on Instagram while our WhatsApp Business desk prepares to launch.
                    </p>
                    {SITE.socialLinks.filter((s) => s.label !== "Instagram").length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-3">
                        {SITE.socialLinks
                          .filter((s) => s.label !== "Instagram")
                          .map((social) => (
                            <a
                              key={social.label}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[12px] text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                            >
                              {social.label}
                            </a>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="text-[16px] font-semibold text-[var(--text-primary)]">
                What to include in your enquiry
              </h2>
              <ul className="mt-4 space-y-2.5">
                {ENQUIRY_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] leading-6 text-[var(--text-secondary)]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 p-6">
              <h2 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Want an instant INR scope estimate
              </h2>
              <p className="mt-1.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                Select your package, page count, and add-ons on our interactive
                project estimator.
              </p>
              <Link
                href="/quote"
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                Open Start a Project
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <ContactForm />

            <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                What happens after you submit
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {AFTER_SUBMIT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4"
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                      {item.step}
                    </span>
                    <h3 className="mt-1.5 text-[14px] font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/55 py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SocialConnectShowcase heading="Connect via Instagram or upcoming WhatsApp Business" />
        </div>
      </section>
    </>
  );
}
