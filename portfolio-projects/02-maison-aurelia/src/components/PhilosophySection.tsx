import Image from "next/image";
import { PHILOSOPHY_PILLARS } from "@/data/restaurant";
import { RESTAURANT_IMAGES } from "@/data/images";
import { EditorialReveal } from "./EditorialMotion";

export function PhilosophySection() {
  return (
    <section
      id="story"
      aria-labelledby="philosophy-heading"
      className="relative border-t border-[#F1EBDD]/10 bg-[#11100E] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>01</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>OUR PHILOSOPHY</span>
              </div>
              <h2
                id="philosophy-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px] lg:text-[58px]"
              >
                Crafted With Intention.
                <span className="block text-[#C5A46D]">
                  Served With Artistry.
                </span>
              </h2>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5">
            <EditorialReveal delay={0.1}>
              <p className="text-[15px] leading-[1.7] text-[#C7BFB0] sm:text-[16px]">
                Maison Aurelia celebrates the quiet meeting of seasonal
                ingredients, contemporary European techniques, thoughtful
                presentation, and unhurried hospitality. Conceived as a fictional
                luxury restaurant showcase in Kolkata for Losewood, every detail
                reflects architectural restraint and culinary warmth.
              </p>
              <p className="mt-3 text-[12px] tracking-[0.04em] text-[#989083]">
                Concept Portfolio Showcase · Kolkata, West Bengal, India
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Asymmetric Editorial Grid: Large Portrait Image + 5 Numbered Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <figure className="overflow-hidden rounded-[12px] border border-[#F1EBDD]/10 bg-[#1A1815]">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={RESTAURANT_IMAGES.atelier.src}
                    alt={RESTAURANT_IMAGES.atelier.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-[#F1EBDD]/10 px-5 py-3.5 text-[12px] text-[#989083]">
                  <span>Fluted Walnut &amp; Hammered Bronze Salon</span>
                  <span className="tabular-nums text-[#C5A46D]">Concept Study</span>
                </figcaption>
              </figure>
            </EditorialReveal>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="divide-y divide-[#F1EBDD]/10 border-y border-[#F1EBDD]/10">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <EditorialReveal key={pillar.index} delay={idx * 0.06}>
                  <article className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7">
                    <div className="flex items-baseline gap-3 sm:col-span-4">
                      <span className="font-mono text-[12px] tabular-nums text-[#C5A46D]">
                        {pillar.index}
                      </span>
                      <h3 className="font-display text-[22px] font-normal text-[#F1EBDD]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-[14px] leading-[1.7] text-[#C7BFB0] sm:col-span-8 sm:text-[15px]">
                      {pillar.body}
                    </p>
                  </article>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#C5A46D]/25 bg-[#1A1815] px-6 py-5">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.1em] text-[#C5A46D]">
                    FICTIONAL PORTFOLIO CONCEPT
                  </p>
                  <p className="mt-1 text-[14px] text-[#C7BFB0]">
                    Designed and engineered by Losewood to demonstrate bespoke
                    hospitality storytelling.
                  </p>
                </div>
                <a
                  href="#chefs-table"
                  className="inline-flex h-10 shrink-0 items-center rounded-[8px] border border-[#F1EBDD]/20 px-4 text-[13px] font-medium text-[#F1EBDD] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  Explore Tasting Journey
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
