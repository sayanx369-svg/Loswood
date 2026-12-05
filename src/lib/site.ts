const instagramHref =
  process.env.NEXT_PUBLIC_LOSEWOOD_INSTAGRAM?.trim() ||
  "https://www.instagram.com/losewoodweb/";

export const SITE = {
  name: "Losewood",
  domain: "https://losewood.store",
  hostname: "losewood.store",
  email: "hellolosewood@gmail.com",
  tagline: "Custom websites, storefronts, and practical AI workflows built to hold up",
  description:
    "Losewood is a digital studio helping Indian businesses and growing brands launch custom Next.js websites, e-commerce stores, and practical AI enquiry automations with transparent INR pricing.",
  responseWindow: "Within 1 business day (Mon–Sat, IST)",
  availability: "Accepting projects · India & remote",
  lastUpdatedLegal: "December 1, 2026",
  instagramUsername: "LosewoodWeb",
  instagramHandle: "@LosewoodWeb",
  instagramHref,
  whatsappNumber: "",
  whatsappStatus: "Coming Soon",
  whatsappHref: "",
  socialLinks: [
    { label: "Instagram", handle: "@LosewoodWeb", href: instagramHref },
    process.env.NEXT_PUBLIC_LOSEWOOD_LINKEDIN
      ? {
          label: "LinkedIn",
          handle: "Losewood",
          href: process.env.NEXT_PUBLIC_LOSEWOOD_LINKEDIN,
        }
      : null,
    process.env.NEXT_PUBLIC_LOSEWOOD_X
      ? { label: "X", handle: "Losewood", href: process.env.NEXT_PUBLIC_LOSEWOOD_X }
      : null,
  ].filter(
    (item): item is { label: string; handle: string; href: string } =>
      item !== null
  ),
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COLUMNS = {
  studio: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
  ],
  enquiries: [
    { label: "Start a Project", href: "/quote" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
} as const;

export interface JourneyStep {
  step: string;
  phase: "Discovery" | "Proposal" | "Build" | "Handover";
  title: string;
  detail: string;
}

export const CUSTOMER_JOURNEY: readonly JourneyStep[] = [
  {
    step: "01",
    phase: "Discovery",
    title: "Visit Losewood",
    detail: "Review our capabilities, real portfolio concepts, and working style.",
  },
  {
    step: "02",
    phase: "Discovery",
    title: "Explore services",
    detail: "Identify whether you need a website, storefront, automation, or monthly care.",
  },
  {
    step: "03",
    phase: "Discovery",
    title: "Compare INR packages",
    detail: "Review transparent packages, inclusions, exclusions, and add-ons.",
  },
  {
    step: "04",
    phase: "Discovery",
    title: "Select package or custom scope",
    detail: "Choose pages, features, domain/hosting setup, and maintenance options.",
  },
  {
    step: "05",
    phase: "Proposal",
    title: "Submit project enquiry",
    detail: "Send your structured scope via our validated, spam-protected form.",
  },
  {
    step: "06",
    phase: "Proposal",
    title: "Receive acknowledgement",
    detail: "Get an instant reference number and response within 1 business day (Mon–Sat, IST).",
  },
  {
    step: "07",
    phase: "Proposal",
    title: "Discuss requirements",
    detail: "Align on goals, copy/assets, WhatsApp/Maps needs, and realistic timeline.",
  },
  {
    step: "08",
    phase: "Proposal",
    title: "Receive detailed proposal",
    detail: "Review an itemized written Statement of Work with fixed INR pricing.",
  },
  {
    step: "09",
    phase: "Proposal",
    title: "Approve project scope",
    detail: "Confirm deliverables, revision count, and milestone schedule in writing.",
  },
  {
    step: "10",
    phase: "Proposal",
    title: "Complete milestone payment",
    detail: "Handled via invoice or upcoming approved payment integration (not active on site yet).",
  },
  {
    step: "11",
    phase: "Build",
    title: "Start development",
    detail: "Engineering begins in Next.js, TypeScript, and Tailwind with responsive QA.",
  },
  {
    step: "12",
    phase: "Build",
    title: "Review staging preview",
    detail: "Test live preview links on your phone and desktop and request scoped revisions.",
  },
  {
    step: "13",
    phase: "Handover",
    title: "Approve final delivery",
    detail: "Sign off on the finished site, domain connection, and production verification.",
  },
  {
    step: "14",
    phase: "Handover",
    title: "Receive access & documentation",
    detail: "Receive full repository, hosting access, and plain-language handover notes per your agreement.",
  },
] as const;

export interface OwnershipItem {
  index: string;
  title: string;
  summary: string;
}

export const OWNERSHIP_TRANSPARENCY: readonly OwnershipItem[] = [
  {
    index: "01",
    title: "Domain vs. hosting explained simply",
    summary:
      "A domain (like yourbusiness.in) is your website address; hosting is the server infrastructure where your website files and forms run. They are separate services.",
  },
  {
    index: "02",
    title: "Separate registration, zero markups",
    summary:
      "Domain registration is separate from website development unless explicitly added to a written agreement. We guide you to register under your own account so you never lose control.",
  },
  {
    index: "03",
    title: "Connect existing domains without transfer",
    summary:
      "Already own a domain on GoDaddy, Namecheap, or Cloudflare? We connect it to your new website via DNS records without transferring ownership away from you.",
  },
  {
    index: "04",
    title: "Renewal & code handover clarity",
    summary:
      "You remain responsible for your domain and hosting renewals unless covered under a separate managed agreement. Upon final milestone settlement, custom website code and configured access are handed over according to the signed project scope.",
  },
] as const;
