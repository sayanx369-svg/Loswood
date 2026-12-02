"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { EmberBrandMark } from "./EmberBrandMark";
import { MagneticButton } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Menu", href: "/#menu" },
  { label: "Story", href: "/#story" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Location", href: "/#location" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#F4E9DA]/12 bg-[#17120F]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#17120F]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <EmberBrandMark className="shrink-0" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[#F4E9DA]/12 bg-[#291C16]/70 px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[0.02em] text-[#F4E9DA]/85 transition-colors duration-200 hover:bg-[#F4E9DA]/10 hover:text-[#F4E9DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B52]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">
            <MagneticButton>
              <Link
                href="/#reserve"
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C68B52] px-5 text-[13px] font-semibold tracking-[0.02em] text-[#17120F] transition-colors duration-200 hover:bg-[#dba26b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E9DA]"
              >
                Reserve a Table
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="ember-mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4E9DA]/20 bg-[#291C16]/80 text-[#F4E9DA] transition-colors hover:border-[#C68B52] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="ember-mobile-menu"
          className="border-t border-[#F4E9DA]/12 bg-[#17120F] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenForPath(null)}
                className="flex h-12 items-center justify-between rounded-[12px] border border-transparent px-4 text-[16px] font-medium text-[#F4E9DA]/90 transition-colors hover:border-[#F4E9DA]/12 hover:bg-[#291C16]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#C68B52]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ))}
            <div className="mt-4 border-t border-[#F4E9DA]/12 pt-4">
              <Link
                href="/#reserve"
                onClick={() => setOpenForPath(null)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C68B52] px-5 text-[15px] font-semibold text-[#17120F]"
              >
                Reserve a Table
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
