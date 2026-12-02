"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { GALLERY_PIECES, type GalleryPiece } from "@/lib/cafe-data";
import { ImageReveal, RevealBlock } from "./MotionPrimitives";

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryPiece | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#17120F] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
              05 · Editorial Gallery
            </p>
            <h2 className="mt-4 font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[50px]">
              Inside the brew room
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-6 text-[#B9A895]">
            Preparation, interior architecture, barista calibration, bakery
            trays, and amber evening sessions. Select any frame to inspect.
          </p>
        </RevealBlock>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY_PIECES.map((piece) => {
            const colClass =
              piece.span === "wide"
                ? "md:col-span-7"
                : piece.span === "tall"
                ? "md:col-span-5"
                : "md:col-span-6";
            const aspectClass =
              piece.span === "tall"
                ? "aspect-[4/3] md:aspect-[4/3]"
                : "aspect-[4/3] md:aspect-[16/10]";

            return (
              <div key={piece.id} className={colClass}>
                <ImageReveal className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelected(piece)}
                    className="group relative block h-full w-full overflow-hidden rounded-[20px] border border-[#F4E9DA]/12 bg-[#291C16] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B52]"
                  >
                    <div className={`relative w-full ${aspectClass}`}>
                      <Image
                        src={piece.image}
                        alt={piece.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#17120F]/95 via-[#17120F]/25 to-transparent"
                      />
                      <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4E9DA]/25 bg-[#17120F]/75 text-[#F4E9DA] opacity-85 transition-opacity group-hover:opacity-100">
                        <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="absolute bottom-5 left-5 right-5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C68B52]">
                          {piece.index} · {piece.theme}
                        </span>
                        <h3 className="mt-1 font-serif text-[24px] leading-tight text-[#F4E9DA]">
                          {piece.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#B9A895]">
                          {piece.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                </ImageReveal>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#17120F]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[22px] border border-[#C68B52]/35 bg-[#291C16] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4E9DA]/25 bg-[#17120F]/85 text-[#F4E9DA] hover:border-[#C68B52]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#17120F]">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                  {selected.index} · {selected.theme}
                </p>
                <h3 className="mt-1 font-serif text-[26px] text-[#F4E9DA]">
                  {selected.title}
                </h3>
                <p className="mt-1 text-[14px] text-[#B9A895]">
                  {selected.caption}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#B9A895]">
                Press Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
