export type ServiceSlug =
  | "website-development"
  | "ecommerce-development"
  | "ai-automation"
  | "website-maintenance";

export interface ServiceDefinition {
  index: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  startingPrice: string;
  timeline: string;
  idealFor: string;
  deliverables: readonly string[];
  stack: readonly string[];
  previewPanel: {
    heading: string;
    caption: string;
    rows: readonly { label: string; value: string }[];
  };
}

export const SERVICES: readonly ServiceDefinition[] = [
  {
    index: "01",
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    summary:
      "Custom Next.js and TypeScript websites engineered for mobile clarity, WhatsApp enquiries, and local search readiness.",
    description:
      "We design and build fast, reliable business websites from scratch rather than reskinning bloated templates. Every site is tuned for Indian mobile connections, clear customer calls-to-action, and straightforward ownership.",
    startingPrice: "₹14,999",
    timeline: "7 days to 5 weeks",
    idealFor: "Local businesses, clinics, restaurants, consultants, and growing service brands",
    deliverables: [
      "Custom layout structured around your services and buyer journey",
      "Mobile-first Next.js App Router and TypeScript frontend",
      "Validated contact & quote forms with spam protection",
      "Optional WhatsApp enquiry link & Google Maps integration",
      "Technical SEO metadata, sitemap, robots, and clean semantic HTML",
      "Production Vercel deployment and plain-language handover guide",
    ],
    stack: ["Next.js App Router", "TypeScript", "Tailwind CSS", "Vercel"],
    previewPanel: {
      heading: "Business website architecture",
      caption: "Built for mobile speed and direct customer enquiries",
      rows: [
        { label: "Starting package", value: "Basic from ₹14,999" },
        { label: "Lead capture", value: "Forms + WhatsApp + Maps" },
        { label: "SEO baseline", value: "Metadata, sitemap, schema" },
        { label: "Ownership", value: "Your domain & code repository" },
      ],
    },
  },
  {
    index: "02",
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    summary:
      "Focused online storefronts with fast catalog browsing, variant selection, and clean checkout architecture.",
    description:
      "Your online store should feel effortless on a budget smartphone without heavy scripts slowing down product pages. We engineer custom storefronts with clear product specs, cart state, and payment-ready workflows.",
    startingPrice: "₹64,999",
    timeline: "4 to 6 weeks",
    idealFor: "D2C brands, specialty food businesses, salons, and retail stores selling online",
    deliverables: [
      "Collection, category filter, and product variant architecture",
      "Mobile-friendly slide-over cart and order summary flow",
      "Zero-layout-shift product galleries and structured metadata",
      "Shipping, tax/GST display, and order notification structure",
      "Architecture prepared for future Razorpay / provider checkout",
      "Admin/owner training documentation for catalog management",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Commerce APIs"],
    previewPanel: {
      heading: "Storefront engineering blueprint",
      caption: "Fast catalog browsing designed for Indian mobile shoppers",
      rows: [
        { label: "Package baseline", value: "E-commerce from ₹64,999" },
        { label: "Catalog setup", value: "Up to 25 initial products" },
        { label: "Cart UX", value: "Accessible drawer & variant state" },
        { label: "Payment readiness", value: "Razorpay-ready architecture" },
      ],
    },
  },
  {
    index: "03",
    slug: "ai-automation",
    title: "AI Business Automation",
    shortTitle: "AI Automation",
    summary:
      "Practical workflow automation that sorts incoming enquiries, drafts structured replies, and keeps humans in control.",
    description:
      "Instead of gimmicky chatbots that hallucinate answers, we build structured operational workflows: routing customer enquiries, summarizing leads into your inbox or CRM, and automating repetitive office steps with clear guardrails.",
    startingPrice: "₹24,999",
    timeline: "2 to 4 weeks",
    idealFor: "Teams losing hours every week sorting enquiries, manual follow-ups, and spreadsheets",
    deliverables: [
      "Workflow discovery to isolate high-friction manual steps",
      "Schema-validated classification and enquiry extraction",
      "Webhook connections across forms, email, Sheets, or CRM",
      "Human-approval checkpoints before customer-facing messages send",
      "Error alerts, rate limits, and deterministic fallback logic",
      "Complete workflow documentation and API cost transparency",
    ],
    stack: ["TypeScript", "Structured JSON Schemas", "Webhooks", "n8n-ready"],
    previewPanel: {
      heading: "Enquiry & workflow automation",
      caption: "Structured routing with explicit human approval gates",
      rows: [
        { label: "Starting project", value: "Custom AI from ₹24,999" },
        { label: "Validation", value: "Strict typed JSON outputs" },
        { label: "Safety", value: "Human review before outbound send" },
        { label: "API billing", value: "Direct client-owned API keys" },
      ],
    },
  },
  {
    index: "04",
    slug: "website-maintenance",
    title: "Website Maintenance",
    shortTitle: "Maintenance",
    summary:
      "Dependable monthly website care covering security updates, uptime checks, bug fixes, and content updates.",
    description:
      "Websites need steady care after launch as browsers, packages, and third-party APIs evolve. Our optional monthly maintenance plans keep your site healthy and give you fast turnaround for day-to-day updates.",
    startingPrice: "₹2,999 / mo",
    timeline: "Month-to-month",
    idealFor: "Businesses with live production sites wanting steady reliability without hiring in-house",
    deliverables: [
      "Monthly framework, dependency, and security patch verification",
      "Production uptime and contact-form delivery health checks",
      "Staging preview testing before merging updates live",
      "Monthly allocation for text, image, pricing, or section updates",
      "Priority issue investigation within 1 business day (Mon–Sat, IST)",
      "Plain-language monthly maintenance summary",
    ],
    stack: ["Vercel", "GitHub CI", "TypeScript Checks", "Browser QA"],
    previewPanel: {
      heading: "Monthly care & support",
      caption: "Optional retainers with 14-day cancellation flexibility",
      rows: [
        { label: "Essential Care", value: "₹2,999 / mo (up to 2 hrs)" },
        { label: "Growth Partner", value: "₹5,999 / mo (up to 5 hrs)" },
        { label: "Response SLA", value: "1 business day (Mon–Sat, IST)" },
        { label: "Lock-in", value: "None · Cancel with 14 days notice" },
      ],
    },
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
