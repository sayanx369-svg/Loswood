"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from "@/lib/cafe-data";
import { RevealBlock, TiltCard3D } from "./MotionPrimitives";

type CategoryFilter = "All" | MenuCategory;

export function InteractiveMenuSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const visibleItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#17120F] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
              03 · Curated Menu
            </p>
            <h2 className="mt-4 font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[50px]">
              Poured &amp; baked fresh daily
            </h2>
          </div>
          <p className="font-mono text-[12px] text-[#B9A895] tabular-nums">
            Showing {visibleItems.length} of {MENU_ITEMS.length} offerings · Prices in INR (₹)
          </p>
        </RevealBlock>

        {/* Functional Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter menu by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {(["All", ...MENU_CATEGORIES] as const).map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex h-10 items-center rounded-full px-5 text-[13px] font-medium transition-[background-color,color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B52] ${
                  isActive
                    ? "bg-[#C68B52] text-[#17120F]"
                    : "border border-[#F4E9DA]/16 bg-[#291C16]/60 text-[#F4E9DA]/85 hover:border-[#C68B52]/50 hover:text-[#F4E9DA]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Product Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <TiltCard3D key={item.id} maxTilt={3.5}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#F4E9DA]/12 bg-[#291C16]/55 transition-colors duration-300 hover:border-[#C68B52]/50 hover:bg-[#291C16]/90">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#17120F]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#17120F]/90 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B9A895]">
                      {item.category}
                    </span>
                    {item.featured && (
                      <span className="rounded-full border border-[#C68B52]/50 bg-[#17120F]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#C68B52]">
                        House Favorite
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-[25px] leading-snug text-[#F4E9DA]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-mono text-[18px] font-medium tabular-nums text-[#C68B52]">
                        ₹{item.priceInr}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14px] leading-6 text-[#B9A895]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#F4E9DA]/10 pt-3 font-mono text-[11px] text-[#B9A895]/80">
                    {item.servingNote}
                  </p>
                </div>
              </article>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
