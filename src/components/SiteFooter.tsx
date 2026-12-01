import Link from "next/link";
import { Mail, ArrowUpRight, MessageSquare } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { FOOTER_COLUMNS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-raised)]/65">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark variant="horizontal" tone="light" showSubtitle />
            <p className="mt-4 max-w-sm text-[14px] leading-6 text-[var(--text-secondary)]">
              {SITE.description}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-[14px]">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex w-fit items-center gap-2 font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-[4px]"
              >
                <Mail className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
                {SITE.email}
              </a>

              {SITE.whatsappHref && (
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  <MessageSquare className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                  WhatsApp Studio Enquiry
                </a>
              )}

              {SITE.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {SITE.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[12px] text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--accent)]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}

              <p className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {SITE.availability} · {SITE.responseWindow}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                01 · Studio
              </h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.studio.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-[4px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                02 · Enquiries
              </h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.enquiries.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-[4px]"
                    >
                      {item.label}
                      {item.href === "/quote" && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                03 · Legal
              </h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-[4px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE.name} ({SITE.hostname}) · Packages priced in INR (₹)
          </p>
          <p className="font-mono text-[12px]">
            Built with Next.js App Router, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
