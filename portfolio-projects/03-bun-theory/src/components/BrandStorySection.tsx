"use client";

import Image from "next/image";
import { ChefHat, Flame, Layers, Sparkles } from "lucide-react";
import { ScrollReveal } from "./EditorialMotion";

const PILLARS = [
  {
    index: "01",
    title: "Freshly Prepared Ingredients",
    body: "Crisp greens, hand-sliced pickles, and patties prepped fresh for service rather than sitting under heat lamps.",
    icon: Flame,
  },
  {
    index: "02",
    title: "Balanced Flavour Equations",
    body: "Rich caramelized crust against bright house acidity, gentle smoke, and crunch built into every single layer.",
    icon: Layers,
  },
  {
    index: "03",
    title: "House Buns & Sauces",
    body: "Soft butter-toasted brioche crowns paired with signature yellow burger sauce, truffle aioli, and chili-garlic glaze.",
    icon: ChefHat,
  },
  {
    index: "04",
    title: "Crafted for Gourmet Cravings",
    body: "Street-food energy elevated with careful kitchen timing, heat-retaining packaging, and bold customization.",
    icon: Sparkles,
  },
] as const;

export function BrandStorySection() {
  return (
    <section
      id="story"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#151515] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <ScrollReveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B]">
            <Image
              src="/images/story-craft.jpg"
              alt="Fresh gourmet burger preparation in the Bun Theory kitchen"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 border-t border-[rgba(245,240,230,0.18)] pt-3">
              <p className="font-mono text-[11px] text-[#FFD447]">
                Kitchen Philosophy · Siliguri Concept
              </p>
              <p className="mt-1 text-[14px] text-[#F5F0E6]">
                Toasted buns, seared crust, zero shortcuts.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="lg:col-span-7">
          <ScrollReveal>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Our Story · Brand Philosophy
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F5F0E6]">
              WE DON&apos;T DO ORDINARY.
            </h2>
            <p className="mt-4 max-w-[38rem] text-[16px] leading-[1.65] text-[#C9C3B8]">
              Bun Theory started as a simple studio obsession: treat the humble
              burger like an exact culinary equation. Instead of oversized
              gimmicks, every build focuses on bun structure, crust caramelization,
              melted cheese pull, and clean contrast.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.index}
                  delay={0.05 * idx}
                  className="rounded-xl border border-[rgba(245,240,230,0.09)] bg-[#0B0B0B] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#A6A6A6]">
                      {pillar.index}
                    </span>
                    <Icon className="h-4 w-4 text-[#FFD447]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-3 text-[16px] font-semibold text-[#F5F0E6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#A6A6A6]">
                    {pillar.body}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
