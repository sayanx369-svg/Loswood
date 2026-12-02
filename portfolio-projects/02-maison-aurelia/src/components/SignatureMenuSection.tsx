"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Info } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/restaurant";
import { RESTAURANT_IMAGES } from "@/data/images";
import { EditorialReveal } from "./EditorialMotion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function SignatureMenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">(
    "all"
  );
  const [selectedDishId, setSelectedDishId] = useState<string>(
    "midnight-wagyu-experience"
  );
  const reduced = useReducedMotion();

  const visibleItems = useMemo(() => {
    if (activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.categoryId === activeCategory);
  }, [activeCategory]);

  const selectedDish: MenuItem = useMemo(() => {
    return (
      MENU_ITEMS.find((item) => item.id === selectedDishId) ??
      visibleItems[0] ??
      MENU_ITEMS[0]
    );
  }, [selectedDishId, visibleItems]);

  const activeCategoryMeta = useMemo(() => {
    if (activeCategory === "all") {
      return {
        label: "Complete Repertoire",
        subtitle:
          "Twenty fictional concept selections across five seasonal courses and pours",
      };
    }
    return (
      MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0]
    );
  }, [activeCategory]);

  const dishImage = RESTAURANT_IMAGES[selectedDish.imageKey];

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#1A1815] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>02</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>THE SIGNATURE MENU</span>
              </div>
              <h2
                id="menu-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px] lg:text-[56px]"
              >
                Seasonal European Gastronomy
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.08}>
              <p className="text-[14px] leading-[1.7] text-[#C7BFB0] sm:text-[15px]">
                Select any category to filter the menu or click a dish to
                inspect its culinary notes. All dishes and INR prices are
                fictional concept content.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#F1EBDD]/10 pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`relative shrink-0 rounded-[8px] px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
              activeCategory === "all"
                ? "text-[#11100E]"
                : "border border-[#F1EBDD]/12 bg-[#11100E]/60 text-[#C7BFB0] hover:border-[#C5A46D]/40 hover:text-[#F1EBDD]"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId={reduced ? undefined : "menu-category-pill"}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="absolute inset-0 rounded-[8px] bg-[#C5A46D]"
              />
            )}
            <span className="relative z-10">All Courses (20)</span>
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category.id);
                  const firstInCat = MENU_ITEMS.find(
                    (i) => i.categoryId === category.id
                  );
                  if (firstInCat) setSelectedDishId(firstInCat.id);
                }}
                className={`relative shrink-0 rounded-[8px] px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#11100E]"
                    : "border border-[#F1EBDD]/12 bg-[#11100E]/60 text-[#C7BFB0] hover:border-[#C5A46D]/40 hover:text-[#F1EBDD]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduced ? undefined : "menu-category-pill"}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-[8px] bg-[#C5A46D]"
                  />
                )}
                <span className="relative z-10">
                  {category.code}. {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Menu Split: Interactive List + Sticky Visual Dish Preview */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Filtered Menu Items */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[26px] font-normal text-[#F1EBDD]">
                {activeCategoryMeta.label}
              </h3>
              <p className="text-[13px] text-[#989083]">
                {activeCategoryMeta.subtitle}
              </p>
            </div>

            <AnimatePresence mode="sync">
              <motion.div
                key={activeCategory}
                initial={reduced ? { opacity: 1 } : { opacity: 0.2, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="space-y-3"
              >
                {visibleItems.map((item) => {
                  const isSelected = selectedDish.id === item.id;
                  const categoryLabel =
                    MENU_CATEGORIES.find((c) => c.id === item.categoryId)?.label ??
                    "";

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDishId(item.id)}
                      aria-pressed={isSelected}
                      className={`group w-full rounded-[12px] border p-5 text-left transition-[background-color,border-color] duration-200 ${
                        isSelected
                          ? "border-[#C5A46D]/60 bg-[#24211C]"
                          : "border-[#F1EBDD]/10 bg-[#11100E]/65 hover:border-[#F1EBDD]/25 hover:bg-[#11100E]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-display text-[21px] font-normal text-[#F1EBDD] transition-colors group-hover:text-[#FFFFFF] sm:text-[23px]">
                              {item.name}
                            </span>
                            {item.featured && (
                              <span className="rounded-[4px] border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-2 py-0.5 text-[11px] font-medium text-[#C5A46D]">
                                House Highlight
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#C7BFB0]">
                            {item.description}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11.5px] text-[#989083]">
                            <span>{categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#C5A46D]/90">
                              {item.compositionTag}
                            </span>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="font-display text-[22px] font-normal tabular-nums text-[#C5A46D]">
                            {item.priceFormatted}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Spotlight Culinary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-5">
              <div className="overflow-hidden rounded-[14px] border border-[#F1EBDD]/12 bg-[#11100E]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11100E]">
                  <Image
                    key={selectedDish.id}
                    src={dishImage.src}
                    alt={dishImage.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-opacity duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-transparent to-transparent"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11.5px] font-medium tracking-[0.14em] text-[#C5A46D]">
                      SELECTED COURSE STUDY
                    </span>
                    <span className="font-display text-[24px] tabular-nums text-[#F1EBDD]">
                      {selectedDish.priceFormatted}
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-[28px] font-normal leading-tight text-[#F1EBDD]">
                    {selectedDish.name}
                  </h4>

                  <p className="mt-3 text-[14px] leading-[1.7] text-[#C7BFB0]">
                    {selectedDish.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F1EBDD]/10 pt-4 text-[12px] text-[#989083]">
                    <span>Culinary Profile: {selectedDish.compositionTag}</span>
                    <a
                      href="#reservations"
                      className="font-medium text-[#C5A46D] hover:underline"
                    >
                      Request Seating →
                    </a>
                  </div>
                </div>
              </div>

              {/* Honest Dietary & Concept Disclaimer */}
              <div className="flex items-start gap-3 rounded-[12px] border border-[#F1EBDD]/10 bg-[#11100E]/80 p-4 text-[12.5px] leading-[1.6] text-[#989083]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p>
                  All menu selections and INR figures represent fictional
                  portfolio concept data. Culinary labels reflect dish concept
                  composition only; allergen-free guarantees are intentionally
                  omitted without verified kitchen ingredient logs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
