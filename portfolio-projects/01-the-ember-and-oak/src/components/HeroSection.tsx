"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  AtmosphericParticles,
  MagneticButton,
} from "./MotionPrimitives";
import { CoffeeBeanScene3D } from "./CoffeeBeanScene3D";
import { CAFE_INFO } from "@/lib/cafe-data";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#17120F] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Parallax cinematic photography layer */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-espresso.jpg"
          alt="Steaming espresso crema in matte stoneware cup on dark charred oak"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #17120F 0%, rgba(23,18,15,0.92) 34%, rgba(23,18,15,0.42) 68%, rgba(23,18,15,0.28) 100%), linear-gradient(180deg, rgba(23,18,15,0.68) 0%, rgba(23,18,15,0.12) 45%, #17120F 100%)",
          }}
        />
      </motion.div>

      <AtmosphericParticles />

      {/* Main Hero Content */}
      <motion.div
        style={shouldReduce ? undefined : { opacity: copyOpacity }}
        className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-8 sm:px-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-8">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-[#C68B52]/30 bg-[#291C16]/75 px-4 py-1.5 backdrop-blur-sm"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#C68B52]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4E9DA]">
              Siliguri · Specialty Coffee House
            </span>
          </motion.div>

          <motion.h1
            initial={shouldReduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 font-serif text-[48px] font-normal leading-[0.98] tracking-[-0.025em] text-[#F4E9DA] sm:text-[68px] lg:text-[84px]"
          >
            A Ritual Worth{" "}
            <span className="block italic text-[#C68B52]">
              Slowing Down For.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#B9A895] sm:text-[18px]"
          >
            Small-batch Highland espresso, smoked-oak signature drinks, and
            single-estate Darjeeling infusions poured in warm amber stillness.
          </motion.p>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/#menu"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#C68B52] px-7 text-[14px] font-semibold tracking-[0.02em] text-[#17120F] transition-colors duration-200 hover:bg-[#dba26b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E9DA]"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/#reserve"
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#F4E9DA]/30 bg-[#17120F]/60 px-7 text-[14px] font-medium tracking-[0.02em] text-[#F4E9DA] backdrop-blur-md transition-colors duration-200 hover:border-[#C68B52] hover:bg-[#291C16]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B52]"
              >
                Reserve a Table
                <ArrowUpRight className="h-4 w-4 text-[#C68B52]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Interactive 3D Coffee Bean Accent */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.36,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex justify-start lg:col-span-4 lg:justify-end"
        >
          <CoffeeBeanScene3D />
        </motion.div>
      </motion.div>

      {/* Bottom Atmospheric Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-t border-[#F4E9DA]/14 pt-5 text-[12px] text-[#B9A895] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#C68B52]" strokeWidth={1.5} aria-hidden="true" />
              {CAFE_INFO.location}
            </span>
            <span className="inline-flex items-center gap-2 font-mono">
              <Clock className="h-3.5 w-3.5 text-[#C68B52]" strokeWidth={1.5} aria-hidden="true" />
              Mon–Fri 8 AM–10 PM · Sat–Sun 8 AM–11 PM
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
            Portfolio Concept · Losewood
          </span>
        </div>
      </div>
    </section>
  );
}
