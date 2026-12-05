import type { PackageId } from "./pricing";
import type { ServiceSlug } from "./services";

export type PortfolioCategory =
  | "Restaurant & Cafe"
  | "Food Business"
  | "E-commerce"
  | "Fitness & Gym"
  | "Beauty & Salon"
  | "Business Websites"
  | "AI Automation";

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  "Restaurant & Cafe",
  "Food Business",
  "E-commerce",
  "Fitness & Gym",
  "Beauty & Salon",
  "Business Websites",
  "AI Automation",
] as const;

export type PortfolioKind =
  | "Live Agency Build"
  | "Concept Demonstration"
  | "Internal Reference System";

export type PortfolioStatus =
  | "Live Production"
  | "Concept Project · Deployed"
  | "Internal Reference";

export interface MockupTheme {
  surface: string;
  card: string;
  ink: string;
  muted: string;
  accent: string;
  accentText: string;
}

export interface PortfolioScreenshots {
  desktop: string;
  desktopSecondary?: string;
  mobile: string;
  cover?: string;
}

export interface PortfolioEntry {
  id: string;
  index: string;
  slug: string;
  liveHref?: string;
  title: string;
  kind: PortfolioKind;
  projectType: PortfolioKind;
  status: PortfolioStatus;
  featured?: boolean;
  category: PortfolioCategory;
  displayCategory: string;
  positioning: string;
  serviceSlug: ServiceSlug;
  recommendedPackageId: PackageId;
  year: string;
  domainOrLabel: string;
  summary: string;
  description: string;
  projectObjective: string;
  businessChallenge: string;
  designDirection: string;
  features: readonly string[];
  architectureNotes: readonly string[];
  technologies: readonly string[];
  idealBusinesses: readonly string[];
  thumbnail?: string;
  screenshots?: PortfolioScreenshots;
  demoUrl?: string;
  simulationDisclosure?: string;
  mockup: {
    brandName: string;
    urlDisplay: string;
    heroHeadline: string;
    heroSubhead: string;
    primaryAction: string;
    secondaryAction: string;
    theme: MockupTheme;
    highlights: readonly { title: string; meta: string; badge?: string }[];
    mobileHighlight: { label: string; value: string; cta: string };
  };
}

export const PORTFOLIO_ENTRIES: readonly PortfolioEntry[] = [
  {
    id: "ember-and-oak",
    index: "01",
    slug: "the-ember-and-oak",
    liveHref: "https://loswood-8c6o.vercel.app/",
    demoUrl: "https://loswood-8c6o.vercel.app/",
    title: "The Ember & Oak",
    kind: "Concept Demonstration",
    projectType: "Concept Demonstration",
    status: "Concept Project · Deployed",
    featured: true,
    category: "Restaurant & Cafe",
    displayCategory: "Restaurant & Cafe",
    positioning: "A luxury specialty coffee house website concept",
    serviceSlug: "website-development",
    recommendedPackageId: "professional-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Siliguri, West Bengal",
    summary:
      "An immersive digital experience created for specialty coffee houses and boutique cafés. The design combines premium visual storytelling, an interactive menu experience, curated photography, and reservation enquiry features to help hospitality brands create a stronger online presence.",
    description:
      "An immersive digital experience created for specialty coffee houses and boutique cafés. The design combines premium visual storytelling, an interactive menu experience, curated photography, and reservation enquiry features to help hospitality brands create a stronger online presence.",
    projectObjective:
      "Demonstrate how a café can transform its digital presence into a premium customer experience.",
    businessChallenge:
      "Independent cafés often rely on cluttered PDF menus and static social profiles that fail to convey atmosphere, seasonal pours, or effortless table reservation enquiries on mobile phones.",
    designDirection:
      "Warm midnight espresso (#17120F) and deep coffee surfaces (#291C16) illuminated by burnished amber (#C68B52) accents, editorial Cormorant Garamond serif display headlines, subtle Motion scroll parallax, and a Three.js interactive 3D coffee bean centerpiece.",
    features: [
      "Premium café branding and visual identity",
      "Interactive 5-category menu experience (19 items in INR)",
      "Brand storytelling & three signature tasting sessions",
      "Asymmetric gallery with lightbox photography viewer",
      "Table reservation enquiry interface with date & hours validation",
      "Responsive desktop and mobile layouts",
    ],
    architectureNotes: [
      "Standalone Next.js 16 App Router project with Three.js WebGL roast medallion and reduced-motion SVG fallback.",
      "Reservation and contact forms are interactive portfolio demonstrations with zero external booking backend.",
      "Optimized static media assets stored locally with responsive sizing.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Three.js",
    ],
    idealBusinesses: [
      "Specialty coffee shops",
      "Independent cafés",
      "Artisan bakeries",
      "Boutique coffee houses",
      "Hospitality brands",
    ],
    thumbnail: "/images/portfolio/ember-and-oak/desktop-hero.png",
    screenshots: {
      desktop: "/images/portfolio/ember-and-oak/desktop-hero.png",
      desktopSecondary: "/images/portfolio/ember-and-oak/desktop-menu.png",
      mobile: "/images/portfolio/ember-and-oak/mobile.png",
      cover: "/images/portfolio/ember-and-oak/cover.jpg",
    },
    mockup: {
      brandName: "THE EMBER & OAK",
      urlDisplay: "concept · the-ember-and-oak",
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
        label: "Opening hours · Demo",
        value: "8:00 AM – 11:00 PM",
        cta: "Reserve Demo Table",
      },
    },
  },
  {
    id: "maison-aurelia",
    index: "02",
    slug: "maison-aurelia",
    liveHref: "https://loswood-ipmj.vercel.app/",
    demoUrl: "https://loswood-ipmj.vercel.app/",
    title: "Maison Aurelia",
    kind: "Concept Demonstration",
    projectType: "Concept Demonstration",
    status: "Concept Project · Deployed",
    featured: true,
    category: "Restaurant & Cafe",
    displayCategory: "Restaurant & Hospitality",
    positioning: "A luxury fine dining restaurant website concept",
    serviceSlug: "website-development",
    recommendedPackageId: "premium-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Kolkata, West Bengal",
    summary:
      "A sophisticated restaurant website experience designed for premium dining brands. Featuring elegant editorial layouts, signature menu presentation, chef-led storytelling, private dining experiences, and reservation enquiry interfaces, it demonstrates how a restaurant can communicate exclusivity and quality online.",
    description:
      "A sophisticated restaurant website experience designed for premium dining brands. Featuring elegant editorial layouts, signature menu presentation, chef-led storytelling, private dining experiences, and reservation enquiry interfaces, it demonstrates how a restaurant can communicate exclusivity and quality online.",
    projectObjective:
      "Demonstrate how a fine-dining restaurant can communicate culinary craft, exclusivity, and private hospitality online while keeping menus and seating enquiries effortless on mobile.",
    businessChallenge:
      "Upscale restaurants frequently suffer from slow, dated websites or generic booking widgets that undermine the calm authority and tactile elegance guests experience inside the dining room.",
    designDirection:
      "Nocturnal obsidian surfaces (#11100E / #1A1815) paired with burnished bronze accents (#C5A46D), refined ivory serif typography, structured 5-course Chef's Table pacing, and quiet Motion choreography.",
    features: [
      "Luxury editorial visual design & custom bronze monogram",
      "Signature 5-course & 20-item INR menu presentation",
      "Interactive 5-course Chef's Table tasting journey",
      "Private dining salon showcase & enquiry workflow",
      "Reservation enquiry interface with Tuesday–Sunday seating rules",
      "Immersive gallery & responsive desktop/mobile layouts",
    ],
    architectureNotes: [
      "Standalone Next.js 16 App Router build with Cormorant Garamond & Plus Jakarta Sans self-hosted fonts.",
      "Reservation and private dining forms validate Monday closures and past dates client-side as a demonstration.",
      "Clearly labeled throughout as a concept demonstration with no real Kolkata street address or live booking backend.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    idealBusinesses: [
      "Fine dining restaurants",
      "Luxury restaurants",
      "Boutique hotels",
      "Premium hospitality brands",
      "Private dining venues",
    ],
    thumbnail: "/images/portfolio/maison-aurelia/cover.jpg",
    screenshots: {
      desktop: "/images/portfolio/maison-aurelia/desktop-menu.png",
      desktopSecondary: "/images/portfolio/maison-aurelia/cover.jpg",
      mobile: "/images/portfolio/maison-aurelia/mobile.png",
      cover: "/images/portfolio/maison-aurelia/private-dining.jpg",
    },
    mockup: {
      brandName: "MAISON AURELIA",
      urlDisplay: "concept · maison-aurelia",
      heroHeadline: "An Evening Beyond Ordinary.",
      heroSubhead:
        "Contemporary European fine dining concept · Tuesday–Sunday seatings.",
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
        { title: "The Midnight Wagyu Experience", meta: "Signature Creation · Marbled tenderloin", badge: "₹3,200" },
        { title: "Seared Scallops", meta: "Starter · Citrus beurre blanc", badge: "₹1,250" },
        { title: "Chef's Table Tasting", meta: "Courses I–V · Concept Progression", badge: "Tue–Sun" },
      ],
      mobileHighlight: {
        label: "Evening seatings · Demo",
        value: "7:00 PM – 10:30 PM",
        cta: "Reserve Your Experience",
      },
    },
  },
  {
    id: "bun-theory",
    index: "03",
    slug: "bun-theory",
    liveHref: "https://03-bun-theory.vercel.app/",
    demoUrl: "https://03-bun-theory.vercel.app/",
    title: "Bun Theory",
    kind: "Concept Demonstration",
    projectType: "Concept Demonstration",
    status: "Concept Project · Deployed",
    featured: true,
    category: "Food Business",
    displayCategory: "Food Business & Quick Service Restaurant",
    positioning: "A modern gourmet burger and food business website concept",
    serviceSlug: "ecommerce-development",
    recommendedPackageId: "ecommerce-website",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Siliguri QSR Concept",
    summary:
      "A bold digital storefront concept for modern food brands and quick-service restaurants. It combines interactive menu discovery, customizable burger experiences, cart management, promotional offers, and a simulated ordering journey to demonstrate how a food business can create a convenient branded experience online.",
    description:
      "A bold digital storefront concept for modern food brands and quick-service restaurants. It combines interactive menu discovery, customizable burger experiences, cart management, promotional offers, and a simulated ordering journey to demonstrate how a food business can create a convenient branded experience online.",
    projectObjective:
      "Demonstrate how a quick-service restaurant or food brand can turn hungry mobile visitors into direct online orders through interactive customization and frictionless cart flows.",
    businessChallenge:
      "Growing burger kitchens and cloud kitchens lose margin and brand loyalty when customers only know them through third-party delivery aggregators instead of a fast direct ordering storefront.",
    designDirection:
      "High-contrast dark-charcoal ground (#0B0B0B / #151515) energized by Theory Yellow accents (#FFD447) and warm cream typography (#F5F0E6), anchored by crisp burger photography and tactile layer controls.",
    features: [
      "Interactive 14-item food menu with category filtering & search",
      "6-layer custom burger builder with live stack preview & INR pricing",
      "Persistent shopping cart with distinct custom burger configurations",
      "Promotional code interface & delivery/pickup selection",
      "Demo checkout validation & 4-stage simulated order tracker",
      "Responsive mobile ordering experience",
    ],
    architectureNotes: [
      "Standalone Next.js 16 App Router project with React 19, TypeScript, Tailwind CSS v4, and Framer Motion.",
      "Cart state persists cleanly via browser localStorage with promo-code and fee logic.",
      "Frontend-only simulation: zero live payment gateway or real kitchen dispatch is connected.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    idealBusinesses: [
      "Burger restaurants",
      "Food stalls",
      "Cloud kitchens",
      "QSR brands",
      "Takeaway businesses & food startups",
    ],
    thumbnail: "/images/portfolio/bun-theory/desktop-hero.png",
    screenshots: {
      desktop: "/images/portfolio/bun-theory/desktop-hero.png",
      desktopSecondary: "/images/portfolio/bun-theory/desktop-builder.png",
      mobile: "/images/portfolio/bun-theory/mobile.png",
      cover: "/images/portfolio/bun-theory/cover.jpg",
    },
    simulationDisclosure:
      "Frontend-only demonstration: Bun Theory's cart, promotional codes, checkout validation, and 4-stage order tracker are simulated on the client. No real payment gateway or live restaurant order processing is active.",
    mockup: {
      brandName: "BUN THEORY",
      urlDisplay: "concept · bun-theory",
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
        label: "Demo ordering · 14 items",
        value: "Custom Builder + Simulated Cart",
        cta: "Explore Menu",
      },
    },
  },
] as const;

export function getPortfolioBySlug(slug: string): PortfolioEntry | undefined {
  return PORTFOLIO_ENTRIES.find((entry) => entry.slug === slug);
}

export const FEATURED_PORTFOLIO_ENTRIES = PORTFOLIO_ENTRIES.filter(
  (entry) => entry.featured
);
