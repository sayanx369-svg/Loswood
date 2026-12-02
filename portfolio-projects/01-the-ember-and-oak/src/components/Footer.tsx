import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmberBrandMark } from "./EmberBrandMark";
import { CAFE_INFO, MENU_CATEGORIES } from "@/lib/cafe-data";

function InstagramGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-[#C68B52]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#F4E9DA]/12 bg-[#120E0C] text-[#F4E9DA]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <EmberBrandMark />
            <p className="mt-5 max-w-sm text-[14px] leading-7 text-[#B9A895]">
              A concept luxury specialty coffee house set in{" "}
              {CAFE_INFO.location}. Crafted to showcase tactile storytelling,
              responsive menu architecture, and serene digital hospitality.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#F4E9DA]/14 bg-[#291C16]/60 px-4 py-2 text-[12px] text-[#F4E9DA]">
              <InstagramGlyph />
              <span>Instagram showcase link · Demo placeholder</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#B9A895]">
                <li>
                  <Link href="/#hero" className="hover:text-[#F4E9DA]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#story" className="hover:text-[#F4E9DA]">
                    Brand Story
                  </Link>
                </li>
                <li>
                  <Link href="/#experiences" className="hover:text-[#F4E9DA]">
                    Experiences
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-[#F4E9DA]">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/#reserve" className="hover:text-[#F4E9DA]">
                    Reserve a Table
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
                Menu
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#B9A895]">
                {MENU_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/#menu`}
                      className="hover:text-[#F4E9DA]"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
                Opening Hours
              </h2>
              <dl className="mt-4 space-y-3 text-[13px] text-[#B9A895]">
                {CAFE_INFO.hours.map((row) => (
                  <div key={row.days}>
                    <dt className="text-[#F4E9DA]">{row.days}</dt>
                    <dd className="font-mono text-[12px] text-[#B9A895]">
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C68B52]">
                Contact (Demo)
              </h2>
              <div className="mt-4 space-y-3 text-[13px] text-[#B9A895]">
                <p className="text-[#F4E9DA]">{CAFE_INFO.brandName}</p>
                <p>{CAFE_INFO.location}</p>
                <p className="text-[12px] text-[#B9A895]/80">
                  Portfolio concept only. No real phone number or street address
                  published.
                </p>
                <Link
                  href="/#location"
                  className="inline-flex items-center gap-1 font-medium text-[#C68B52] hover:text-[#dba26b]"
                >
                  Send demo message
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F4E9DA]/12 pt-7 text-[13px] text-[#B9A895] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {CAFE_INFO.brandName}. Concept hospitality demonstration.
          </p>
          <p className="font-mono text-[12px] text-[#F4E9DA]/85">
            Designed by{" "}
            <a
              href="https://losewood.store"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C68B52] underline underline-offset-4 hover:text-[#dba26b]"
            >
              Losewood
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
