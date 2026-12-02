"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { EDITORIAL_EASE, SplitHeadline } from "./EditorialMotion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[rgba(245,240,230,0.08)] bg-[#0B0B0B]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-8 px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:min-h-[calc(100svh-64px)] lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-12">
        {/* Left Editorial Column */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[rgba(245,240,230,0.12)] bg-[#151515] px-3 py-1.5 text-[12px] font-medium text-[#A6A6A6]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD447]" />
            <span>Siliguri Concept Kitchen · Gourmet Ordering Demo</span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F5F0E6]">
            <SplitHeadline
              lines={["NOT JUST A BURGER.", "A WHOLE THEORY."]}
              accentLineIndex={1}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-[34rem] text-[18px] leading-[1.55] text-[#C9C3B8]"
          >
            Big flavours. Better ingredients. No ordinary bites.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#FFD447] px-6 text-[15px] font-semibold text-[#0B0B0B] transition-colors duration-150 hover:bg-[#FFE070] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD447]"
            >
              <span>Explore the Menu</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#build"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg border border-[rgba(245,240,230,0.16)] bg-[#151515] px-6 text-[15px] font-medium text-[#F5F0E6] transition-colors duration-150 hover:border-[#FFD447]/60 hover:bg-[#1D1C19] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD447]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#FFD447]" strokeWidth={1.5} />
              <span>Build Your Burger</span>
            </a>
          </motion.div>

          {/* Compact Kitchen Specs Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.46, ease: EDITORIAL_EASE }}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-[rgba(245,240,230,0.1)] pt-6 sm:max-w-[480px]"
          >
            <div>
              <div className="font-mono text-[11px] text-[#A6A6A6]">01 / Menu</div>
              <div className="mt-1 text-[14px] font-medium text-[#F5F0E6] tabular-nums">
                14 Crafted Items
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-[#A6A6A6]">02 / Custom</div>
              <div className="mt-1 text-[14px] font-medium text-[#F5F0E6]">
                6-Layer Builder
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-[#A6A6A6]">03 / Starting</div>
              <div className="mt-1 text-[14px] font-medium text-[#FFD447] tabular-nums">
                From ₹99
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Hero Studio Photography Plane */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#151515] lg:aspect-[5/4]">
            <Image
              src="/images/hero-burger.jpg"
              alt="Bun Theory signature seared gourmet burger with melted cheddar and toasted brioche"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            {/* Seamless edge vignette tying studio photo into #0B0B0B */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-[#0B0B0B]/20"
            />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 rounded-xl border border-[rgba(245,240,230,0.12)] bg-[#0B0B0B]/85 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] text-[#FFD447]">
                  Featured Stack · 01
                </p>
                <p className="mt-0.5 text-[15px] font-semibold text-[#F5F0E6]">
                  The Theory Classic &amp; Double Trouble
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[11px] text-[#A6A6A6]">From</p>
                <p className="font-mono text-[16px] font-medium text-[#FFD447] tabular-nums">
                  ₹249
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
