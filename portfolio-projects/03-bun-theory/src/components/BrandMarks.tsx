import type { DietaryType } from "@/lib/cart-types";

export function BunTheoryLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Flat geometric stacked-bun mark in Theory Yellow */}
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5 13C5 8.02944 9.92487 4 16 4C22.0751 4 27 8.02944 27 13H5Z"
          fill="#FFD447"
        />
        <rect x="4" y="15.5" width="24" height="3.5" rx="1.75" fill="#F5F0E6" />
        <path
          d="M5 21.5H27V23.5C27 25.9853 24.9853 28 22.5 28H9.5C7.01472 28 5 25.9853 5 23.5V21.5Z"
          fill="#FFD447"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#F5F0E6]">
          BUN THEORY
        </span>
        {!compact && (
          <span className="hidden font-mono text-[10px] tracking-[0.04em] text-[#A6A6A6] sm:block">
            Burgers, Reimagined
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * Indian FSSAI standard Veg / Non-Veg square-and-dot classification badge.
 */
export function DietaryBadge({
  dietary,
  showLabel = false,
}: {
  dietary: DietaryType;
  showLabel?: boolean;
}) {
  const isVeg = dietary === "veg";
  const color = isVeg ? "#4CC38A" : "#E94B35";
  const textLabel = isVeg ? "Veg" : "Non-Veg";

  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={textLabel}
      aria-label={textLabel}
    >
      <span
        className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] border"
        style={{ borderColor: color }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      </span>
      {showLabel && (
        <span className="text-[12px] font-medium text-[#A6A6A6]">
          {textLabel}
        </span>
      )}
    </span>
  );
}
