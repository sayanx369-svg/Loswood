"use client";

import Image from "next/image";
import {
  ImageReveal,
  RevealBlock,
  WordFillManifesto,
} from "./MotionPrimitives";

export function BrandStorySection() {
  return (
    <section
      id="story"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#17120F] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Manifesto Block */}
        <RevealBlock className="max-w-4xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
            01 · Brand Story
          </p>
          <h2 className="mt-4 font-serif text-[40px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[54px] lg:text-[62px]">
            More Than Coffee.{" "}
            <span className="italic text-[#C68B52]">A State of Mind.</span>
          </h2>
        </RevealBlock>

        <div className="mt-10 border-b border-[#F4E9DA]/12 pb-16">
          <WordFillManifesto
            text="We built The Ember & Oak around a quiet conviction: a great cup deserves unhurried architecture, warm natural oak, calibrated water temperature, and a room tuned for genuine conversation."
            className="max-w-5xl font-serif text-[26px] leading-[1.35] tracking-[-0.015em] text-[#F4E9DA] sm:text-[34px] lg:text-[40px]"
          />
        </div>

        {/* Alternating Row 1: Craftsmanship */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-[20px] border border-[#F4E9DA]/12 bg-[#291C16]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/pour-over-craft.jpg"
                  alt="Gooseneck kettle pouring hot water over freshly bloomed V60 coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </div>

          <RevealBlock delay={0.08} className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
              Craft &amp; Origin
            </span>
            <h3 className="mt-3 font-serif text-[32px] leading-[1.12] text-[#F4E9DA] sm:text-[38px]">
              Roasted in small batches. Brewed to the gram.
            </h3>
            <p className="mt-4 text-[16px] leading-7 text-[#B9A895]">
              Our espresso pulls from high-elevation estates in Chikmagalur,
              paired with crisp spring harvests from neighboring Darjeeling tea
              gardens. Every morning begins with grind-dial calibration, mineral
              water balancing, and hand-timed V60 pours.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#F4E9DA]/12 pt-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9A895]">
                  Brew temperature
                </p>
                <p className="mt-1 font-mono text-[20px] text-[#F4E9DA]">
                  92.5°C – 93.5°C
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9A895]">
                  Cold steep
                </p>
                <p className="mt-1 font-mono text-[20px] text-[#F4E9DA]">
                  18 Hours
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Alternating Row 2: Atmosphere & Hospitality */}
        <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <RevealBlock delay={0.08} className="order-2 lg:order-1 lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
              Atmosphere &amp; Space
            </span>
            <h3 className="mt-3 font-serif text-[32px] leading-[1.12] text-[#F4E9DA] sm:text-[38px]">
              Charred oak, fluted walnut, and amber twilight.
            </h3>
            <p className="mt-4 text-[16px] leading-7 text-[#B9A895]">
              Designed as an antidote to hurried grab-and-go counters, our
              Siliguri concept pairs dark textured plaster walls with oiled
              timber seating and soft amber lighting—welcoming solo morning
              readers and long evening gatherings alike.
            </p>
            <div className="mt-7 space-y-2 border-t border-[#F4E9DA]/12 pt-5 text-[14px] text-[#F4E9DA]/90">
              <p className="flex items-center justify-between">
                <span className="text-[#B9A895]">Communal seating</span>
                <span className="font-mono text-[#C68B52]">Hand-oiled oak</span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-[#B9A895]">Acoustic tone</span>
                <span className="font-mono text-[#C68B52]">Warm vinyl &amp; quiet conversation</span>
              </p>
            </div>
          </RevealBlock>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <ImageReveal className="overflow-hidden rounded-[20px] border border-[#F4E9DA]/12 bg-[#291C16]">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/cafe-evening.jpg"
                  alt="The Ember & Oak interior featuring dark walnut bar and glowing amber pendant lights"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
