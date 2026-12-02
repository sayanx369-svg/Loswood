"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GALLERY_ITEMS } from "@/data/restaurant";
import { RESTAURANT_IMAGES } from "@/data/images";
import { EditorialReveal } from "./EditorialMotion";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const activeItem =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] ?? null : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#1A1815] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>06</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>VISUAL GALLERY</span>
              </div>
              <h2
                id="gallery-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px] lg:text-[56px]"
              >
                Light, Craft &amp; Quiet Architecture
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.08}>
              <p className="text-[14px] leading-[1.7] text-[#C7BFB0] sm:text-[15px]">
                Studies in candlelit dining rooms, stoneware plating, patisserie
                precision, and walnut millwork. Select any frame to inspect in
                the lightbox.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => {
            const img = RESTAURANT_IMAGES[item.imageKey];
            const spanClass =
              idx === 0
                ? "lg:col-span-8 aspect-[16/10]"
                : idx === 1
                  ? "lg:col-span-4 aspect-[4/3] lg:aspect-auto"
                  : idx === 2
                    ? "lg:col-span-4 lg:row-span-2 aspect-[3/4] lg:aspect-auto"
                    : idx === 3
                      ? "lg:col-span-8 aspect-[16/9]"
                      : idx === 4 || idx === 5
                        ? "lg:col-span-4 aspect-[4/3]"
                        : idx === 6
                          ? "lg:col-span-6 aspect-[16/10]"
                          : "lg:col-span-3 aspect-[4/3] sm:aspect-square";

            return (
              <EditorialReveal
                key={item.id}
                delay={Math.min(idx * 0.04, 0.2)}
                className={spanClass}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="group relative h-full min-h-[240px] w-full overflow-hidden rounded-[12px] border border-[#F1EBDD]/10 bg-[#11100E] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11100E]/90 via-[#11100E]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F1EBDD]/20 bg-[#11100E]/70 text-[#F1EBDD] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[11px] font-medium tracking-[0.14em] text-[#C5A46D]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-display text-[22px] font-normal text-[#F1EBDD]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#11100E]/94 p-4 backdrop-blur-md sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-[16px] border border-[#F1EBDD]/15 bg-[#1A1815]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#F1EBDD]/10 px-5 py-3.5">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.14em] text-[#C5A46D]">
                    {activeItem.category} ·{" "}
                    <span className="tabular-nums">
                      0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
                    </span>
                  </span>
                  <h3 className="font-display text-[22px] font-normal text-[#F1EBDD]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] text-[#F1EBDD] transition-colors hover:border-[#C5A46D]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[54dvh] min-h-[260px] w-full flex-1 bg-[#11100E] sm:h-[62dvh]">
                <Image
                  key={activeItem.id}
                  src={RESTAURANT_IMAGES[activeItem.imageKey].src}
                  alt={RESTAURANT_IMAGES[activeItem.imageKey].alt}
                  fill
                  priority
                  sizes="90vw"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[#F1EBDD]/10 px-5 py-4">
                <p className="text-[13.5px] text-[#C7BFB0]">
                  {activeItem.caption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] text-[#F1EBDD] transition-colors hover:border-[#C5A46D]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] text-[#F1EBDD] transition-colors hover:border-[#C5A46D]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
