"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, Utensils } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TASTING_JOURNEY } from "@/data/restaurant";
import { RESTAURANT_IMAGES } from "@/data/images";
import { EditorialReveal } from "./EditorialMotion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface ChefsTableSectionProps {
  onSelectChefsTable?: () => void;
}

export function ChefsTableSection({
  onSelectChefsTable,
}: ChefsTableSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const activeCourse = TASTING_JOURNEY[activeIndex] ?? TASTING_JOURNEY[0];
  const courseImage = RESTAURANT_IMAGES[activeCourse.imageKey];

  return (
    <section
      id="chefs-table"
      aria-labelledby="chefs-table-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#11100E] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>03</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>THE CHEF&apos;S TABLE</span>
              </div>
              <h2
                id="chefs-table-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px] lg:text-[56px]"
              >
                An Intimate Encounter With Culinary Artistry.
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.08}>
              <p className="text-[14px] leading-[1.7] text-[#C7BFB0] sm:text-[15px]">
                Seated directly beside the kitchen pass, this fictional
                five-course tasting progression explores seasonal textures,
                classic sauces, and tableside finishing. Presented as an
                editorial concept experience.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Interactive 5-Course Visual Tasting Journey */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 5-Course Timeline Selector */}
          <div className="space-y-3 lg:col-span-5">
            {TASTING_JOURNEY.map((course, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={course.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start gap-4 rounded-[12px] border p-5 text-left transition-[background-color,border-color] duration-200 ${
                    isSelected
                      ? "border-[#C5A46D]/60 bg-[#1A1815]"
                      : "border-[#F1EBDD]/10 bg-transparent hover:border-[#F1EBDD]/25 hover:bg-[#1A1815]/60"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-[15px] transition-colors ${
                      isSelected
                        ? "border-[#C5A46D] bg-[#C5A46D] text-[#11100E]"
                        : "border-[#F1EBDD]/20 text-[#C5A46D]"
                    }`}
                  >
                    {course.roman}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono tabular-nums text-[#989083]">
                        Course {course.index}
                      </span>
                      {isSelected && (
                        <span className="text-[11px] font-medium text-[#C5A46D]">
                          Active Course
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-[21px] font-normal text-[#F1EBDD]">
                      {course.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#C7BFB0]">
                      {course.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="pt-4">
              <a
                href="#reservations"
                onClick={() => onSelectChefsTable?.()}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#C5A46D] px-6 text-[14px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E]"
              >
                <span>Reserve Chef&apos;s Table Experience</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
              <p className="mt-2.5 text-center text-[12px] text-[#989083]">
                Concept Tasting · Pre-selects Chef&apos;s Table in our
                demonstration reservation form
              </p>
            </div>
          </div>

          {/* Right: Visual Stage & Behind-the-Scenes Detail */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[14px] border border-[#F1EBDD]/12 bg-[#1A1815]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#11100E]">
                <Image
                  key={activeCourse.index}
                  src={courseImage.src}
                  alt={courseImage.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-opacity duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1815] via-transparent to-[#11100E]/30"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="rounded-[6px] border border-[#F1EBDD]/15 bg-[#11100E]/80 px-3 py-1 font-mono text-[11px] tabular-nums text-[#C5A46D] backdrop-blur-sm">
                    COURSE {activeCourse.roman} · {activeCourse.index}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCourse.index}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  >
                    <h4 className="font-display text-[30px] font-normal text-[#F1EBDD] sm:text-[34px]">
                      {activeCourse.subtitle}
                    </h4>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#C7BFB0]">
                      {activeCourse.description}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#F1EBDD]/10 pt-6 sm:grid-cols-2">
                      <div className="rounded-[10px] border border-[#F1EBDD]/8 bg-[#11100E]/70 p-4">
                        <div className="flex items-center gap-2 text-[12px] font-medium text-[#C5A46D]">
                          <Utensils
                            className="h-4 w-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>Culinary Technique</span>
                        </div>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#F1EBDD]">
                          {activeCourse.technique}
                        </p>
                      </div>

                      <div className="rounded-[10px] border border-[#F1EBDD]/8 bg-[#11100E]/70 p-4">
                        <div className="flex items-center gap-2 text-[12px] font-medium text-[#C5A46D]">
                          <Sparkles
                            className="h-4 w-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>Pairing Concept</span>
                        </div>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#F1EBDD]">
                          {activeCourse.pairingConcept}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
