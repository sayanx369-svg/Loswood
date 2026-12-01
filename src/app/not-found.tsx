import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-start px-6 py-24 lg:px-8">
      <span className="font-mono text-[12px] font-medium text-[var(--accent)]">
        404 · Page not found
      </span>
      <h1 className="mt-4 font-serif text-[42px] leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[52px]">
        This page is not in the index
      </h1>
      <p className="mt-4 max-w-xl text-[16px] leading-7 text-[var(--text-secondary)]">
        The link may have moved or the URL may contain a typo. Return to the
        home page or request a project quote directly.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[#312b24]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
        >
          Contact Studio
        </Link>
      </div>
    </section>
  );
}
