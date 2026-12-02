"use client";

import { useEffect, useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_LINKS } from "@/data/restaurant";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || mobileOpen
          ? "border-b border-[#F1EBDD]/10 bg-[#11100E]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#11100E]/85 via-[#11100E]/40 to-transparent"
      }`}
    >
      <div className="relative z-10 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <BrandMark compact={false} />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.04em] text-[#C7BFB0] transition-colors duration-200 hover:text-[#F1EBDD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C5A46D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reservations"
            className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#C5A46D]/60 bg-[#C5A46D] px-4 text-[13px] font-medium text-[#11100E] transition-[background-color,transform] duration-200 hover:bg-[#D4B47E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EBDD]"
          >
            <CalendarDays className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">Reserve a Table</span>
            <span className="sm:hidden">Reserve</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815]/80 text-[#F1EBDD] transition-colors duration-150 hover:border-[#C5A46D]/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#F1EBDD]/10 bg-[#11100E] px-6 pb-8 pt-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#F1EBDD]/8 py-3.5 text-[16px] text-[#F1EBDD] transition-colors hover:text-[#C5A46D]"
                >
                  <span className="font-display text-[22px] font-normal">
                    {item.label}
                  </span>
                  <span className="text-[11px] tabular-nums text-[#989083]">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-6 rounded-[12px] border border-[#F1EBDD]/10 bg-[#1A1815] p-4">
              <p className="text-[12px] text-[#C5A46D]">
                Kolkata Concept Dining Room
              </p>
              <p className="mt-1 text-[13px] text-[#C7BFB0]">
                Tue – Sun · 12:00 PM – 3:00 PM &amp; 7:00 PM – 10:30 PM
              </p>
              <p className="mt-0.5 text-[12px] text-[#989083]">Monday: Closed</p>
              <a
                href="#reservations"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[8px] bg-[#C5A46D] text-[14px] font-medium text-[#11100E]"
              >
                Reserve Your Experience
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
