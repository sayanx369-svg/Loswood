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
  const bg = tone === "light" ? "#f7f4ee" : "#1f1b16";
  const fg = tone === "light" ? "#1f1b16" : "#efe9de";
  const accent = tone === "light" ? "#a23f1c" : "#d96b43";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="12"
        fill={bg}
        stroke={fg}
        strokeWidth="2.5"
      />
      <path d="M16 14H26V38H48V48H16V14Z" fill={fg} />
      <path d="M32 14H48V30H39V23H32V14Z" fill={fg} fillOpacity="0.22" />
      <rect x="32" y="24" width="10" height="10" rx="2" fill={accent} />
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
    tone === "light" ? "text-[var(--text-primary)]" : "text-[#efe9de]";
  const subColor =
    tone === "light" ? "text-[var(--text-muted)]" : "text-[#c7bfb2]";

  const content = (
    <span className="inline-flex items-center gap-2.5">
      {variant !== "wordmark" && <BrandSymbol size={28} tone={tone} />}
      {variant !== "icon" && (
        <span className="flex flex-col">
          <span
            className={`font-sans text-[15px] font-semibold tracking-[0.08em] leading-none ${textColor}`}
          >
            LOSEWOOD
          </span>
          {showSubtitle && (
            <span
              className={`mt-1 font-mono text-[10px] tracking-[0.04em] leading-none ${subColor}`}
            >
              Digital Studio
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (href === null) {
    return <span className={`inline-flex items-center ${className}`}>{content}</span>;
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
