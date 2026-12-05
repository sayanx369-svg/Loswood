import type { ServiceSlug } from "./services";

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export type PackageId =
  | "basic-business"
  | "professional-business"
  | "premium-business"
  | "ecommerce-website"
  | "custom-ai-automation";

export interface AgencyPackage {
  id: PackageId;
  code: string;
  serviceSlug: ServiceSlug;
  name: string;
  startingPriceInr: number;
  priceLabel: string;
  originalPriceLabel?: string;
  recommendedCustomer: string;
  summary: string;
  pagesIncluded: string;
  basePageCount: number;
  designCustomization: string;
  mobileResponsiveness: string;
  contactForms: string;
  whatsappIntegration: string;
  googleMapsIntegration: string;
  seoSetup: string;
  performanceOptimization: string;
  securityConfig: string;
  revisions: string;
  deliveryTime: string;
  hostingArrangements: string;
  domainArrangements: string;
  maintenanceOptions: string;
  notIncluded: readonly string[];
  highlighted?: boolean;
}

export const AGENCY_PACKAGES: readonly AgencyPackage[] = [
  {
    id: "basic-business",
    code: "PKG-A",
    serviceSlug: "website-development",
    name: "Basic Business Website",
    startingPriceInr: 999,
    priceLabel: "₹999",
    originalPriceLabel: "₹5,600",
    recommendedCustomer:
      "Local businesses, clinics, tutors, and solo consultants launching their first credible web presence",
    summary:
      "A crisp, fast multi-page website covering your core business overview, services, location, and direct enquiry channels.",
    pagesIncluded: "1 to 5 pages (Home, About, Services, Contact, Policy)",
    basePageCount: 5,
    designCustomization: "Tailored Losewood editorial layout adapted to your brand colors and logo",
    mobileResponsiveness: "Responsive across phones, tablets, and desktops",
    contactForms: "1 validated enquiry form with spam protection",
    whatsappIntegration: "Click-to-chat WhatsApp button (optional, using your business number)",
    googleMapsIntegration: "Embedded Google Maps location card & directions link on request",
    seoSetup: "Page titles, meta descriptions, Open Graph tags, sitemap.xml & robots.txt",
    performanceOptimization: "Optimized Next.js static generation & compressed responsive images",
    securityConfig: "HTTPS/TLS, input sanitization, honeypot trap & API rate limiting",
    revisions: "2 structured revision rounds during staging review",
    deliveryTime: "7 to 10 business days after content confirmation",
    hostingArrangements: "Deployed on your Vercel account (free Hobby tier suitable for most small sites)",
    domainArrangements: "Domain purchased separately by client (~₹900–₹1,500/yr); DNS connection included",
    maintenanceOptions: "Optional Essential Care (₹2,999/mo) or ad-hoc updates billed by scope",
    notIncluded: [
      "Domain registration fees and paid third-party hosting upgrades",
      "Full brand identity / logo design or professional copywriting from scratch",
      "Online payments, shopping cart, or booking calendar systems",
      "Guaranteed Google search rankings or paid ad campaign management",
    ],
  },
  {
    id: "professional-business",
    code: "PKG-B",
    serviceSlug: "website-development",
    name: "Professional Business Website",
    startingPriceInr: 4999,
    priceLabel: "₹4,999",
    originalPriceLabel: "₹14,999",
    recommendedCustomer:
      "Growing service businesses, restaurants, salons, gyms, and clinics wanting bespoke sections and stronger lead conversion",
    summary:
      "Custom-designed multi-page business website with tailored service breakdowns, structured FAQ/portfolio views, and multi-channel enquiries.",
    pagesIncluded: "6 to 10 pages with dedicated service or menu/treatment views",
    basePageCount: 8,
    designCustomization: "Custom section hierarchy, typography pairing, and interactive UI components",
    mobileResponsiveness: "Mobile-first conversion layout with sticky actions & tested touch targets",
    contactForms: "Contact form + structured project/booking enquiry form with email routing",
    whatsappIntegration: "Contextual WhatsApp enquiry links pre-filled by service or page",
    googleMapsIntegration: "Interactive location & opening-hours block with Google Maps link",
    seoSetup: "Structured JSON-LD LocalBusiness/Service schema, per-page metadata & sitemap",
    performanceOptimization: "Core Web Vitals tuning, zero-CLS media sizing & font subsetting",
    securityConfig: "HTTPS, strict TypeScript validation, honeypot, timing check & rate limits",
    revisions: "3 structured revision rounds prior to launch sign-off",
    deliveryTime: "2 to 3 weeks",
    hostingArrangements: "Client-owned Vercel deployment with staging preview URLs for every update",
    domainArrangements: "Separate domain owned by client; full DNS & SSL verification included",
    maintenanceOptions: "Optional Essential (₹2,999/mo) or Growth (₹5,999/mo) maintenance plan",
    notIncluded: [
      "Domain purchase/renewal fees and paid third-party SaaS subscriptions",
      "Full e-commerce cart/checkout or live payment gateway integration",
      "Custom backend CRM/admin dashboard (available in separate phase)",
      "Commercial stock photography licenses or on-site photography",
    ],
    highlighted: true,
  },
  {
    id: "premium-business",
    code: "PKG-C",
    serviceSlug: "website-development",
    name: "Premium Business Website",
    startingPriceInr: 9999,
    priceLabel: "₹9,999",
    originalPriceLabel: "₹29,999",
    recommendedCustomer:
      "Established companies, agencies, B2B firms, and multi-location brands needing custom interactive tools and deeper content systems",
    summary:
      "Comprehensive custom web platform featuring interactive calculators or estimators, rich case-study layouts, CMS-ready structure, and full accessibility QA.",
    pagesIncluded: "10 to 18 pages including dynamic detail templates",
    basePageCount: 14,
    designCustomization: "Bespoke architectural design system, custom SVG diagrams & subtle motion",
    mobileResponsiveness: "Full desktop, tablet, and mobile QA across all interactive modules",
    contactForms: "Multi-step scoping forms, conditional logic & webhook/CRM-ready JSON payloads",
    whatsappIntegration: "Department/service-aware WhatsApp routing on request",
    googleMapsIntegration: "Multi-branch location directory with embedded maps & directions",
    seoSetup: "Technical SEO architecture, dynamic Open Graph images & rich JSON-LD schema",
    performanceOptimization: "Partial prerendering, bundle auditing & strict Core Web Vitals optimization",
    securityConfig: "CSP-ready headers, server validation, anti-spam protection & audit checks",
    revisions: "4 structured revision rounds with staging walkthroughs",
    deliveryTime: "3 to 5 weeks",
    hostingArrangements: "Client Vercel account (Pro recommended for commercial teams) + CI checks",
    domainArrangements: "Client-owned domain; multi-subdomain or redirect setup included",
    maintenanceOptions: "Includes 14 days post-launch stabilization; optional Growth Partner (₹5,999/mo)",
    notIncluded: [
      "Vercel Pro / CMS subscription fees and domain registration renewals",
      "Full multi-vendor marketplace or custom mobile iOS/Android native apps",
      "Paid AI API usage fees or custom ERP middleware outside agreed scope",
      "Guaranteed traffic, revenue, or search-position outcomes",
    ],
  },
  {
    id: "ecommerce-website",
    code: "PKG-D",
    serviceSlug: "ecommerce-development",
    name: "E-commerce Website",
    startingPriceInr: 14999,
    priceLabel: "₹14,999",
    originalPriceLabel: "₹39,999",
    recommendedCustomer:
      "D2C product brands, food & pantry labels, boutiques, and retail stores launching a fast online storefront",
    summary:
      "Complete custom storefront with product catalog, variant selection, persistent shopping cart, order workflows, and payment-ready architecture.",
    pagesIncluded: "Home, Shop/Catalog, Category views, Product Detail templates, Cart & Policies (up to 25 initial products)",
    basePageCount: 10,
    designCustomization: "Custom merchandising layout built around your product photography and specs",
    mobileResponsiveness: "Thumb-friendly mobile product filters, sticky buy bars & slide-over cart",
    contactForms: "Order/bulk enquiry forms + support contact workflow",
    whatsappIntegration: "Product-specific WhatsApp order/sizing question links on request",
    googleMapsIntegration: "Retail pickup / flagship store map block if applicable",
    seoSetup: "Product schema markup, clean category URLs, Open Graph product previews",
    performanceOptimization: "AVIF/WebP image sizing, fast client filtering & zero layout shift",
    securityConfig: "Strict input validation, zero unsafe card storage, HTTPS enforcement",
    revisions: "3 structured revision rounds",
    deliveryTime: "4 to 6 weeks",
    hostingArrangements: "Client Vercel + commerce backend (Shopify/headless or catalog config)",
    domainArrangements: "Client-owned domain with SSL and canonical storefront routing",
    maintenanceOptions: "Recommended Growth Partner (₹5,999/mo) for ongoing catalog & seasonal updates",
    notIncluded: [
      "Live payment gateway activation in this phase (Razorpay integration scoped separately once ready)",
      "Uploading more than 25 initial SKUs (bulk CSV/catalog entry quoted separately)",
      "Courier/logistics third-party subscription fees and GST accounting software",
      "Marketplace multi-seller dashboards or warehouse ERP customization",
    ],
  },
  {
    id: "custom-ai-automation",
    code: "PKG-E",
    serviceSlug: "ai-automation",
    name: "Custom AI Automation Project",
    startingPriceInr: 5999,
    priceLabel: "₹5,999",
    originalPriceLabel: "₹19,999",
    recommendedCustomer:
      "Small and mid-sized businesses wanting to automate enquiry triage, WhatsApp/email routing, or repetitive data workflows safely",
    summary:
      "Targeted AI and webhook automation engineered with strict schema validation, human-in-the-loop review, and zero black-box promises.",
    pagesIncluded: "Scope covers workflow endpoints, webhooks & 1–2 internal trigger/review views (not a full public website)",
    basePageCount: 2,
    designCustomization: "Clean operational configuration or review interface where required",
    mobileResponsiveness: "Responsive admin/review views where a UI trigger is included",
    contactForms: "Connects to your existing or Losewood-built enquiry forms",
    whatsappIntegration: "Webhook-ready structure for authorized WhatsApp Business API providers",
    googleMapsIntegration: "Not applicable unless workflow enriches location/service-area data",
    seoSetup: "Not applicable for backend workflows (included if paired with a website package)",
    performanceOptimization: "Low-latency API calls, timeout handling & bounded token budgets",
    securityConfig: "Environment-isolated API keys, webhook signature checks & rate limiting",
    revisions: "2 workflow tuning rounds during live staging test",
    deliveryTime: "2 to 4 weeks depending on external API access",
    hostingArrangements: "Serverless Vercel routes / n8n / client cloud instance",
    domainArrangements: "Runs on your existing domain or API subdomain",
    maintenanceOptions: "Includes 14 days post-launch monitoring; optional monthly care for prompt/API updates",
    notIncluded: [
      "Ongoing third-party LLM API token costs (OpenAI/Gemini billed directly to client keys)",
      "WhatsApp Business API provider fees (e.g., Meta/Gupshup/Interakt)",
      "Unverified autonomous chatbots operating without guardrails or fallback rules",
      "Full public marketing website (pair with Packages A–C if a new website is also needed)",
    ],
  },
] as const;

export interface AddOnOption {
  id: string;
  name: string;
  priceInr: number;
  priceLabel: string;
  description: string;
}

export const OPTIONAL_ADDONS: readonly AddOnOption[] = [
  {
    id: "extra-pages",
    name: "Additional custom pages",
    priceInr: 2000,
    priceLabel: "₹2,000 / page",
    description: "Extra custom-structured pages beyond the package baseline.",
  },
  {
    id: "custom-animations",
    name: "Custom animations & motion polish",
    priceInr: 6000,
    priceLabel: "₹6,000",
    description: "Measured page transitions, scroll reveals, and interactive state polish.",
  },
  {
    id: "advanced-seo",
    name: "Advanced technical & local SEO setup",
    priceInr: 8000,
    priceLabel: "₹8,000",
    description: "Deep schema markup, local area landing templates, and search console setup.",
  },
  {
    id: "booking-system",
    name: "Booking & appointment flow",
    priceInr: 9000,
    priceLabel: "₹9,000",
    description: "Structured time-slot or table reservation enquiry & calendar integration.",
  },
  {
    id: "online-ordering",
    name: "Online ordering / menu request cart",
    priceInr: 12000,
    priceLabel: "₹12,000",
    description: "Itemized menu or takeaway order builder routed to WhatsApp/email.",
  },
  {
    id: "payment-integration",
    name: "Payment gateway setup (future phase)",
    priceInr: 7500,
    priceLabel: "₹7,500",
    description: "Razorpay / checkout webhook preparation when your merchant account is ready.",
  },
  {
    id: "ecommerce-features",
    name: "Extended e-commerce features",
    priceInr: 10000,
    priceLabel: "₹10,000",
    description: "Advanced attribute filtering, bundle builders, or wishlists.",
  },
  {
    id: "ai-chatbot",
    name: "Scoped AI enquiry assistant",
    priceInr: 14000,
    priceLabel: "₹14,000",
    description: "Guided FAQ & lead-qualification assistant trained strictly on your approved docs.",
  },
  {
    id: "business-automation",
    name: "Business workflow automation",
    priceInr: 15000,
    priceLabel: "₹15,000",
    description: "Automated CRM/Sheet logging, notification routing, and status alerts.",
  },
  {
    id: "monthly-maintenance",
    name: "Monthly maintenance (Essential start)",
    priceInr: 2999,
    priceLabel: "₹2,999 / mo",
    description: "Monthly patches, uptime monitoring, and up to 2 hours of content/UI edits.",
  },
] as const;

export interface MaintenancePlan {
  id: "none" | "essential" | "growth";
  name: string;
  priceInr: number;
  priceLabel: string;
  hoursIncluded: string;
  summary: string;
  included: readonly string[];
}

export const MAINTENANCE_PLANS: readonly MaintenancePlan[] = [
  {
    id: "essential",
    name: "Essential Care",
    priceInr: 2999,
    priceLabel: "₹2,999",
    hoursIncluded: "Up to 2 hours / month",
    summary:
      "Steady monthly upkeep to keep your website updated, monitored, and responsive.",
    included: [
      "Monthly Next.js, package & security updates",
      "Weekly form submission & uptime verification",
      "Up to 2 hours of text, price, or image updates",
      "1 business day response (Mon–Sat, IST)",
    ],
  },
  {
    id: "growth",
    name: "Growth Partner",
    priceInr: 5999,
    priceLabel: "₹5,999",
    hoursIncluded: "Up to 5 hours / month",
    summary:
      "Ongoing design and engineering capacity for active businesses updating offers or adding sections.",
    included: [
      "Everything in Essential Care",
      "Up to 5 hours of new sections, UI refinements, or automation tweaks",
      "Staging preview deployments before every live release",
      "Quarterly performance, link & accessibility review",
    ],
  },
] as const;

export const DESIRED_FEATURES = [
  { id: "whatsapp", label: "WhatsApp enquiry button", priceInr: 0, note: "Included" },
  { id: "google-maps", label: "Google Maps location embed", priceInr: 0, note: "Included" },
  { id: "multi-form", label: "Custom multi-step enquiry form", priceInr: 2500, note: "+₹2,500" },
  { id: "cms-blog", label: "Editable blog / updates section", priceInr: 5000, note: "+₹5,000" },
  { id: "multilingual", label: "Bilingual content support", priceInr: 6500, note: "+₹6,500" },
] as const;

export const DOMAIN_OPTIONS = [
  { id: "own-domain", label: "I already own a domain (connect DNS only)", priceNote: "₹0 studio fee" },
  { id: "need-guidance", label: "I need guidance purchasing a new domain under my name", priceNote: "Registrar fee ~₹900–₹1,500/yr paid directly" },
] as const;

export const HOSTING_OPTIONS = [
  { id: "client-vercel", label: "Deploy on my own Vercel account (Recommended — full ownership)", priceNote: "Free Hobby or ₹1,700+/mo Pro direct" },
  { id: "managed-setup", label: "Help set up and configure hosting during handover", priceNote: "Included in build" },
] as const;

export interface EstimateInput {
  packageId: PackageId;
  requestedPages: number;
  selectedFeatureIds: string[];
  selectedAddOnIds: string[];
  maintenanceId: "none" | "essential" | "growth";
}

export interface EstimateResult {
  packageBaseInr: number;
  extraPagesCount: number;
  extraPagesCostInr: number;
  featuresCostInr: number;
  addOnsCostInr: number;
  oneTimeLowInr: number;
  oneTimeHighInr: number;
  monthlyRetainerInr: number;
}

export function calculateProjectEstimate(input: EstimateInput): EstimateResult {
  const pkg =
    AGENCY_PACKAGES.find((p) => p.id === input.packageId) ?? AGENCY_PACKAGES[1];

  const extraPagesCount = Math.max(0, input.requestedPages - pkg.basePageCount);
  const extraPagesCostInr =
    pkg.id === "custom-ai-automation" ? 0 : extraPagesCount * 2000;

  const featuresCostInr = DESIRED_FEATURES.filter((f) =>
    input.selectedFeatureIds.includes(f.id)
  ).reduce((sum, f) => sum + f.priceInr, 0);

  const addOnsCostInr = OPTIONAL_ADDONS.filter(
    (a) => a.id !== "monthly-maintenance" && input.selectedAddOnIds.includes(a.id)
  ).reduce((sum, a) => sum + a.priceInr, 0);

  const oneTimeLowInr =
    pkg.startingPriceInr + extraPagesCostInr + featuresCostInr + addOnsCostInr;
  const oneTimeHighInr = Math.round((oneTimeLowInr * 1.15) / 500) * 500;

  const monthlyRetainerInr =
    input.maintenanceId === "essential"
      ? 2999
      : input.maintenanceId === "growth"
      ? 5999
      : 0;

  return {
    packageBaseInr: pkg.startingPriceInr,
    extraPagesCount,
    extraPagesCostInr,
    featuresCostInr,
    addOnsCostInr,
    oneTimeLowInr,
    oneTimeHighInr,
    monthlyRetainerInr,
  };
}

export const COMMERCIAL_TERMS = [
  {
    title: "Administrator-approved final quote",
    detail:
      "Estimator figures show realistic starting ranges in INR. Every project receives a formal written Statement of Work approved before billing.",
  },
  {
    title: "50% kickoff / 50% delivery",
    detail:
      "Standard project builds are billed 50% at kickoff and 50% upon staging approval before final production handover.",
  },
  {
    title: "Transparent third-party costs",
    detail:
      "Domain renewals, paid hosting upgrades, and third-party AI API usage are paid directly under your own accounts without hidden markups.",
  },
  {
    title: "GST & invoicing",
    detail:
      "Listed starting prices exclude applicable taxes where required. Proper itemized invoices are issued for every engagement.",
  },
] as const;
