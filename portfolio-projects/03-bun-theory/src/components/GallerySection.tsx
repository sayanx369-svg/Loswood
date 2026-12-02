"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/lib/menu-data";
import { EDITORIAL_EASE, ScrollReveal } from "./EditorialMotion";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activePhoto =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Visual Journal · Kitchen &amp; Craft
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              INSIDE THE KITCHEN
            </h2>
          </div>
          <p className="max-w-[30rem] text-[14px] leading-[1.55] text-[#A6A6A6]">
            Select any frame to inspect gourmet stacks, crispy fries, cold
            shakes, flat-top searing, and carryout packaging up close.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <ScrollReveal key={photo.id} delay={idx * 0.04}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${photo.title}`}
                className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#151515] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD447]"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/20 to-transparent"
                />
                <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                  <div>
                    <span className="font-mono text-[11px] text-[#FFD447]">
                      {photo.category}
                    </span>
                    <h3 className="mt-0.5 text-[16px] font-semibold text-[#F5F0E6]">
                      {photo.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.2)] bg-[#0B0B0B]/80 text-[#F5F0E6] transition-colors group-hover:border-[#FFD447] group-hover:text-[#FFD447]">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/92 p-4 backdrop-blur-md"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[920px] overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.14)] bg-[#151515]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#0B0B0B]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  sizes="920px"
                  className="object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close image viewer"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.18)] bg-[#0B0B0B]/85 text-[#F5F0E6] hover:border-[#FFD447] hover:text-[#FFD447]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[rgba(245,240,230,0.1)] p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[11px] text-[#FFD447]">
                    {activePhoto.category} · {activeIndex + 1} /{" "}
                    {GALLERY_PHOTOS.length}
                  </span>
                  <h3 className="mt-1 text-[18px] font-semibold text-[#F5F0E6]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#A6A6A6]">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + GALLERY_PHOTOS.length) %
                          GALLERY_PHOTOS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.16)] bg-[#0B0B0B] text-[#F5F0E6] hover:border-[#FFD447]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)
                    }
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.16)] bg-[#0B0B0B] text-[#F5F0E6] hover:border-[#FFD447]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
