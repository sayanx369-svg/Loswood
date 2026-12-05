export interface FaqItem {
  id: string;
  number: number;
  question: string;
  answer: string;
}

export interface FaqCategory {
  code: string;
  title: string;
  items: readonly FaqItem[];
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  {
    code: "A",
    title: "General",
    items: [
      {
        id: "what-is-losewood",
        number: 1,
        question: "What is Losewood?",
        answer:
          "Losewood is a digital studio operating at losewood.store that designs and builds custom business websites, e-commerce storefronts, and practical AI enquiry automations using modern web engineering (Next.js, TypeScript, and Tailwind CSS).",
      },
      {
        id: "what-services",
        number: 2,
        question: "What services does Losewood provide?",
        answer:
          "We focus on four core services: custom Website Development, E-commerce Development, AI Business Automation, and ongoing Website Maintenance.",
      },
      {
        id: "who-can-work",
        number: 3,
        question: "Who can work with Losewood?",
        answer:
          "We work with Indian small businesses, local service providers, restaurants, salons, fitness studios, D2C product brands, and B2B firms, as well as remote international teams looking for structured web builds.",
      },
      {
        id: "small-business-fit",
        number: 4,
        question: "Can I hire Losewood if I have a small business?",
        answer:
          "Yes. Our Basic Business Website package starts at ₹999 (Launch Offer, normally ₹5,600) specifically so local businesses, clinics, cafes, and solo founders can get a fast, custom-built site without agency bloat.",
      },
      {
        id: "how-to-start",
        number: 5,
        question: "How do I start a project?",
        answer:
          "Select a starting package or configure your custom scope on our Start a Project page (/quote), or send a note through our Contact page (/contact). We reply within 1 business day (Mon–Sat, IST) to confirm requirements and prepare a written proposal.",
      },
      {
        id: "custom-website-request",
        number: 6,
        question: "Can I request a custom website?",
        answer:
          "Yes. Every Losewood website is built to fit your business content and workflow rather than forcing you into a generic template. You can customize page counts, features, and add-ons directly in our scope estimator.",
      },
    ],
  },
  {
    code: "B",
    title: "Pricing and Payments",
    items: [
      {
        id: "website-cost",
        number: 7,
        question: "How much does a website cost?",
        answer:
          "Starting Launch Offer packages in INR are ₹999 for a Basic Business Website (1–5 pages), ₹4,999 for a Professional Business Website (6–10 pages), ₹9,999 for a Premium Business Website (10–18 pages), ₹14,999 for an E-commerce Website, and ₹5,999 for a Custom AI Automation project.",
      },
      {
        id: "included-in-package",
        number: 8,
        question: "What is included in each package?",
        answer:
          "Every website package includes responsive design across mobile and desktop, validated contact forms with spam protection, technical SEO metadata (titles, Open Graph, sitemap.xml, robots.txt), performance optimization, basic security headers/validation, and a defined number of revision rounds.",
      },
      {
        id: "hidden-charges",
        number: 9,
        question: "Are there any hidden charges?",
        answer:
          "No. Before work begins, you receive an itemized written proposal listing deliverables, revision limits, excluded items, and any separate third-party costs such as domain registration or AI API usage.",
      },
      {
        id: "custom-quotation",
        number: 10,
        question: "Can I request a custom quotation?",
        answer:
          "Yes. Use our Custom Scope Estimator on the Start a Project page (/quote) to combine pages, WhatsApp/Maps features, booking flows, or automations and receive an itemized quote reviewed by our studio.",
      },
      {
        id: "full-upfront-payment",
        number: 11,
        question: "Do I need to pay the full amount upfront?",
        answer:
          "No. Standard project engagements are split into two milestones: 50% upon scope approval to begin development, and 50% after you review and approve the finished staging website before final launch handover.",
      },
      {
        id: "upgrade-package-later",
        number: 12,
        question: "Can I upgrade my package later?",
        answer:
          "Yes. Because we build on modular Next.js and TypeScript codebases, you can start with a Basic Business Website and later add extra pages, booking flows, e-commerce catalogs, or automation endpoints without rebuilding from scratch.",
      },
      {
        id: "domain-hosting-included",
        number: 13,
        question: "Are domain and hosting charges included?",
        answer:
          "Domain registration and paid third-party hosting upgrades are separate unless explicitly specified in a signed agreement. Most small business sites run cleanly on Vercel's free Hobby tier or a client-owned Pro account, while domains typically cost ₹900–₹1,500/year paid directly to your registrar.",
      },
      {
        id: "receive-invoice",
        number: 14,
        question: "Will I receive an invoice?",
        answer:
          "Yes. Every approved engagement receives itemized written invoices for kickoff and final milestones, as well as monthly invoices for active maintenance retainers.",
      },
    ],
  },
  {
    code: "C",
    title: "Development Process",
    items: [
      {
        id: "delivery-timeline",
        number: 15,
        question: "How long does it take to build a website?",
        answer:
          "A Basic Business Website typically takes 7 to 10 business days once your business details and assets are confirmed. Professional websites take 2 to 3 weeks, Premium builds take 3 to 5 weeks, and E-commerce storefronts take 4 to 6 weeks.",
      },
      {
        id: "info-needed",
        number: 16,
        question: "What information do you need from me?",
        answer:
          "We need your business overview, list of services or products, contact details (email, address, optional WhatsApp number), any existing logo or photos, and examples of websites or styles you prefer.",
      },
      {
        id: "own-logo-images",
        number: 17,
        question: "Can I provide my own logo and images?",
        answer:
          "Yes. We encourage you to share your real logo, team or store photos, and product imagery so your site reflects your actual business authentically.",
      },
      {
        id: "content-help",
        number: 18,
        question: "Can Losewood help create website content?",
        answer:
          "We help structure headings, service descriptions, and clear calls to action from your rough notes or existing brochures. Dedicated long-form copywriting or photography shoots can be scoped separately if needed.",
      },
      {
        id: "design-revisions",
        number: 19,
        question: "Can I request design revisions?",
        answer:
          "Yes. Each package includes a transparent number of structured revision rounds during staging review (2 rounds for Basic, 3 for Professional and E-commerce, 4 for Premium) so changes stay organized and predictable—we do not promise unlimited revisions.",
      },
      {
        id: "staging-preview",
        number: 20,
        question: "Will I see a preview before the website goes live?",
        answer:
          "Yes. You receive a live Vercel staging link before launch so you can test every page, button, and form on your own phone and computer before your domain is connected.",
      },
      {
        id: "extra-features-mid-build",
        number: 21,
        question: "Can I request additional features during development?",
        answer:
          "Yes. If new requirements come up mid-build, we provide a clear written impact note showing any cost or timeline adjustment before implementing the change.",
      },
    ],
  },
  {
    code: "D",
    title: "Domain and Hosting",
    items: [
      {
        id: "buy-domain-separately",
        number: 22,
        question: "Do I need to purchase a domain separately?",
        answer:
          "Yes, in most cases we recommend purchasing your domain under your own registrar account (such as Cloudflare Registrar, Namecheap, or GoDaddy) so legal ownership remains strictly in your name.",
      },
      {
        id: "use-existing-domain",
        number: 23,
        question: "Can I use my existing domain?",
        answer:
          "Yes. If you already own a domain, we connect it to your new website via DNS records without transferring domain ownership away from your account.",
      },
      {
        id: "own-domain-control",
        number: 24,
        question: "Will I own my domain?",
        answer:
          "Yes, when registered under your own registrar account, you retain 100% control and ownership of your domain name at all times.",
      },
      {
        id: "connect-domain-help",
        number: 25,
        question: "Can you help me connect my domain?",
        answer:
          "Yes. Configuring DNS records, verifying HTTPS/SSL certificates, and testing www-to-apex redirects are included in every website package.",
      },
      {
        id: "change-hosting-provider",
        number: 26,
        question: "What happens if I want to change my hosting provider?",
        answer:
          "Because we build standard Next.js applications rather than proprietary locked-in page builders, your codebase can be deployed to any Node/Next.js-compatible hosting provider if you decide to move later.",
      },
      {
        id: "move-to-another-developer",
        number: 27,
        question: "Can I move my website to another developer?",
        answer:
          "Yes. Once final milestone payment is completed, custom project source code and repository access are handed over under the terms of your signed project agreement, using clean TypeScript that any qualified Next.js developer can work with.",
      },
      {
        id: "domain-renewal-responsibility",
        number: 28,
        question: "Who manages domain renewal?",
        answer:
          "You manage and pay for your own domain and hosting renewals directly with your registrar/provider so your business never risks losing access due to an agency intermediary.",
      },
    ],
  },
  {
    code: "E",
    title: "Website Features",
    items: [
      {
        id: "mobile-phones",
        number: 29,
        question: "Will my website work on mobile phones?",
        answer:
          "Yes. Every layout is designed and tested across mobile phone viewports (such as 390px screens), tablets, and desktop monitors with readable type, 44px-friendly touch targets, and zero horizontal scrolling.",
      },
      {
        id: "whatsapp-contact",
        number: 30,
        question: "Can customers contact me through WhatsApp?",
        answer:
          "Yes. Whenever you provide an authorized business WhatsApp number, we can integrate clean click-to-chat WhatsApp buttons pre-filled with context such as the page or service the visitor viewed.",
      },
      {
        id: "google-maps",
        number: 31,
        question: "Can you integrate Google Maps?",
        answer:
          "Yes. On request, we include an embedded location map or fast static direction link pointing directly to your Google Business Profile or store coordinates.",
      },
      {
        id: "online-store",
        number: 32,
        question: "Can you build an online store?",
        answer:
          "Yes. Our E-commerce Website package (starting at ₹14,999) covers custom product catalogs, variant selection, shopping cart flows, and order notifications.",
      },
      {
        id: "book-appointments",
        number: 33,
        question: "Can customers book appointments?",
        answer:
          "Yes. We can add structured appointment or table-reservation request forms in Professional builds, or integrate a dedicated booking/calendar system as an optional ₹9,000 add-on.",
      },
      {
        id: "online-payments",
        number: 34,
        question: "Can you integrate online payments?",
        answer:
          "Yes, as a scoped integration once your merchant gateway account (such as Razorpay) is approved. Note that live payment collection is not active on this public showcase site in the current phase.",
      },
      {
        id: "seo-friendly",
        number: 35,
        question: "Will my website be SEO-friendly?",
        answer:
          "We implement clean semantic HTML, fast loading speeds, structured metadata, Open Graph tags, XML sitemaps, robots.txt, and JSON-LD schema. We do not promise guaranteed Google #1 rankings, as search placement depends on competition, content, and domain authority over time.",
      },
      {
        id: "update-content-later",
        number: 36,
        question: "Can I update website content later?",
        answer:
          "Yes. We can either configure an editable CMS/content structure (available as an add-on or in Premium builds) or handle updates quickly through our optional monthly maintenance plans.",
      },
    ],
  },
  {
    code: "F",
    title: "Maintenance and Support",
    items: [
      {
        id: "ongoing-maintenance",
        number: 37,
        question: "Do you provide ongoing maintenance?",
        answer:
          "Yes. We offer two optional month-to-month maintenance retainers: Essential Care at ₹2,999/month (up to 2 hours of edits plus monthly updates) and Growth Partner at ₹5,999/month (up to 5 hours plus staging previews and quarterly audits).",
      },
      {
        id: "site-stops-working",
        number: 38,
        question: "What happens if my website stops working?",
        answer:
          "If an issue arises from code we delivered within the 30-day post-launch warranty window, we investigate and fix verified in-scope bugs at no additional charge. For ongoing monitoring and rapid response after launch, our maintenance retainers provide priority support within 1 business day (Mon–Sat, IST).",
      },
      {
        id: "technical-support",
        number: 39,
        question: "Do you provide technical support?",
        answer:
          "Yes. You can reach us via email at hellolosewood@gmail.com for technical questions, hosting guidance, or post-launch changes.",
      },
      {
        id: "future-updates",
        number: 40,
        question: "Can I request future updates?",
        answer:
          "Yes. Clients can request new pages, seasonal banners, price changes, or new integrations either under a monthly maintenance plan or as individually scoped one-off updates.",
      },
      {
        id: "after-delivery",
        number: 41,
        question: "What happens after project delivery?",
        answer:
          "After final sign-off and milestone settlement, we connect your domain, confirm HTTPS and live form routing, hand over repository and hosting access as agreed, and provide documentation covering how everything works.",
      },
    ],
  },
  {
    code: "G",
    title: "AI and Automation",
    items: [
      {
        id: "automate-enquiries",
        number: 42,
        question: "Can Losewood automate customer enquiries?",
        answer:
          "Yes. We build intake pipelines that validate form or WhatsApp enquiries, classify what service a lead is asking about, organize the details in your inbox or spreadsheet/CRM, and prepare clean draft replies.",
      },
      {
        id: "build-ai-chatbot",
        number: 43,
        question: "Can you build an AI chatbot?",
        answer:
          "Yes, scoped strictly around your approved business FAQ, pricing, and lead-capture rules (available as a ₹14,000 add-on or inside a Custom AI Automation project) with clear fallback handoff to a human.",
      },
      {
        id: "automate-workflows",
        number: 44,
        question: "Can you automate business workflows?",
        answer:
          "Yes. Our Custom AI Automation projects (starting at ₹5,999) connect forms, email, Google Sheets, CRMs, and webhook pipelines (including n8n-compatible architectures) to reduce repetitive manual copying and sorting.",
      },
      {
        id: "ai-customer-conversations",
        number: 45,
        question: "Can AI help manage customer conversations?",
        answer:
          "AI works best as a structured assistant: summarizing incoming questions, drafting accurate responses from your approved price list, and flagging urgent requests for human review—rather than sending unchecked automated promises to customers.",
      },
    ],
  },
] as const;

export const TOTAL_FAQ_COUNT = FAQ_CATEGORIES.reduce(
  (count, cat) => count + cat.items.length,
  0
);
