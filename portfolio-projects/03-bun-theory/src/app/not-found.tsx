import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0B0B0B] px-4 text-center">
      <p className="font-mono text-[12px] text-[#FFD447]">404 · PAGE NOT FOUND</p>
      <h1 className="mt-3 font-display text-[36px] font-bold text-[#F5F0E6]">
        Wrong Table, Wrong Order
      </h1>
      <p className="mt-2 max-w-[420px] text-[15px] text-[#A6A6A6]">
        The route you requested does not exist in the Bun Theory concept demo.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#FFD447] px-5 text-[14px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
      >
        Back to Bun Theory
      </Link>
    </div>
  );
}
