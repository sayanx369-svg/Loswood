import Link from "next/link";

interface BrandMarkProps {
  compact?: boolean;
  href?: string;
}

export function BrandMark({ compact = false, href = "#home" }: BrandMarkProps) {
  return (
    <Link
      href={href}
      aria-label="Maison Aurelia — The Art of Fine Dining"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
    >
      {/* Bespoke geometric monogram emblem — hairline bronze & champagne seal */}
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 shrink-0 text-[#C5A46D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="16"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M11 24.5L18 10L25 24.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 20.5H22.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="18" cy="7.5" r="1" fill="currentColor" />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[15px] font-medium tracking-[0.16em] text-[#F1EBDD] sm:text-[19px] sm:tracking-[0.22em]">
          MAISON AURELIA
        </span>
        {!compact && (
          <span className="mt-1 hidden whitespace-nowrap text-[9.5px] font-medium tracking-[0.26em] text-[#C5A46D] sm:block">
            THE ART OF FINE DINING
          </span>
        )}
      </div>
    </Link>
  );
}
