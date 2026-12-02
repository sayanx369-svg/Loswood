"use client";

import { useState } from "react";
import { BRAND, MENU_CATEGORIES, NAV_LINKS } from "@/data/restaurant";
import { BrandMark } from "./BrandMark";

const SOCIAL_PLACEHOLDERS = [
  { id: "instagram", label: "Instagram (Concept Placeholder)" },
  { id: "journal", label: "Culinary Journal (Concept Placeholder)" },
  { id: "guide", label: "City Guide Listing (Concept Placeholder)" },
] as const;

export function FooterSection() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="border-t border-[#F1EBDD]/12 bg-[#0B0A09] text-[#C7BFB0]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Reservation CTA */}
          <div className="lg:col-span-4">
            <BrandMark />
            <p className="mt-5 max-w-[340px] text-[14px] leading-[1.7] text-[#989083]">
              Contemporary European fine dining concept crafted for Kolkata,
              West Bengal, India—uniting seasonal provenance, architecture, and
              candlelit hospitality.
            </p>
            <div className="mt-6">
              <a
                href="#reservations"
                className="inline-flex h-11 items-center rounded-[8px] bg-[#C5A46D] px-5 text-[13.5px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E]"
              >
                Reserve Your Experience
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-[#C5A46D]">
              NAVIGATION
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#C7BFB0] transition-colors hover:text-[#F1EBDD]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-[#C5A46D]">
              THE MENU
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {MENU_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#menu"
                    className="text-[#C7BFB0] transition-colors hover:text-[#F1EBDD]"
                  >
                    {cat.code}. {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours, Contact & Social Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-[#C5A46D]">
              HOURS &amp; CONTACT
            </h3>
            <div className="mt-4 space-y-2 text-[13.5px]">
              <p className="text-[#F1EBDD]">{BRAND.hours.days}</p>
              <p className="tabular-nums text-[#989083]">
                {BRAND.hours.lunch} · {BRAND.hours.dinner}
              </p>
              <p className="text-[#C5A46D]/90">{BRAND.hours.closed}</p>
              <p className="pt-2 text-[12.5px] text-[#989083]">
                {BRAND.placeholderContact.addressLabel}
              </p>
              <p className="text-[12.5px] text-[#989083]">
                {BRAND.placeholderContact.emailLabel}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-[11.5px] font-medium tracking-[0.1em] text-[#989083]">
                SOCIAL PLACEHOLDERS
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SOCIAL_PLACEHOLDERS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        `${s.label}: Visual placeholder only — no external social account is linked to this concept showcase.`
                      )
                    }
                    className="rounded-[6px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3 py-1.5 text-[11.5px] text-[#C7BFB0] transition-colors hover:border-[#C5A46D]/60 hover:text-[#F1EBDD]"
                  >
                    {s.id.charAt(0).toUpperCase() + s.id.slice(1)}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p
                  role="status"
                  className="mt-2.5 text-[11.5px] leading-relaxed text-[#C5A46D]"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Concept Disclaimer */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#F1EBDD]/10 pt-8 text-[12px] text-[#989083] md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="text-[#F1EBDD]">
              © 2026 Maison Aurelia Concept · {BRAND.agencyCredit}
            </p>
            <p className="max-w-2xl text-[11.5px] text-[#989083]">
              {BRAND.conceptNotice}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[11.5px] text-[#C5A46D]">
            PORTFOLIO PROJECT 02 · LOSEWOOD
          </p>
        </div>
      </div>
    </footer>
  );
}
