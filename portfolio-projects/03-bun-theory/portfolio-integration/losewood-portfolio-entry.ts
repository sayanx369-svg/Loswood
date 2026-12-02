/**
 * Ready-to-use PortfolioEntry snippet for Losewood's main website (`src/lib/portfolio.ts`).
 * Copy into PORTFOLIO_ENTRIES after deploying `03-bun-theory` to Vercel
 * and replace `liveHref` with your live Vercel deployment URL.
 *
 * Label: "Concept Project — Designed and developed by Losewood."
 */

export const BUN_THEORY_PORTFOLIO_ENTRY = {
  index: "03", // Adjust sequence number inside src/lib/portfolio.ts
  slug: "bun-theory",
  title: "Bun Theory — Burgers, Reimagined",
  kind: "Concept Demonstration" as const,
  category: "Food Business" as const,
  serviceSlug: "ecommerce-website" as const,
  recommendedPackageId: "ecommerce-store" as const,
  year: "2026",
  domainOrLabel: "Concept Project — Designed and developed by Losewood.",
  summary:
    "A bold gourmet burger brand experience featuring interactive menu discovery, custom burger building, shopping cart and a complete demo checkout journey.",
  objective:
    "Demonstrate Losewood's ability to craft high-conversion food & beverage e-commerce storefronts with live product customization, persistent cart calculations, and end-to-end demo ordering.",
  caseStudyDescription:
    "Concept Project — Designed and developed by Losewood. Bun Theory reimagines an independent gourmet burger kitchen in Siliguri, West Bengal with an editorial dark-charcoal aesthetic (#0B0B0B / #151515), Theory Yellow accents (#FFD447), live category filtering and search across 14 menu items, a 6-layer Build Your Burger configurator with itemized INR pricing, persistent localStorage shopping cart with promo codes (THEORY10, SILIGURI50, BUNSTACK), validated demo checkout, and a 4-stage simulated order tracker.",
  services: [
    "Brand Website Design",
    "UI/UX Design",
    "Frontend Development",
    "E-commerce Experience",
    "Interactive Product Customization",
  ],
  coverImage: "/images/hero-burger.jpg",
  thumbnailImage: "/images/burger-theory-classic.jpg",
  featuresDelivered: [
    "Editorial dark-charcoal visual identity (#0B0B0B, #151515, #FFD447, #F5F0E6, #E94B35)",
    "Filterable & searchable 14-item INR menu across Beef-style, Chicken, Vegetarian, Sides & Drinks",
    "Interactive 6-layer Build Your Burger lab with live stack preview & itemized price breakdown",
    "Persistent shopping cart with distinct custom burger keys, promo codes, delivery/pickup fee logic, validated demo checkout, and 4-stage simulated order tracker",
  ],
  architectureNotes: [
    "Isolated Next.js 16 App Router project with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.",
    "Clearly labelled throughout as a Concept Project — Designed and developed by Losewood (no real restaurant dispatch or payment processing).",
    "Verified across production build, TypeScript, ESLint, and desktop/mobile browser QA.",
  ],
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
  ],
  liveHref: "https://bun-theory-demo.vercel.app", // Replace with actual Vercel deployment URL
  mockup: {
    brandName: "BUN THEORY",
    urlDisplay: "concept · buntheory.in",
    heroHeadline: "NOT JUST A BURGER. A WHOLE THEORY.",
    heroSubhead: "Big flavours. Better ingredients. No ordinary bites.",
    primaryAction: "Explore the Menu",
    secondaryAction: "Build Your Burger",
    theme: {
      surface: "#0B0B0B",
      card: "#151515",
      ink: "#F5F0E6",
      muted: "#A6A6A6",
      accent: "#FFD447",
      accentText: "#0B0B0B",
    },
    highlights: [
      { title: "The Theory Classic", meta: "Beef-style · House Signature", badge: "₹249" },
      { title: "Build Your Burger", meta: "6-Layer Customizer · Live INR", badge: "From ₹179" },
      { title: "The Big Bang", meta: "Triple-Tier Signature Stack", badge: "₹449" },
    ],
    mobileHighlight: {
      label: "Siliguri · Concept Demo",
      value: "14 Items · Live Cart & Tracker",
      cta: "Explore Menu",
    },
  },
} as const;
