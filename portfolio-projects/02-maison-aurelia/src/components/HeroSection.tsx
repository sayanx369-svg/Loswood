"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { RESTAURANT_IMAGES } from "@/data/images";
import { MaskedLines, MagneticFrame } from "./EditorialMotion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Maison Aurelia Hero"
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-[#11100E] pt-24 pb-16 sm:pb-20"
    >
      {/* Background photographic stage */}
      <motion.div
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 1.35, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={RESTAURANT_IMAGES.hero.src}
          alt={RESTAURANT_IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[68%_center]"
        />
        {/* Directional obsidian scrim keeping typography crisp on calm left negative space */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/82 to-[#11100E]/20 lg:via-[#11100E]/72 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-transparent to-[#11100E]/55"
        />
      </motion.div>

      {/* Architectural vertical hairline frame on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1440px] -translate-x-1/2 border-x border-[#F1EBDD]/[0.06] lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[660px]">
          {/* Eyebrow */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EDITORIAL_EASE }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#C5A46D]">
              THE ART OF FINE DINING · KOLKATA CONCEPT
            </p>
          </motion.div>

          {/* Editorial Headline */}
          <h1 className="mt-7 font-display text-[44px] font-normal leading-[1.02] tracking-[-0.025em] text-[#F1EBDD] sm:text-[62px] lg:text-[78px]">
            <MaskedLines
              lines={["An Evening", "Beyond Ordinary."]}
              delay={0.14}
            />
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-[460px] text-[16px] leading-[1.65] text-[#C7BFB0] sm:text-[18px]"
          >
            Where culinary artistry meets the poetry of an unforgettable
            evening.
          </motion.p>

          {/* Subtle Champagne Hairline Accent */}
          <motion.div
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EDITORIAL_EASE }}
            className="mt-8 h-px w-24 origin-left bg-[#C5A46D]/60"
            aria-hidden="true"
          />

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticFrame>
              <a
                href="#menu"
                className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#C5A46D] px-6 text-[14px] font-medium text-[#11100E] transition-[background-color,transform] duration-200 hover:bg-[#D4B47E] active:scale-[0.98] sm:w-auto"
              >
                <span>Discover Our Menu</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </MagneticFrame>

            <a
              href="#reservations"
              className="inline-flex h-12 w-full items-center justify-center rounded-[8px] border border-[#F1EBDD]/25 bg-[#1A1815]/70 px-6 text-[14px] font-medium text-[#F1EBDD] backdrop-blur-sm transition-[border-color,background-color] duration-200 hover:border-[#C5A46D] hover:bg-[#24211C] sm:w-auto"
            >
              Reserve Your Experience
            </a>
          </motion.div>

          {/* Quiet Service Metadata */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.68, ease: EDITORIAL_EASE }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F1EBDD]/10 pt-5 text-[12px] text-[#989083]"
          >
            <span>Contemporary European Fine Dining</span>
            <span aria-hidden="true" className="text-[#70543B]">
              ·
            </span>
            <span>Tue – Sun · 12:00 PM – 3:00 PM &amp; 7:00 PM – 10:30 PM</span>
            <span aria-hidden="true" className="text-[#70543B]">
              ·
            </span>
            <span className="text-[#C5A46D]/90">Losewood Portfolio Concept</span>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll to Our Philosophy"
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.85, ease: EDITORIAL_EASE }}
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-[#989083] transition-colors hover:text-[#C5A46D] sm:flex"
      >
        <span>SCROLL</span>
        <ChevronDown
          className="h-4 w-4 text-[#C5A46D] transition-transform duration-300 group-hover:translate-y-1"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </motion.a>
    </section>
  );
}
