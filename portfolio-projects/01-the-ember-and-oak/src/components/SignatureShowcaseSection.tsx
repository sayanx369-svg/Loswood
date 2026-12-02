"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { MagneticButton, RevealBlock, TiltCard3D } from "./MotionPrimitives";

const LATTE_NOTES = [
  {
    step: "Layer 01",
    title: "Smoked Oak Cane Reduction",
    detail: "Slow-caramelized raw cane nectar infused gently over toasted oak chips.",
  },
  {
    step: "Layer 02",
    title: "Double Highland Ristretto",
    detail: "38g short extraction from washed Chikmagalur Arabica for syrupy body.",
  },
  {
    step: "Layer 03",
    title: "Cinnamon Microfoam Crown",
    detail: "Textured 62°C milk finished with freshly grated Ceylon cinnamon and amber sugar.",
  },
] as const;

export function SignatureShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const backdropScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.98]);

  return (
    <section
      id="signature"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#F4E9DA]/10 bg-[#120E0C] py-24 lg:py-36"
    >
      {/* Subtle architectural dark radial depth (never neon) */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { scale: backdropScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#291C16]/70 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: 3D-Styled Layered Product Frame */}
        <div className="flex justify-center lg:col-span-6">
          <motion.div
            style={shouldReduce ? undefined : { y: imageY }}
            className="w-full max-w-[430px]"
          >
            <TiltCard3D maxTilt={7}>
              <div className="relative overflow-hidden rounded-[26px] border border-[#C68B52]/30 bg-[#17120F] p-3 shadow-[0_36px_90px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[18px]">
                  <Image
                    src="/images/signature-latte.jpg"
                    alt="Ember Signature Latte in fluted smoked-amber glass on charred oak block"
                    fill
                    sizes="(max-width: 1024px) 90vw, 430px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#17120F]/90 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C68B52]">
                        House Icon · 240 ml
                      </p>
                      <p className="mt-1 font-serif text-[26px] text-[#F4E9DA]">
                        Ember Signature Latte
                      </p>
                    </div>
                    <span className="rounded-full border border-[#C68B52]/40 bg-[#17120F]/90 px-3.5 py-1 font-mono text-[16px] font-medium tabular-nums text-[#C68B52]">
                      ₹260
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Right: Editorial Breakdown */}
        <div className="lg:col-span-6">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
              04 · Signature Product Showcase
            </p>
            <h2 className="mt-4 font-serif text-[42px] leading-[1.03] tracking-[-0.02em] text-[#F4E9DA] sm:text-[56px]">
              The Ember Signature{" "}
              <span className="italic text-[#C68B52]">Latte.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-7 text-[#B9A895]">
              Built specifically to bridge bright single-origin espresso with
              warm wood-smoke sweetness. Served exclusively in fluted smoked
              amber glass over charred oak.
            </p>
          </RevealBlock>

          <div className="mt-9 space-y-4">
            {LATTE_NOTES.map((note, idx) => (
              <RevealBlock key={note.step} delay={idx * 0.08}>
                <div className="rounded-[14px] border border-[#F4E9DA]/12 bg-[#17120F]/85 p-5 transition-colors hover:border-[#C68B52]/45">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                      {note.step}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-[22px] text-[#F4E9DA]">
                    {note.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-6 text-[#B9A895]">
                    {note.detail}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={0.22} className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                href="/#reserve"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C68B52] px-7 text-[14px] font-semibold text-[#17120F] transition-colors hover:bg-[#dba26b]"
              >
                Reserve for Evening Tasting
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </MagneticButton>
            <span className="font-mono text-[12px] text-[#B9A895]">
              Available Hot &amp; Over Hand-Cut Ice · ₹260
            </span>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
