import { useId } from "react";
import Link from "next/link";

interface BrandMarkProps {
  variant?: "horizontal" | "icon" | "wordmark";
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
  href?: string | null;
}

export function BrandSymbol({
  size = 28,
  tone = "light",
}: {
  size?: number;
  tone?: "light" | "dark";
}) {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="12"
          y1="11"
          x2="67"
          y2="67"
          gradientUnits="userSpaceOnUse"
        >
          {tone === "dark" ? (
            <>
              <stop offset="0%" stopColor="#F2E7D6" />
              <stop offset="55%" stopColor="#D7BE9D" />
              <stop offset="100%" stopColor="#B69370" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#1F1B16" />
              <stop offset="60%" stopColor="#3E3228" />
              <stop offset="100%" stopColor="#7B5D41" />
            </>
          )}
        </linearGradient>
      </defs>
      <path
        d="M12 11C23.5 19.5 31 31.5 27.5 43.5C24.5 52.5 17.5 58 12 61.5V11Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M17.5 57.5C25.5 42.5 41.5 37.5 64 37.5C61 46.5 49.5 49.5 33 50.5C25.5 51 20.5 53.5 17.5 57.5Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M12 67H42C55.5 67 64 59.2 66.5 48C54 51.8 39 51.8 23.5 58.2C18.5 60.4 14.5 63.2 12 67Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
}

export function BrandMark({
  variant = "horizontal",
  tone = "light",
  showSubtitle = false,
  className = "",
  href = "/",
}: BrandMarkProps) {
  const textColor =
    tone === "dark" ? "text-[#F5EFE6]" : "text-[var(--text-primary)]";
  const subColor =
    tone === "dark" ? "text-[#B9A996]" : "text-[var(--text-secondary)]";

  const content = (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      {variant !== "wordmark" && (
        <BrandSymbol size={showSubtitle ? 32 : 26} tone={tone} />
      )}
      {variant !== "icon" && (
        <span className="flex flex-col">
          <span
            className={`font-serif font-normal leading-[0.9] tracking-[-0.02em] ${
              showSubtitle ? "text-[26px]" : "text-[22px] sm:text-[24px]"
            } ${textColor}`}
          >
            Losewood
          </span>
          {showSubtitle && (
            <span
              className={`mt-1.5 font-sans text-[10.5px] font-normal tracking-[0.08em] leading-none ${subColor}`}
            >
              Digital Experiences. Crafted with Purpose.
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (href === null) {
    return (
      <span className={`inline-flex items-center ${className}`}>{content}</span>
    );
  }

  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${className}`}
      aria-label="Losewood home"
    >
      {content}
    </Link>
  );
}
