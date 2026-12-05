import Image from "next/image";
import { Smartphone, Monitor, ArrowUpRight } from "lucide-react";
import type { PortfolioEntry } from "@/lib/portfolio";

interface ProjectMockupPreviewProps {
  entry: PortfolioEntry;
  mode?: "combined" | "desktop" | "desktopSecondary" | "mobile";
  compact?: boolean;
}

export function ProjectMockupPreview({
  entry,
  mode = "combined",
  compact = false,
}: ProjectMockupPreviewProps) {
  const { mockup, screenshots } = entry;
  const { theme } = mockup;

  const desktopSrc =
    mode === "desktopSecondary" && screenshots?.desktopSecondary
      ? screenshots.desktopSecondary
      : screenshots?.desktop;

  const desktopFrame = (
    <div
      className="overflow-hidden rounded-[12px] border shadow-[0_12px_32px_rgba(31,27,22,0.08)]"
      style={{
        backgroundColor: theme.surface,
        borderColor: "rgba(31, 27, 22, 0.14)",
        color: theme.ink,
      }}
    >
      {/* Browser top bar */}
      <div
        className="flex items-center justify-between border-b px-3.5 py-2"
        style={{
          borderColor: "rgba(128, 120, 110, 0.22)",
          backgroundColor: theme.card,
        }}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-current opacity-25" />
          <span className="h-2 w-2 rounded-full bg-current opacity-25" />
          <span className="h-2 w-2 rounded-full bg-current opacity-25" />
        </div>
        <span
          className="truncate rounded-[4px] px-2.5 py-0.5 font-mono text-[10px]"
          style={{
            backgroundColor: theme.surface,
            color: theme.muted,
          }}
        >
          {mockup.urlDisplay}
        </span>
        <Monitor className="h-3.5 w-3.5 opacity-50" strokeWidth={1.5} aria-hidden="true" />
      </div>

      {desktopSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={desktopSrc}
            alt={`${entry.title} desktop website preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className={compact ? "p-4 sm:p-5" : "p-5 sm:p-7"}>
          <div
            className="flex items-center justify-between border-b pb-3"
            style={{ borderColor: "rgba(128,120,110,0.18)" }}
          >
            <span className="font-sans text-[12px] font-semibold tracking-[0.06em]">
              {mockup.brandName}
            </span>
            <div className="flex items-center gap-3 text-[11px]" style={{ color: theme.muted }}>
              <span className="hidden sm:inline">Overview</span>
              <span className="hidden sm:inline">Menu / Catalog</span>
              <span
                className="rounded-[4px] px-2 py-0.5 font-medium"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                {mockup.primaryAction}
              </span>
            </div>
          </div>

          <div
            className={
              compact
                ? "mt-4 grid grid-cols-1 gap-4"
                : "mt-5 grid grid-cols-1 gap-5 sm:grid-cols-12"
            }
          >
            <div className={compact ? "" : "sm:col-span-7"}>
              <p className="font-mono text-[10px]" style={{ color: theme.accent }}>
                {entry.displayCategory}
              </p>
              <h3
                className={`mt-1.5 font-serif leading-[1.1] tracking-[-0.02em] ${
                  compact ? "text-[22px]" : "text-[24px] sm:text-[28px]"
                }`}
              >
                {mockup.heroHeadline}
              </h3>
              <p className="mt-2 text-[12px] leading-5" style={{ color: theme.muted }}>
                {mockup.heroSubhead}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[11px] font-medium"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {mockup.primaryAction}
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span
                  className="inline-flex items-center rounded-[6px] border px-2.5 py-1 text-[11px] font-medium"
                  style={{ borderColor: "rgba(128,120,110,0.28)" }}
                >
                  {mockup.secondaryAction}
                </span>
              </div>
            </div>

            <div className={`space-y-2 ${compact ? "" : "sm:col-span-5"}`}>
              {mockup.highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-2 rounded-[8px] border px-3 py-2"
                  style={{
                    backgroundColor: theme.card,
                    borderColor: "rgba(128,120,110,0.2)",
                  }}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium">{item.title}</p>
                    <p className="truncate text-[10px]" style={{ color: theme.muted }}>
                      {item.meta}
                    </p>
                  </div>
                  {item.badge && (
                    <span
                      className="shrink-0 rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums"
                      style={{
                        backgroundColor: theme.surface,
                        color: theme.accent,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const mobileFrame = (
    <div
      className="w-full max-w-[232px] overflow-hidden rounded-[18px] border-[3px] shadow-[0_14px_30px_rgba(31,27,22,0.14)]"
      style={{
        backgroundColor: theme.surface,
        borderColor: "#2b2520",
        color: theme.ink,
      }}
    >
      <div
        className="flex items-center justify-between border-b px-3 py-1.5"
        style={{
          backgroundColor: theme.card,
          borderColor: "rgba(128,120,110,0.2)",
        }}
      >
        <span className="font-mono text-[9px] font-semibold tracking-[0.04em]">
          {mockup.brandName}
        </span>
        <Smartphone className="h-3 w-3 opacity-55" strokeWidth={1.5} aria-hidden="true" />
      </div>

      {screenshots?.mobile ? (
        <div className="relative aspect-[9/16] w-full overflow-hidden">
          <Image
            src={screenshots.mobile}
            alt={`${entry.title} mobile website preview`}
            fill
            sizes="232px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="space-y-2.5 p-3">
          <p className="font-mono text-[9px]" style={{ color: theme.accent }}>
            Mobile view
          </p>
          <p className="font-serif text-[16px] leading-[1.15]">
            {mockup.heroHeadline}
          </p>
          <div
            className="rounded-[8px] border p-2.5"
            style={{
              backgroundColor: theme.card,
              borderColor: "rgba(128,120,110,0.22)",
            }}
          >
            <p className="font-mono text-[9px]" style={{ color: theme.muted }}>
              {mockup.mobileHighlight.label}
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-medium tabular-nums">
              {mockup.mobileHighlight.value}
            </p>
          </div>
          <div
            className="rounded-[6px] px-2.5 py-1.5 text-center text-[11px] font-medium"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
          >
            {mockup.mobileHighlight.cta}
          </div>
        </div>
      )}
    </div>
  );

  if (mode === "desktop" || mode === "desktopSecondary") {
    return <div>{desktopFrame}</div>;
  }

  if (mode === "mobile") {
    return <div className="flex justify-center py-2">{mobileFrame}</div>;
  }

  return (
    <div className="relative">
      <div className="lg:pr-20">{desktopFrame}</div>
      <div className="mt-4 flex justify-center lg:absolute lg:bottom-3 lg:right-0 lg:mt-0 lg:w-[196px]">
        {mobileFrame}
      </div>
    </div>
  );
}
