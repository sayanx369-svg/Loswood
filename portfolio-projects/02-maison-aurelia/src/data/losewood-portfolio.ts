/**
 * Ready-to-integrate Losewood portfolio entry for Project 02 — Maison Aurelia.
 * Matches the exact `PortfolioEntry` schema in `src/lib/portfolio.ts` of Losewood 2.0.
 *
 * NOTE: Per project isolation rules, this file lives solely inside
 * `portfolio-projects/02-maison-aurelia/` and has NOT been merged into the
 * live Losewood website yet.
 */

export const MAISON_AURELIA_LOSEWOOD_PORTFOLIO_ENTRY = {
  index: "09", // Next sequential index if appended after existing 01–08 entries (or "02" in dedicated project series)
  slug: "maison-aurelia-fine-dining",
  title: "Maison Aurelia — The Art of Fine Dining",
  kind: "Concept Demonstration" as const,
  category: "Restaurant & Cafe" as const, // Maps to existing PortfolioCategory in src/lib/portfolio.ts ("Hospitality & Luxury Dining" display label noted below)
  displayCategoryLabel: "Hospitality & Luxury Dining",
  serviceSlug: "website-development" as const,
  recommendedPackageId: "premium-business" as const,
  year: "2026",
  domainOrLabel: "Concept Project · Hospitality & Luxury Dining",
  summary:
    "An immersive digital experience designed for a contemporary fine-dining destination. Maison Aurelia brings together cinematic food storytelling, sophisticated visual identity, interactive dining experiences, and seamless reservation interfaces to create a refined online presence.",
  objective:
    "Demonstrate Losewood's capability to craft bespoke, Michelin-caliber hospitality digital experiences in Next.js App Router—balancing atmospheric editorial storytelling with interactive INR menu exploration, Chef's Table tasting progression, and accessible form validation without fabricated backend claims.",
  services: [
    "Creative Direction",
    "Website Design",
    "UI/UX Design",
    "Frontend Development",
    "Interactive Experiences",
    "Responsive Web Development",
  ],
  featuresDelivered: [
    "Custom typographic MAISON AURELIA wordmark & geometric bronze monogram",
    "Interactive 5-category signature menu in INR with dish preview drawer",
    "5-course Chef's Table interactive tasting journey (Courses I–V)",
    "Private dining inquiry & Tuesday–Sunday table reservation demonstrators with date/Monday validation",
  ],
  architectureNotes: [
    "Isolated Next.js 16 App Router architecture with Cormorant Garamond & Plus Jakarta Sans self-hosted via next/font/google.",
    "Motion for React choreography honoring prefers-reduced-motion with zero layout shift.",
    "Honest Concept Project labeling across reservations, inquiries, and Kolkata placeholder contact details.",
  ],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
  liveHref: "https://maison-aurelia-concept.vercel.app", // Replace with deployed standalone Vercel URL when live
  coverImage: "/images/portfolio/maison-aurelia-cover.jpg", // Copy from portfolio-projects/02-maison-aurelia/public/images/portfolio-cover.jpg
  thumbnailImage: "/images/portfolio/maison-aurelia-thumb.jpg", // Copy from portfolio-projects/02-maison-aurelia/public/images/menu-signature-wagyu.jpg
  mockup: {
    brandName: "MAISON AURELIA",
    urlDisplay: "concept · maison-aurelia.losewood.store",
    heroHeadline: "An Evening Beyond Ordinary.",
    heroSubhead:
      "Contemporary European fine dining in Kolkata · Tuesday–Sunday evening & lunch seatings.",
    primaryAction: "Discover Our Menu",
    secondaryAction: "Reserve Your Experience",
    theme: {
      surface: "#11100E",
      card: "#1A1815",
      ink: "#F1EBDD",
      muted: "#C7BFB0",
      accent: "#C5A46D",
      accentText: "#11100E",
    },
    highlights: [
      {
        title: "The Midnight Wagyu Experience",
        meta: "Signature Creation · Marbled tenderloin",
        badge: "₹3,200",
      },
      {
        title: "Seared Scallops with Citrus Butter",
        meta: "Starter · Champagne-bergamot beurre blanc",
        badge: "₹1,250",
      },
      {
        title: "Chef's Table Tasting",
        meta: "5-Course Concept Progression · Tue–Sun",
        badge: "Concept",
      },
    ],
    mobileHighlight: {
      label: "Evening seatings · Tue–Sun",
      value: "7:00 PM – 10:30 PM",
      cta: "Reserve Your Experience",
    },
  },
} as const;
