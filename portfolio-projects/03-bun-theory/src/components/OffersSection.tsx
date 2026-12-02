"use client";

import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { OFFER_BUNDLES } from "@/lib/menu-data";
import { formatINR } from "@/lib/order-utils";
import { DietaryBadge } from "./BrandMarks";
import { useCart } from "./CartProvider";
import { ScrollReveal } from "./EditorialMotion";

export function OffersSection() {
  const { addOfferBundle } = useCart();

  return (
    <section
      id="offers"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Promotional Bundles · Demonstration Content
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              THEORY COMBOS &amp; OFFERS
            </h2>
            <p className="mt-2.5 max-w-[38rem] text-[15px] leading-[1.6] text-[#A6A6A6]">
              Fictional demonstration bundle pricing showcasing multi-item cart
              discounts. Add any combo directly to test cart calculations.
            </p>
          </div>

          <div className="rounded-lg border border-[rgba(245,240,230,0.12)] bg-[#151515] px-3.5 py-2 font-mono text-[12px] text-[#C9C3B8]">
            Demo Promo Codes:{" "}
            <span className="text-[#FFD447]">THEORY10</span> ·{" "}
            <span className="text-[#FFD447]">SILIGURI50</span> ·{" "}
            <span className="text-[#FFD447]">BUNSTACK</span>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFER_BUNDLES.map((bundle, idx) => {
            const savings = bundle.originalPrice - bundle.bundlePrice;
            return (
              <ScrollReveal
                key={bundle.id}
                delay={idx * 0.06}
                className="flex flex-col overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#151515]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0B]">
                  <Image
                    src={bundle.image}
                    alt={bundle.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/30 to-transparent"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B]/90 px-2.5 py-1">
                    <DietaryBadge dietary={bundle.dietary} />
                    <span className="font-mono text-[11px] text-[#FFD447]">
                      {bundle.badge}
                    </span>
                  </div>
                  <div className="absolute right-4 top-4 rounded-md bg-[#E94B35] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F5F0E6] tabular-nums">
                    Save {formatINR(savings)}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[24px] font-bold text-[#F5F0E6]">
                      {bundle.name}
                    </h3>
                    <div className="text-right">
                      <span className="mr-2 font-mono text-[13px] text-[#A6A6A6] line-through tabular-nums">
                        {formatINR(bundle.originalPrice)}
                      </span>
                      <span className="font-mono text-[20px] font-bold text-[#FFD447] tabular-nums">
                        {formatINR(bundle.bundlePrice)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.55] text-[#A6A6A6]">
                    {bundle.subtitle}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-[rgba(245,240,230,0.08)] pt-4 text-[13px] text-[#C9C3B8]">
                    {bundle.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD447]"
                          strokeWidth={2}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => addOfferBundle(bundle)}
                    className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FFD447] px-5 text-[14px] font-semibold text-[#0B0B0B] transition-colors duration-150 hover:bg-[#FFE070] active:scale-[0.98]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                    <span>Add Combo · {formatINR(bundle.bundlePrice)}</span>
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
