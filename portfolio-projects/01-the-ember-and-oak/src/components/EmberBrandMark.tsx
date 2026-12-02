import Link from "next/link";

interface EmberBrandMarkProps {
  compact?: boolean;
  href?: string | null;
  className?: string;
}

export function EmberSymbol({ size = 34 }: { size?: number }) {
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
        x="3"
        y="3"
        width="58"
        height="58"
        rx="29"
        fill="#17120F"
        stroke="#C68B52"
        strokeWidth="1.75"
      />
      <path
        d="M32 14C22.5 19.5 18 27.5 18 35.5C18 43.5 24.2 50 32 50C39.8 50 46 43.5 46 35.5C46 27.5 41.5 19.5 32 14Z"
        stroke="#F4E9DA"
        strokeWidth="2"
      />
      <path
        d="M32 17C29 25 35 37 32 47"
        stroke="#C68B52"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="11" r="2" fill="#C68B52" />
    </svg>
  );
}

export function EmberBrandMark({
  compact = false,
  href = "/",
  className = "",
}: EmberBrandMarkProps) {
  const inner = (
    <span className="inline-flex items-center gap-3">
      <EmberSymbol size={compact ? 30 : 34} />
      <span className="flex flex-col">
        <span className="font-serif text-[19px] font-medium tracking-[0.04em] leading-none text-[#F4E9DA]">
          The Ember &amp; Oak
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] leading-none text-[#B9A895]">
            Specialty Coffee · Siliguri
          </span>
        )}
      </span>
    </span>
  );

  if (href === null) {
    return <span className={`inline-flex items-center ${className}`}>{inner}</span>;
  }

  return (
    <Link
      href={href}
      aria-label="The Ember & Oak home"
      className={`inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C68B52] ${className}`}
    >
      {inner}
    </Link>
  );
}
