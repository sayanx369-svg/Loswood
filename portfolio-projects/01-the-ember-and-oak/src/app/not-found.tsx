import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-6 py-28">
      <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-[#C68B52]">
        404 · Room Not Found
      </span>
      <h1 className="mt-4 font-serif text-[44px] leading-[1.06] text-[#F4E9DA] sm:text-[56px]">
        This table is not on our floorplan.
      </h1>
      <p className="mt-4 text-[16px] leading-7 text-[#B9A895]">
        Return to the main room to browse our menu, gallery, or demo table
        reservations.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#C68B52] px-6 text-[14px] font-semibold text-[#17120F] transition-colors hover:bg-[#dba26b]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        Return to The Ember &amp; Oak
      </Link>
    </section>
  );
}
