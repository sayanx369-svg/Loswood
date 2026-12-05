"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import { useCallback, useId, useState, type PointerEvent } from "react";
import { SITE } from "@/lib/site";

export function Instagram3DEmblem({
  size = "lg",
  tiltX = 0,
  tiltY = 0,
}: {
  size?: "sm" | "lg";
  tiltX?: number;
  tiltY?: number;
}) {
  const gradId = useId();
  const shineId = useId();
  const isSmall = size === "sm";

  return (
    <div
      className={`relative shrink-0 select-none ${isSmall ? "h-8 w-8" : "h-16 w-16"}`}
      style={{ perspective: "760px" }}
      aria-hidden="true"
    >
      <div
        className={`lw-ai-glass-rim relative grid h-full w-full place-items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isSmall ? "rounded-[10px]" : "rounded-[18px]"
        }`}
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 48%, rgba(223,196,152,0.18) 100%)",
          boxShadow: isSmall
            ? "0 6px 14px rgba(0,0,0,0.25), inset 0 1px 1px rgba(255,255,255,0.45)"
            : "0 20px 38px rgba(0,0,0,0.45), inset 0 1.5px 1.5px rgba(255,255,255,0.48), inset 0 -4px 10px rgba(0,0,0,0.32)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        {/* Inner chromatic glass refraction plate */}
        <span
          className={`pointer-events-none absolute ${
            isSmall ? "inset-[3px] rounded-[7px]" : "inset-[6px] rounded-[13px]"
          }`}
          style={{
            transform: "translateZ(8px)",
            background:
              "radial-gradient(circle at 24% 84%, rgba(253,200,82,0.88) 0%, rgba(225,48,108,0.82) 48%, rgba(131,58,180,0.85) 100%)",
            boxShadow:
              "inset 0 1px 2px rgba(255,255,255,0.55), 0 4px 14px rgba(225,48,108,0.28)",
          }}
        />

        {/* Specular liquid glass sheen highlight */}
        <span
          className={`pointer-events-none absolute inset-x-[6px] top-[4px] h-[42%] ${
            isSmall ? "hidden" : "rounded-t-[12px]"
          }`}
          style={{
            transform: "translateZ(14px)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.02) 100%)",
          }}
        />

        {/* 3D sculpted white camera frame SVG floating forward */}
        <svg
          viewBox="0 0 48 48"
          className={`relative ${isSmall ? "h-4 w-4" : "h-9 w-9"}`}
          style={{
            transform: "translateZ(20px)",
            filter: "drop-shadow(0 3px 6px rgba(24,8,16,0.42))",
          }}
          fill="none"
        >
          <defs>
            <linearGradient id={gradId} x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#fdf3e7" />
              <stop offset="100%" stopColor="#f3d9bf" />
            </linearGradient>
            <linearGradient id={shineId} x1="16" y1="16" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f7e3cc" />
            </linearGradient>
          </defs>
          <rect
            x="9"
            y="9"
            width="30"
            height="30"
            rx="9"
            stroke={`url(#${gradId})`}
            strokeWidth="3.4"
          />
          <circle
            cx="24"
            cy="24"
            r="7.2"
            stroke={`url(#${shineId})`}
            strokeWidth="3.4"
          />
          <circle cx="32.6" cy="15.4" r="2.1" fill="#ffffff" />
        </svg>
      </div>
    </div>
  );
}

function WhatsAppGlassEmblem() {
  return (
    <div
      className="lw-ai-glass-rim relative grid h-16 w-16 shrink-0 place-items-center rounded-[18px] select-none"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 60%, rgba(255,255,255,0.08) 100%)",
        boxShadow:
          "0 14px 28px rgba(0,0,0,0.34), inset 0 1px 1px rgba(255,255,255,0.22)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
      aria-hidden="true"
    >
      <span
        className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-white/10 bg-white/[0.06]"
      />
      <svg
        viewBox="0 0 24 24"
        className="relative h-8 w-8 text-[#d6cbb9]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    </div>
  );
}

export function SocialConnectShowcase({
  heading = "Connect directly with Losewood Studio",
  compact = false,
}: {
  heading?: string;
  compact?: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: -4, ry: 6, mx: 30, my: 25 });

  const canTilt = useCallback(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number((-(yPct - 0.5) * 18).toFixed(2)),
      ry: Number(((xPct - 0.5) * 20).toFixed(2)),
      mx: Math.round(xPct * 100),
      my: Math.round(yPct * 100),
    });
  };

  const onLeave = () => {
    setTilt({ rx: -4, ry: 6, mx: 30, my: 25 });
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border border-[#ffffff18] bg-[#14110d] text-[#f7f4ee] shadow-[0_24px_60px_rgba(20,17,13,0.22)] ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      }`}
    >
      {/* Volumetric background refraction light behind liquid-glass cards */}
      <div
        className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(225,48,108,0.34) 0%, rgba(223,196,152,0.22) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(223,196,152,0.28) 0%, rgba(162,63,28,0.18) 55%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#dfc498]">
            Studio Social &amp; Direct Connect
          </p>
          <h2 className="mt-2 font-serif text-[28px] leading-[1.1] tracking-[-0.02em] text-[#f7f4ee] sm:text-[34px]">
            {heading}
          </h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-5 text-[#c4b9a8]">
          Follow our live Instagram build logs or drop a direct message — WhatsApp Business launches soon.
        </p>
      </div>

      <div className="relative mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LIVE CARD: 3D Liquid-Glass Instagram (@LosewoodWeb) */}
        <div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="lw-ai-glass-rim group relative flex flex-col justify-between overflow-hidden rounded-[20px] p-6 backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 lg:col-span-7"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backgroundImage: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.12), rgba(223,196,152,0.05) 38%, transparent 68%)`,
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.18), 0 18px 42px rgba(0,0,0,0.28)",
          }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <Instagram3DEmblem size="lg" tiltX={tilt.rx} tiltY={tilt.ry} />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                    aria-hidden="true"
                  />
                  Live on Instagram
                </span>
                <h3 className="mt-2.5 font-serif text-[26px] leading-none text-[#f7f4ee]">
                  {SITE.instagramHandle}
                </h3>
                <p className="mt-1 font-mono text-[11.5px] text-[#dfc498]/90">
                  instagram.com/losewoodweb
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-[14.5px] leading-6 text-[#d8cfc2]">
            Explore interactive 3D showcase drops, UI motion breakdowns, and
            send us a direct DM on Instagram to discuss your website, café
            platform, or e-commerce project.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <a
              href={SITE.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="lw-ai-shine inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-b from-[#fffaf2] via-[#f2e2ca] to-[#dfc498] px-5 text-[14px] font-semibold text-[#17120d] shadow-[0_8px_24px_rgba(223,196,152,0.26),inset_0_1px_0_rgba(255,255,255,0.95)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Connect on Instagram</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="font-mono text-[11px] text-[#b4a998]">
              Fastest social DM channel
            </span>
          </div>
        </div>

        {/* COMING SOON CARD: WhatsApp Business */}
        <div
          className="lw-ai-glass-rim relative flex flex-col justify-between overflow-hidden rounded-[20px] p-6 backdrop-blur-xl lg:col-span-5"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.025)",
            boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1)",
          }}
        >
          <div>
            <div className="flex items-start gap-4">
              <WhatsAppGlassEmblem />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dfc498]/30 bg-[#dfc498]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfc498]">
                  <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                  {SITE.whatsappStatus}
                </span>
                <h3 className="mt-2.5 font-serif text-[24px] leading-none text-[#f7f4ee]">
                  WhatsApp Business
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#9c9181]">
                  Dedicated studio enquiry line
                </p>
              </div>
            </div>

            <p className="mt-5 text-[14px] leading-6 text-[#bcb1a1]">
              Our official WhatsApp Business desk is currently in setup and
              marked <strong className="font-medium text-[#f7f4ee]">Coming Soon</strong>.
              For instant enquiries today, message{" "}
              <strong className="font-medium text-[#dfc498]">{SITE.instagramHandle}</strong>{" "}
              or email {SITE.email}.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
            <span
              aria-disabled="true"
              className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#b8ad9d]"
            >
              WhatsApp · Coming Soon
            </span>
            <a
              href={SITE.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#dfc498] underline-offset-4 hover:underline"
            >
              DM on IG
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
