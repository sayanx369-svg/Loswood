/**
 * Ready-to-use PortfolioEntry snippet for Losewood's main website (`src/lib/portfolio.ts`).
 * Copy into PORTFOLIO_ENTRIES after deploying `01-the-ember-and-oak` to Vercel
 * and replace `liveHref` with your live Vercel deployment URL.
 */

export const THE_EMBER_AND_OAK_PORTFOLIO_ENTRY = {
  index: "02", // Adjust sequence number inside src/lib/portfolio.ts
  slug: "the-ember-and-oak",
  title: "The Ember & Oak — Luxury Café Experience",
  kind: "Concept Demonstration" as const,
  category: "Restaurant & Cafe" as const,
  serviceSlug: "website-development" as const,
  recommendedPackageId: "professional-business" as const,
  year: "2026",
  domainOrLabel: "Concept Demonstration · Hospitality & Restaurant",
  summary:
    "A cinematic digital experience crafted for a modern specialty coffee house. Combining immersive visuals, elegant storytelling, interactive menu experiences, and seamless table reservations to transform a café's online presence.",
  objective:
    "Demonstrate how Losewood crafts atmospheric luxury hospitality websites for cafes and restaurants—combining interactive 3D visuals, filterable INR menus, and mobile-first table reservation UX.",
  featuresDelivered: [
    "Website Design & UI/UX Design with Midnight Espresso & Burnished Amber palette",
    "Frontend Development with Next.js App Router, TypeScript, Tailwind CSS & Motion",
    "Interactive 3D coffee bean WebGL canvas, scroll parallax, and magnetic interactions",
    "5-category filterable INR menu (19 items) + gallery lightbox + demo table reservation",
  ],
  architectureNotes: [
    "Isolated Next.js App Router build using Motion for React, Three.js WebGL with reduced-motion SVG fallback, and optimized static image assets.",
    "Clearly disclosed as a concept demonstration project (Siliguri, West Bengal).",
    "Responsive layouts verified across 1440px desktop and 390px mobile viewports.",
  ],
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Motion",
  ],
  liveHref: "https://the-ember-and-oak-demo.vercel.app", // Replace with actual Vercel URL after deploy
  mockup: {
    brandName: "THE EMBER & OAK",
    urlDisplay: "concept · theemberandoak.in",
    heroHeadline: "A Ritual Worth Slowing Down For.",
    heroSubhead:
      "Luxury specialty coffee house concept · Siliguri, West Bengal.",
    primaryAction: "Explore Our Menu",
    secondaryAction: "Reserve a Table",
    theme: {
      surface: "#17120F",
      card: "#291C16",
      ink: "#F4E9DA",
      muted: "#B9A895",
      accent: "#C68B52",
      accentText: "#17120F",
    },
    highlights: [
      { title: "Ember Signature Latte", meta: "Signature Drinks · 240 ml", badge: "₹260" },
      { title: "Orange Espresso Tonic", meta: "Cold Brews · Citrus", badge: "₹250" },
      { title: "Darjeeling First Flush", meta: "Tea & Infusions · Loose Leaf", badge: "₹180" },
    ],
    mobileHighlight: {
      label: "Siliguri · Concept Hours",
      value: "8:00 AM – 11:00 PM",
      cta: "Reserve Demo Table",
    },
  },
} as const;
