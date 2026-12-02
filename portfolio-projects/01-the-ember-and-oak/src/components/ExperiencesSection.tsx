"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SIGNATURE_EXPERIENCES } from "@/lib/cafe-data";
import { RevealBlock, TiltCard3D } from "./MotionPrimitives";

export function ExperiencesSection() {
  const [activeId, setActiveId] = useState<string>(SIGNATURE_EXPERIENCES[0].id);
  const active =
    SIGNATURE_EXPERIENCES.find((item) => item.id === activeId) ??
    SIGNATURE_EXPERIENCES[0];

  return (
    <section
      id="experiences"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#291C16]/35 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
              02 · Signature Experiences
            </p>
            <h2 className="mt-4 font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[50px]">
              Three chapters of the day
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-6 text-[#B9A895]">
            From brisk sunrise espressos to candle-lit evening pours, select a
            session to inspect the ritual.
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div
            role="tablist"
            aria-label="Signature coffee experiences"
            className="space-y-3 lg:col-span-5"
          >
            {SIGNATURE_EXPERIENCES.map((exp) => {
              const isSelected = exp.id === active.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(exp.id)}
                  className={`w-full rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B52] ${
                    isSelected
                      ? "border-[#C68B52] bg-[#291C16] shadow-[0_14px_34px_rgba(0,0,0,0.35)]"
                      : "border-[#F4E9DA]/12 bg-[#17120F]/70 hover:border-[#F4E9DA]/28 hover:bg-[#291C16]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                      {exp.index} · {exp.timeWindow}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-[#C68B52]" : "bg-[#F4E9DA]/20"
                      }`}
                    />
                  </div>
                  <h3 className="mt-2 font-serif text-[26px] leading-tight text-[#F4E9DA]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#B9A895]">
                    {exp.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 3D Tilt Visual Detail Card */}
          <div className="lg:col-span-7">
            <TiltCard3D maxTilt={4}>
              <div
                role="tabpanel"
                className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#F4E9DA]/14 bg-[#17120F] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#17120F] via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 rounded-full border border-[#C68B52]/40 bg-[#17120F]/80 px-3.5 py-1 font-mono text-[11px] text-[#C68B52] backdrop-blur-sm">
                    {active.timeWindow}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-serif text-[32px] leading-tight text-[#F4E9DA]">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-[#B9A895]">
                      {active.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#F4E9DA]/12 pt-5 sm:flex-row sm:items-center">
                    <p className="font-mono text-[12px] text-[#C68B52]">
                      {active.pairing}
                    </p>
                    <Link
                      href="/#reserve"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F4E9DA] hover:text-[#C68B52]"
                    >
                      Book this session
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}
