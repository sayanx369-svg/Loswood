"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X, Activity } from "lucide-react";
import { BunTheoryLogo } from "./BrandMarks";
import { useCart } from "./CartProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "The Menu", href: "#menu" },
  { label: "Build Your Burger", href: "#build" },
  { label: "Offers", href: "#offers" },
  { label: "Find Us", href: "#find-us" },
] as const;

export function Navbar() {
  const {
    totals,
    setIsCartOpen,
    activeOrder,
    hydrated,
  } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[rgba(245,240,230,0.1)] bg-[#0B0B0B]/95 backdrop-blur-md"
          : "border-b border-transparent bg-[#0B0B0B]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="Bun Theory Home"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
        >
          <BunTheoryLogo />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#C9C3B8] transition-colors duration-150 hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {hydrated && activeOrder && (
            <a
              href="#tracker"
              className="hidden items-center gap-1.5 rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#151515] px-3 py-2 text-[13px] font-medium text-[#F5F0E6] transition-colors duration-150 hover:border-[#FFD447]/60 hover:text-[#FFD447] sm:inline-flex"
            >
              <Activity className="h-4 w-4 text-[#FFD447]" strokeWidth={1.5} />
              <span>Track Demo</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping cart, ${hydrated ? totals.itemCount : 0} items`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FFD447] px-3.5 text-[14px] font-semibold text-[#0B0B0B] transition-colors duration-150 hover:bg-[#FFE070] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD447]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Cart</span>
            <span className="inline-flex min-w-[22px] items-center justify-center rounded bg-[#0B0B0B] px-1.5 py-0.5 font-mono text-[12px] font-medium text-[#FFD447] tabular-nums">
              {hydrated ? totals.itemCount : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#151515] text-[#F5F0E6] transition-colors duration-150 hover:border-[#FFD447]/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="border-t border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] px-4 pb-6 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-between rounded-lg px-3 text-[15px] font-medium text-[#F5F0E6] transition-colors hover:bg-[#151515] hover:text-[#FFD447]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#A6A6A6]">
                    Jump
                  </span>
                </a>
              ))}
              {hydrated && activeOrder && (
                <a
                  href="#tracker"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex h-11 items-center justify-between rounded-lg border border-[rgba(255,212,71,0.28)] bg-[#151515] px-3 text-[15px] font-medium text-[#FFD447]"
                >
                  <span>Order Tracker Demo</span>
                  <Activity className="h-4 w-4" strokeWidth={1.5} />
                </a>
              )}
            </nav>
            <p className="mt-4 border-t border-[rgba(245,240,230,0.08)] pt-3 text-[12px] text-[#A6A6A6]">
              Concept Project — Designed and developed by Losewood · Siliguri
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
