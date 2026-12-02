"use client";

import { Camera, Clock, Mail, MapPin, MessageSquare, Phone, Play } from "lucide-react";
import { DEMO_LOCATION } from "@/lib/menu-data";
import { BunTheoryLogo } from "./BrandMarks";
import { ScrollReveal } from "./EditorialMotion";

export function LocationSection() {
  return (
    <section
      id="find-us"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#151515] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Location &amp; Contact · Fictional Concept Details
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              FIND US IN SILIGURI
            </h2>
            <p className="mt-2.5 max-w-[38rem] text-[15px] leading-[1.6] text-[#A6A6A6]">
              All street details, opening hours, contact channels, and social
              handles below are demonstration placeholders for this Losewood
              concept showcase.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-lg border border-[rgba(255,212,71,0.3)] bg-[#0B0B0B] px-3.5 py-2 font-mono text-[12px] text-[#FFD447]">
            Concept Location · Siliguri, WB
          </span>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Location & Hours Card */}
          <ScrollReveal className="rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#FFD447]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>CONCEPT KITCHEN ADDRESS</span>
                </div>
                <h3 className="mt-2.5 text-[18px] font-semibold text-[#F5F0E6]">
                  {DEMO_LOCATION.city}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#C9C3B8]">
                  {DEMO_LOCATION.addressLine1}
                </p>
                <p className="text-[14px] leading-[1.55] text-[#A6A6A6]">
                  {DEMO_LOCATION.addressLine2}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#FFD447]">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>DEMO OPENING HOURS</span>
                </div>
                <dl className="mt-2.5 space-y-2.5 text-[14px]">
                  {DEMO_LOCATION.hours.map((row) => (
                    <div key={row.days}>
                      <dt className="font-medium text-[#F5F0E6]">{row.days}</dt>
                      <dd className="font-mono text-[13px] text-[#A6A6A6]">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Clean Architectural Map Schematic Placeholder (no fabricated real coordinates) */}
            <div className="mt-6 rounded-xl border border-[rgba(245,240,230,0.08)] bg-[#151515] p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] text-[#FFD447]">
                    DEMONSTRATION ZONE SCHEMATIC
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#F5F0E6]">
                    Siliguri Concept Delivery Radius (Demo Only)
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#A6A6A6]">
                    Interactive map embed intentionally omitted so no real-world
                    premises is misrepresented.
                  </p>
                </div>
                <a
                  href="#menu"
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#FFD447] px-4 text-[13px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
                >
                  Order Demo Pickup
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Contact & Social Placeholders */}
          <ScrollReveal
            delay={0.08}
            className="flex flex-col justify-between rounded-2xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-6 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[11px] text-[#FFD447]">
                CONTACT PLACEHOLDERS (DEMO ONLY)
              </p>
              <h3 className="mt-2 text-[20px] font-semibold text-[#F5F0E6]">
                Kitchen Desk &amp; Socials
              </h3>

              <div className="mt-5 space-y-3.5 text-[14px]">
                <div className="flex items-center gap-3 rounded-xl border border-[rgba(245,240,230,0.08)] bg-[#151515] px-4 py-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#FFD447]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <div className="font-mono text-[11px] text-[#A6A6A6]">
                      Demo Phone Placeholder
                    </div>
                    <div className="font-mono text-[13px] text-[#F5F0E6]">
                      {DEMO_LOCATION.phonePlaceholder}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[rgba(245,240,230,0.08)] bg-[#151515] px-4 py-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#FFD447]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <div className="font-mono text-[11px] text-[#A6A6A6]">
                      Demo Email Placeholder
                    </div>
                    <div className="font-mono text-[13px] text-[#F5F0E6]">
                      {DEMO_LOCATION.emailPlaceholder}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[rgba(245,240,230,0.08)] pt-5">
              <p className="font-mono text-[11px] text-[#A6A6A6]">
                SOCIAL DESIGN PLACEHOLDERS
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DEMO_LOCATION.socials.map((soc) => {
                  const Icon =
                    soc.label === "Instagram"
                      ? Camera
                      : soc.label === "YouTube"
                      ? Play
                      : MessageSquare;
                  return (
                    <span
                      key={soc.label}
                      className="inline-flex items-center gap-2 rounded-lg border border-[rgba(245,240,230,0.1)] bg-[#151515] px-3 py-2 text-[12px] text-[#C9C3B8]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#FFD447]" strokeWidth={1.5} />
                      <span>{soc.handle}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] pb-10 pt-14 text-[#A6A6A6]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[rgba(245,240,230,0.1)] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BunTheoryLogo />
            <p className="mt-4 max-w-[24rem] text-[14px] leading-[1.6] text-[#A6A6A6]">
              Big flavours. Better ingredients. No ordinary bites. A bold
              gourmet burger kitchen &amp; e-commerce concept built for Siliguri,
              West Bengal.
            </p>
            <p className="mt-4 inline-flex rounded-md border border-[rgba(255,212,71,0.28)] bg-[#151515] px-3 py-1.5 font-mono text-[11px] text-[#FFD447]">
              Concept Project — Designed and developed by Losewood.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] text-[#F5F0E6]">NAVIGATION</h3>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <a href="#home" className="hover:text-[#FFD447]">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#FFD447]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#build" className="hover:text-[#FFD447]">
                  Build Your Burger
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#FFD447]">
                  Offers
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-[#FFD447]">
                  Order Tracker
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] text-[#F5F0E6]">THE MENU</h3>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <a href="#menu" className="hover:text-[#FFD447]">
                  Signature Burgers
                </a>
              </li>
              <li>
                <a href="#sides-drinks" className="hover:text-[#FFD447]">
                  Sides &amp; Fries
                </a>
              </li>
              <li>
                <a href="#sides-drinks" className="hover:text-[#FFD447]">
                  Shakes &amp; Drinks
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FFD447]">
                  Kitchen Gallery
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] text-[#F5F0E6]">
              DEMO CONTACT
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13px]">
              <li>{DEMO_LOCATION.city}</li>
              <li className="font-mono text-[12px]">
                {DEMO_LOCATION.phonePlaceholder}
              </li>
              <li className="font-mono text-[12px]">
                {DEMO_LOCATION.emailPlaceholder}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-[12px] sm:flex-row sm:items-center">
          <p>
            © 2026 Bun Theory Concept · Portfolio Project 03 by Losewood Digital
            Agency.
          </p>
          <p className="font-mono text-[11px] text-[#A6A6A6]">
            Demonstration storefront · Fictional menu &amp; order simulation
          </p>
        </div>
      </div>
    </footer>
  );
}
