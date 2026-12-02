"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import type {
  MenuCategory,
  MenuItem,
  QuickCustomizationOption,
} from "@/lib/cart-types";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";
import { formatINR } from "@/lib/order-utils";
import { DietaryBadge } from "./BrandMarks";
import { useCart } from "./CartProvider";
import { EDITORIAL_EASE, ScrollReveal } from "./EditorialMotion";

function MenuCard({ item }: { item: MenuItem }) {
  const { addMenuItem } = useCart();
  const [showCustomize, setShowCustomize] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  const selectedOptions = useMemo<QuickCustomizationOption[]>(() => {
    if (!item.quickOptions) return [];
    return item.quickOptions.filter((opt) => selectedIds.includes(opt.id));
  }, [item.quickOptions, selectedIds]);

  const finalPrice = useMemo(
    () =>
      item.price +
      selectedOptions.reduce((sum, opt) => sum + opt.priceDelta, 0),
    [item.price, selectedOptions]
  );

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    addMenuItem(item, selectedOptions);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.09)] bg-[#151515] transition-colors duration-200 hover:border-[rgba(255,212,71,0.34)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-70"
        />

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B]/85 px-2.5 py-1 backdrop-blur-sm">
          <DietaryBadge dietary={item.dietary} />
          <span className="font-mono text-[11px] text-[#C9C3B8]">
            {item.category}
          </span>
        </div>

        {item.tag && (
          <div className="absolute right-3 top-3 rounded-md bg-[#FFD447] px-2.5 py-1 text-[11px] font-semibold text-[#0B0B0B]">
            {item.tag}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] text-[#A6A6A6]">
              {item.index} · {item.prepMinutes} min
            </span>
            <h3 className="mt-0.5 text-[18px] font-semibold leading-snug text-[#F5F0E6]">
              {item.name}
            </h3>
          </div>
          <span className="font-mono text-[17px] font-medium text-[#FFD447] tabular-nums">
            {formatINR(item.price)}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-[14px] leading-[1.55] text-[#A6A6A6]">
          {item.description}
        </p>

        {item.quickOptions && item.quickOptions.length > 0 && (
          <div className="mt-4 border-t border-[rgba(245,240,230,0.08)] pt-3">
            <button
              type="button"
              onClick={() => setShowCustomize((v) => !v)}
              aria-expanded={showCustomize}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#C9C3B8] transition-colors hover:text-[#FFD447]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                {showCustomize
                  ? "Hide options"
                  : selectedOptions.length > 0
                  ? `${selectedOptions.length} option${
                      selectedOptions.length > 1 ? "s" : ""
                    } selected`
                  : "Customize item"}
              </span>
            </button>

            {showCustomize && (
              <div className="mt-2.5 flex flex-col gap-1.5 rounded-lg border border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] p-2.5">
                {item.quickOptions.map((opt) => {
                  const checked = selectedIds.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className="flex cursor-pointer items-center justify-between gap-2 rounded px-1.5 py-1 text-[12px] text-[#C9C3B8] hover:bg-[#1D1C19]"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOption(opt.id)}
                          className="h-3.5 w-3.5 accent-[#FFD447]"
                        />
                        <span>{opt.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#A6A6A6] tabular-nums">
                        {opt.priceDelta > 0 ? `+${formatINR(opt.priceDelta)}` : "Free"}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg text-[14px] font-semibold transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD447] ${
            justAdded
              ? "bg-[#4CC38A] text-[#0B0B0B]"
              : "bg-[#FFD447] text-[#0B0B0B] hover:bg-[#FFE070]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2} />
              <span>Added · {formatINR(finalPrice)}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" strokeWidth={2} />
              <span>Add to Cart · {formatINR(finalPrice)}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const signatureBurgers = filteredItems.filter((i) => i.isSignatureBurger);
  const sidesAndDrinks = filteredItems.filter((i) => !i.isSignatureBurger);

  return (
    <section
      id="menu"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              The Menu · Demonstration Catalog
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              SIGNATURE BURGERS, SIDES &amp; DRINKS
            </h2>
            <p className="mt-3 max-w-[38rem] text-[15px] leading-[1.6] text-[#A6A6A6]">
              All menu items, beef-style chef patties, and INR prices are
              fictional demonstration content for the Bun Theory concept.
            </p>
          </div>

          <div className="w-full lg:w-[320px]">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A6A6A6]"
                strokeWidth={1.5}
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, sides, drinks"
                className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#151515] pl-10 pr-9 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6] focus:border-[#FFD447] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 rounded p-1 text-[#A6A6A6] hover:text-[#F5F0E6]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[rgba(245,240,230,0.08)] py-4">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative h-10 rounded-lg px-4 text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[#0B0B0B]"
                      : "border border-[rgba(245,240,230,0.12)] bg-[#151515] text-[#C9C3B8] hover:border-[rgba(245,240,230,0.28)] hover:text-[#F5F0E6]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-lg bg-[#FFD447]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[12px] text-[#A6A6A6] tabular-nums">
            Showing {filteredItems.length} of {MENU_ITEMS.length} items
          </p>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#151515] px-6 py-14 text-center">
            <p className="text-[18px] font-semibold text-[#F5F0E6]">
              No menu items match &ldquo;{searchQuery}&rdquo; in {activeCategory}
            </p>
            <p className="mt-2 text-[14px] text-[#A6A6A6]">
              Clear your search filter or switch back to All to inspect the full
              menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#FFD447] px-5 text-[14px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {signatureBurgers.length > 0 && (
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#F5F0E6]">
                    Signature Burgers
                  </h3>
                  <span className="font-mono text-[12px] text-[#A6A6A6] tabular-nums">
                    {signatureBurgers.length} builds
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {signatureBurgers.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {sidesAndDrinks.length > 0 && (
              <div id="sides-drinks">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#F5F0E6]">
                    Sides &amp; Drinks
                  </h3>
                  <span className="font-mono text-[12px] text-[#A6A6A6] tabular-nums">
                    {sidesAndDrinks.length} pairings
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {sidesAndDrinks.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
