import { SectionIndex } from "./SectionIndex";

interface PageHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
}

export function PageHeader({
  index,
  eyebrow,
  title,
  description,
  meta,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)]">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-14 lg:px-8 lg:pb-16 lg:pt-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionIndex index={index} label={eyebrow} active />
            <h1 className="mt-5 font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[52px]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--text-secondary)]">
              {description}
            </p>
          </div>
          {meta && (
            <p className="font-mono text-[12px] text-[var(--text-muted)] md:pb-1">
              {meta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
