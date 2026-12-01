interface SectionIndexProps {
  index: string;
  label: string;
  active?: boolean;
}

export function SectionIndex({ index, label, active = false }: SectionIndexProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex items-center gap-2 font-mono text-[12px] font-medium tabular-nums text-[var(--text-muted)]">
        {active && (
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
        )}
        {index}
      </span>
      <span className="h-px w-8 bg-[var(--border-strong)]" aria-hidden="true" />
      <span className="text-[13px] font-medium text-[var(--text-secondary)]">
        {label}
      </span>
    </div>
  );
}
