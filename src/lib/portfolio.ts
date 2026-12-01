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

export interface MockupTheme {
  surface: string;
  card: string;
  ink: string;
  muted: string;
  accent: string;
  accentText: string;
}

export interface PortfolioEntry {
  index: string;
  slug: string;
  title: string;
  kind: PortfolioKind;
  category: PortfolioCategory;
  serviceSlug: ServiceSlug;
  recommendedPackageId: PackageId;
  year: string;
  domainOrLabel: string;
  summary: string;
  objective: string;
  featuresDelivered: readonly string[];
  architectureNotes: readonly string[];
  technologies: readonly string[];
  liveHref?: string;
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
    index: "01",
    slug: "losewood-agency-platform",
    title: "Losewood Agency Platform",
    kind: "Live Agency Build",
    category: "Business Websites",
    serviceSlug: "website-development",
    recommendedPackageId: "premium-business",
    year: "2026",
    domainOrLabel: "losewood.store · Live Platform",
    summary:
      "Losewood's own public website built in Next.js 16 App Router with Warm Stone Paper editorial typography, interactive INR package scoping, 45-question FAQ library, and spam-protected enquiry endpoints.",
    objective:
      "Communicate capabilities, transparent Indian-market INR pricing, and technical craft without generic agency templates or fabricated proof.",
    featuresDelivered: [
      "Custom Warm Stone Paper design system and vector brand suite",
      "Interactive INR scope estimator and 5-package comparison",
      "45-question categorized FAQ accordion with live search",
      "Server-validated contact & quote APIs with honeypot & rate limiting",
    ],
    architectureNotes: [
      "Prerendered with Next.js 16 Cache Components and Partial Prefetching.",
      "Custom dynamic Open Graph image generation via next/og.",
      "Zero external tracking bloat; WCAG AA contrast and keyboard focus verification.",
    ],
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Vercel"],
    liveHref: "/",
    mockup: {
      brandName: "LOSEWOOD",
      urlDisplay: "losewood.store",
      heroHeadline: "Websites, storefronts, and workflows built to hold up",
      heroSubhead:
        "Transparent INR packages from ₹14,999 with direct studio execution.",
      primaryAction: "Start a Project",
      secondaryAction: "View Pricing",
      theme: {
        surface: "#f7f4ee",
        card: "#fdfbf7",
        ink: "#1f1b16",
        muted: "#5e554a",
        accent: "#a23f1c",
        accentText: "#fdfbf7",
      },
      highlights: [
        { title: "Basic Business Site", meta: "1–5 pages · 7–10 days", badge: "₹14,999" },
        { title: "Professional Site", meta: "6–10 pages · 2–3 weeks", badge: "₹29,999" },
        { title: "E-commerce Store", meta: "Catalog + cart · 4–6 weeks", badge: "₹64,999" },
      ],
      mobileHighlight: {
        label: "Estimated scope",
        value: "₹29,999 · 2–3 weeks",
        cta: "Request Proposal",
      },
    },
  },
  {
    index: "02",
    slug: "kesar-hearth-bistro",
    title: "Kesar & Hearth Bistro",
    kind: "Concept Demonstration",
    category: "Restaurant & Cafe",
    serviceSlug: "website-development",
    recommendedPackageId: "professional-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Hospitality",
    summary:
      "A mobile-first restaurant & cafe concept website designed to replace slow PDF menus with fast filterable dishes, instant table-booking requests, and one-tap Google Maps directions.",
    objective:
      "Help neighborhood cafes and dining rooms convert phone visitors into table reservations and WhatsApp group bookings without third-party aggregator commissions.",
    featuresDelivered: [
      "Fast filterable dining & seasonal coffee menu (veg/vegan/allergen tags)",
      "Table reservation & private dining enquiry workflow",
      "Embedded Google Maps location card & opening hours",
      "Direct WhatsApp quick-booking button for mobile diners",
    ],
    architectureNotes: [
      "Eliminates heavy PDF downloads on 4G mobile networks.",
      "Menu items structured in typed JSON so prices update cleanly in minutes.",
      "LocalBusiness & Restaurant JSON-LD schema prepared for local search.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Google Maps Embed"],
    mockup: {
      brandName: "Kesar & Hearth",
      urlDisplay: "concept · kesarhearth.in",
      heroHeadline: "Wood-fired seasonal plates & single-estate filter coffee",
      heroSubhead:
        "Daily kitchen hours 12:00 PM – 11:00 PM · Indiranagar dining room.",
      primaryAction: "Reserve a Table",
      secondaryAction: "Browse Menu",
      theme: {
        surface: "#f6efe6",
        card: "#fffcf8",
        ink: "#231a14",
        muted: "#6b5a4d",
        accent: "#9e3b1f",
        accentText: "#fffcf8",
      },
      highlights: [
        { title: "Smoked Malai Paneer", meta: "Charred sourdough, herb oil", badge: "₹460" },
        { title: "Coorg Pour-Over Flight", meta: "Single estate medium roast", badge: "₹320" },
        { title: "Table for 4 · Tonight", meta: "8:00 PM · Courtyard", badge: "Available" },
      ],
      mobileHighlight: {
        label: "Tonight's seating",
        value: "7:30 PM / 8:30 PM",
        cta: "WhatsApp Table Request",
      },
    },
  },
  {
    index: "03",
    slug: "malabar-spice-pantry",
    title: "Malabar Spice Pantry",
    kind: "Concept Demonstration",
    category: "Food Business",
    serviceSlug: "ecommerce-development",
    recommendedPackageId: "ecommerce-website",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Specialty Food",
    summary:
      "A direct-to-consumer food business concept showcasing small-batch spice jars, harvest dates, pack-size selectors, and a lightweight WhatsApp/cart order builder.",
    objective:
      "Give artisan food makers, bakeries, and cloud kitchens an owned digital storefront with clear shelf-life details, bulk gifting enquiries, and zero marketplace fee erosion.",
    featuresDelivered: [
      "Pack-weight variant picker (100g / 250g / 500g) with live price update",
      "Harvest origin, FSSAI info block, and storage notes per SKU",
      "Festive corporate hamper & wholesale enquiry form",
      "Slide-over order bag with clean delivery pin-code check UI",
    ],
    architectureNotes: [
      "Zero-layout-shift product cards sized for consistent mobile grids.",
      "Pre-wired cart summary structure ready for Razorpay checkout activation.",
      "Clear separation between retail pack orders and B2B bulk enquiries.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Order Cart State"],
    mockup: {
      brandName: "Malabar Pantry",
      urlDisplay: "concept · malabarpantry.in",
      heroHeadline: "Single-harvest Wayanad spices packed to order",
      heroSubhead:
        "Small-batch black pepper, green cardamom, and stone-ground masalas.",
      primaryAction: "Shop Harvest",
      secondaryAction: "Bulk Enquiries",
      theme: {
        surface: "#f3f2eb",
        card: "#fbfaf5",
        ink: "#1c2419",
        muted: "#576152",
        accent: "#b45309",
        accentText: "#fbfaf5",
      },
      highlights: [
        { title: "Tellicherry Pepper 250g", meta: "2026 Harvest · Whole", badge: "₹540" },
        { title: "Alleppey Turmeric 200g", meta: "High curcumin · Ground", badge: "₹310" },
        { title: "4-Jar Kitchen Tin", meta: "Gift box ready", badge: "₹1,490" },
      ],
      mobileHighlight: {
        label: "Order bag · 2 items",
        value: "₹850 + shipping",
        cta: "Review Bag",
      },
    },
  },
  {
    index: "04",
    slug: "timberline-craft-goods",
    title: "Timberline Craft Goods",
    kind: "Concept Demonstration",
    category: "E-commerce",
    serviceSlug: "ecommerce-development",
    recommendedPackageId: "ecommerce-website",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Retail Storefront",
    summary:
      "An architectural e-commerce storefront concept for handcrafted deskware and home goods, featuring finish swatches, URL-synced catalog filters, and an accessible slide-over cart.",
    objective:
      "Show how Indian D2C lifestyle and homeware brands can deliver a high-craft shopping experience that loads fast on mid-range mobile devices.",
    featuresDelivered: [
      "Category & material finish filters synced cleanly with URL parameters",
      "Product detail specification sheet (dimensions, wood finish, care guide)",
      "Accessible slide-over shopping bag with quantity adjustments",
      "Structured Product schema markup for search visibility",
    ],
    architectureNotes: [
      "Separates fast frontend catalog browsing from hosted checkout handoff.",
      "Responsive image pipeline prevents cumulative layout shift during scroll.",
      "Built for keyboard navigation and screen-reader cart announcements.",
    ],
    technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "Storefront Pattern"],
    mockup: {
      brandName: "TIMBERLINE",
      urlDisplay: "concept · timberlinegoods.in",
      heroHeadline: "Solid walnut & brass desk objects for quiet workspaces",
      heroSubhead:
        "Made in small batches · Pan-India insured dispatch within 48 hours.",
      primaryAction: "Browse Catalog",
      secondaryAction: "Care Guide",
      theme: {
        surface: "#f5f1ea",
        card: "#ffffff",
        ink: "#1e1b18",
        muted: "#645d55",
        accent: "#7c3f23",
        accentText: "#ffffff",
      },
      highlights: [
        { title: "Walnut Monitor Shelf", meta: "Oiled finish · 90cm", badge: "₹6,400" },
        { title: "Brass Pen Rest", meta: "Machined solid brass", badge: "₹1,850" },
        { title: "Modular Desk Tray", meta: "Cork base · 3 sizes", badge: "₹2,200" },
      ],
      mobileHighlight: {
        label: "Walnut Shelf · Oiled",
        value: "₹6,400 · In stock",
        cta: "Add to Bag",
      },
    },
  },
  {
    index: "05",
    slug: "ironwood-strength-club",
    title: "Ironwood Strength Club",
    kind: "Concept Demonstration",
    category: "Fitness & Gym",
    serviceSlug: "website-development",
    recommendedPackageId: "professional-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Fitness Studio",
    summary:
      "A crisp fitness studio and strength coaching concept featuring weekly batch timetables, transparent membership tiers, coach credentials, and trial-pass booking.",
    objective:
      "Replace cluttered gym flyers and broken link-trees with a structured conversion site that turns local search visitors into booked trial assessments.",
    featuresDelivered: [
      "Weekly class & open-gym timetable filterable by morning/evening slot",
      "Transparent monthly and quarterly membership comparison in INR",
      "Trial session booking form with preferred batch & fitness goal",
      "Google Maps studio pin + direct WhatsApp trial confirmation",
    ],
    architectureNotes: [
      "High-contrast dark-slate accent panels paired with readable daylight schedules.",
      "Zero autoplay video banners that stall mobile page loads.",
      "Lead form validates phone/email and routes straight to coach inbox.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Schedule UI"],
    mockup: {
      brandName: "IRONWOOD CLUB",
      urlDisplay: "concept · ironwoodclub.in",
      heroHeadline: "Coached barbell training & conditioning in small batches",
      heroSubhead:
        "Max 10 athletes per coach · Morning & evening sessions Mon–Sat.",
      primaryAction: "Book Trial Session",
      secondaryAction: "View Schedule",
      theme: {
        surface: "#f2f3f1",
        card: "#ffffff",
        ink: "#151916",
        muted: "#525b54",
        accent: "#2f5d3a",
        accentText: "#ffffff",
      },
      highlights: [
        { title: "Foundations Batch", meta: "Mon / Wed / Fri · 7:00 AM", badge: "₹3,500/mo" },
        { title: "Strength & Conditioning", meta: "6 days · Coach-led", badge: "₹5,200/mo" },
        { title: "1-on-1 Assessment", meta: "45 min movement screen", badge: "₹600 trial" },
      ],
      mobileHighlight: {
        label: "Next open batch",
        value: "Tomorrow · 7:00 AM",
        cta: "Book Trial",
      },
    },
  },
  {
    index: "06",
    slug: "noor-studio-apothecary",
    title: "Noor Studio & Apothecary",
    kind: "Concept Demonstration",
    category: "Beauty & Salon",
    serviceSlug: "website-development",
    recommendedPackageId: "professional-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · Salon & Skin Care",
    summary:
      "A calm editorial salon & skincare studio concept organized by treatment menu, clear duration/INR pricing, stylist tiers, and appointment request scheduling.",
    objective:
      "Help independent salons and skin studios display transparent service menus and capture pre-qualified appointment bookings without manual DM back-and-forth.",
    featuresDelivered: [
      "Categorized treatment menu (Hair, Skin, Bridal, Grooming) with durations",
      "Appointment request form with preferred stylist & time window",
      "Location directions, parking notes, and hygiene standards section",
      "WhatsApp quick-booking handoff for repeat clients",
    ],
    architectureNotes: [
      "Warm alabaster palette designed to let studio photography breathe.",
      "Accessible accordion menu keeps mobile pages scannable without endless scrolling.",
      "Prepared for optional calendar booking add-on.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Booking Enquiry UI"],
    mockup: {
      brandName: "Noor Studio",
      urlDisplay: "concept · noorstudio.in",
      heroHeadline: "Botanical hair & skin care by appointment",
      heroSubhead:
        "Calm private suites · Transparent treatment durations and INR pricing.",
      primaryAction: "Request Appointment",
      secondaryAction: "Treatment Menu",
      theme: {
        surface: "#f8f4f0",
        card: "#fffdfb",
        ink: "#261d19",
        muted: "#6f5d55",
        accent: "#9a4a3a",
        accentText: "#fffdfb",
      },
      highlights: [
        { title: "Precision Cut & Finish", meta: "60 mins · Senior stylist", badge: "₹1,800" },
        { title: "Barrier Repair Facial", meta: "75 mins · Botanical actives", badge: "₹3,400" },
        { title: "Bridal Consultation", meta: "45 mins · Custom trial plan", badge: "₹1,200" },
      ],
      mobileHighlight: {
        label: "Weekend slots",
        value: "Sat 11:30 AM · 3:00 PM",
        cta: "Request Slot",
      },
    },
  },
  {
    index: "07",
    slug: "aravalli-structural-consultants",
    title: "Aravalli Structural Consultants",
    kind: "Concept Demonstration",
    category: "Business Websites",
    serviceSlug: "website-development",
    recommendedPackageId: "premium-business",
    year: "2026",
    domainOrLabel: "Concept Demonstration · B2B Engineering Firm",
    summary:
      "A B2B corporate website concept for a structural engineering consultancy featuring sector capabilities, downloadable credential specs, and tender/RFP enquiry routing.",
    objective:
      "Present technical credibility and clear procurement pathways for B2B service firms whose buyers evaluate competence before picking up the phone.",
    featuresDelivered: [
      "Sector capability matrix (Commercial, Industrial, Retrofit, Audits)",
      "Structured project specification archive with filterable disciplines",
      "RFP / consultation intake form with project-type routing",
      "Accessible typography and print-ready capability sheets",
    ],
    architectureNotes: [
      "Strict tabular layout for technical specifications and certifications.",
      "Multi-step intake splits tender enquiries from general career queries.",
      "Built for fast corporate network loading and clean desktop/tablet layout.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Structured Forms"],
    mockup: {
      brandName: "ARAVALLI STRUCTURAL",
      urlDisplay: "concept · aravallistructural.in",
      heroHeadline: "Structural engineering & seismic retrofit for commercial builds",
      heroSubhead:
        "Peer reviews, steel & RCC design, and structural safety audits.",
      primaryAction: "Submit RFP Brief",
      secondaryAction: "Capabilities",
      theme: {
        surface: "#f2f4f7",
        card: "#ffffff",
        ink: "#141b24",
        muted: "#4d5969",
        accent: "#1e4b7a",
        accentText: "#ffffff",
      },
      highlights: [
        { title: "Seismic Retrofit Audits", meta: "IS 1893 compliance reviews", badge: "Sector 01" },
        { title: "Industrial Steel Frames", meta: "Long-span warehouse specs", badge: "Sector 02" },
        { title: "Peer Design Review", meta: "Independent verification", badge: "Sector 03" },
      ],
      mobileHighlight: {
        label: "Tender desk",
        value: "Response in 1 business day",
        cta: "Send Brief",
      },
    },
  },
  {
    index: "08",
    slug: "intake-triage-routing-engine",
    title: "Enquiry Triage & Intake Pipeline",
    kind: "Internal Reference System",
    category: "AI Automation",
    serviceSlug: "ai-automation",
    recommendedPackageId: "custom-ai-automation",
    year: "2026",
    domainOrLabel: "Internal Reference System · AI Automation",
    summary:
      "Losewood's internal TypeScript automation reference that parses incoming website/WhatsApp briefs into typed scopes, flags missing context, and prepares an owner-approved draft reply.",
    objective:
      "Demonstrate practical, low-risk AI business automation where structured JSON validation and human review prevent hallucinated pricing or unapproved promises.",
    featuresDelivered: [
      "Typed JSON schema classifier mapping raw messages to service packages",
      "Missing-information detector highlighting questions to ask back",
      "Human-in-the-loop approval queue before any email/WhatsApp reply sends",
      "Deterministic fallback routing and webhook retry logging",
    ],
    architectureNotes: [
      "Enforces strict schema checks so malformed LLM outputs never hit CRM tables.",
      "Client-owned API keys isolate token costs and protect zero-training settings.",
      "Compatible with Vercel serverless routes, Supabase, and n8n webhooks.",
    ],
    technologies: ["TypeScript", "JSON Schema", "Webhook Queue", "n8n-ready"],
    mockup: {
      brandName: "LOSEWOOD TRIAGE",
      urlDisplay: "internal · automation/triage",
      heroHeadline: "Structured lead routing with explicit human sign-off",
      heroSubhead:
        "Form & WhatsApp intake → Typed classification → Draft review queue.",
      primaryAction: "Approve Draft",
      secondaryAction: "Inspect JSON",
      theme: {
        surface: "#181614",
        card: "#221f1c",
        ink: "#efe9de",
        muted: "#aba396",
        accent: "#d96b43",
        accentText: "#181614",
      },
      highlights: [
        { title: "Package Match", meta: "Professional Business (₹29,999)", badge: "0.94 conf" },
        { title: "Detected Needs", meta: "8 pages · WhatsApp · Maps", badge: "Parsed" },
        { title: "Approval Gate", meta: "Awaiting owner review", badge: "Human check" },
      ],
      mobileHighlight: {
        label: "Queue · 1 pending",
        value: "Ref #LW-Q-4821",
        cta: "Review Draft",
      },
    },
  },
] as const;

export function getPortfolioBySlug(slug: string): PortfolioEntry | undefined {
  return PORTFOLIO_ENTRIES.find((entry) => entry.slug === slug);
}
