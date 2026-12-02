export type MenuCategoryId =
  | "starters"
  | "main-course"
  | "signature-creations"
  | "desserts"
  | "beverages";

export interface MenuCategory {
  id: MenuCategoryId;
  code: string;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  priceInr: number;
  priceFormatted: string;
  description: string;
  compositionTag:
    | "Vegetarian Concept"
    | "Seafood"
    | "Meat & Poultry"
    | "Plant-Forward"
    | "Artisanal Pastry"
    | "Curated Pour";
  imageKey:
    | "scallops"
    | "lamb"
    | "wagyu"
    | "fondant"
    | "elixir"
    | "hero"
    | "atelier"
    | "chefsTable";
  featured?: boolean;
}

export interface TastingCourse {
  roman: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  technique: string;
  pairingConcept: string;
  imageKey: "scallops" | "lamb" | "wagyu" | "fondant" | "chefsTable";
}

export interface ExperienceTier {
  id: string;
  index: string;
  title: string;
  guestCapacity: string;
  duration: string;
  summary: string;
  highlights: readonly string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  aspect: "tall" | "wide" | "square";
  imageKey:
    | "hero"
    | "atelier"
    | "scallops"
    | "lamb"
    | "wagyu"
    | "fondant"
    | "elixir"
    | "chefsTable"
    | "privateSalon";
  caption: string;
}

export const BRAND = {
  name: "MAISON AURELIA",
  tagline: "THE ART OF FINE DINING",
  cuisine: "Contemporary European Fine Dining",
  city: "Kolkata, West Bengal, India",
  agencyCredit: "Digital Experience by Losewood",
  conceptNotice:
    "Fictional portfolio concept commissioned as Showcase Project 02 for Losewood. Menus, INR pricing, seatings, and contact details are demonstration content.",
  hours: {
    days: "Tuesday – Sunday",
    lunch: "12:00 PM – 3:00 PM",
    dinner: "7:00 PM – 10:30 PM",
    closed: "Monday: Closed",
  },
  seatingTimes: [
    "12:30 PM",
    "1:30 PM",
    "2:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
  ] as const,
  placeholderContact: {
    addressLabel: "Kolkata, West Bengal, India (Concept Location)",
    emailLabel: "concierge@maison-aurelia.example (Placeholder)",
    phoneLabel: "+91 (033) 0000-0000 (Demonstration Placeholder)",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "The Menu", href: "#menu" },
  { label: "Chef's Table", href: "#chefs-table" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
] as const;

export const PHILOSOPHY_PILLARS = [
  {
    index: "01",
    title: "Ingredient Provenance",
    body: "Each season begins with close dialogue between European larder staples and regional harvest rhythms—selecting wild mushrooms, coastal shellfish, and heirloom produce at peak freshness.",
  },
  {
    index: "02",
    title: "Culinary Craftsmanship",
    body: "Classical French reductions, slow emulsions, and hearth-roasting techniques are executed with unhurried precision so every element on the plate carries clarity and restraint.",
  },
  {
    index: "03",
    title: "Seasonal Inspiration",
    body: "Rather than a static repertoire, our tasting expressions evolve across late autumn harvests, winter truffles, and bright citrus mornings—honoring time and temperature.",
  },
  {
    index: "04",
    title: "Hospitality Philosophy",
    body: "Service is choreographed to feel effortless and observant—present when a glass requires attention, invisible when conversation deepens across the table.",
  },
  {
    index: "05",
    title: "Dining Atmosphere",
    body: "Fluted dark walnut, brushed antique bronze, and beeswax candlelight set an intimate cadence inside our Kolkata concept dining room, where architecture quiets the city outside.",
  },
] as const;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: "starters",
    code: "A",
    label: "Starters",
    subtitle: "Delicate preludes balanced between earth, sea, and bright acidity",
  },
  {
    id: "main-course",
    code: "B",
    label: "Main Course",
    subtitle: "Classical European foundations refined with seasonal fire and patience",
  },
  {
    id: "signature-creations",
    code: "C",
    label: "Signature Creations",
    subtitle: "Bespoke compositions defining the Maison Aurelia kitchen",
  },
  {
    id: "desserts",
    code: "D",
    label: "Desserts",
    subtitle: "Architectural patisserie crafted for a lingering final cadence",
  },
  {
    id: "beverages",
    code: "E",
    label: "Beverages",
    subtitle: "Artisanal extractions, botanical infusions, and citrus elixirs",
  },
] as const;

export const MENU_ITEMS: readonly MenuItem[] = [
  // A. Starters
  {
    id: "truffle-wild-mushroom-veloute",
    categoryId: "starters",
    name: "Truffle Wild Mushroom Velouté",
    priceInr: 650,
    priceFormatted: "₹650",
    description:
      "Silky roasted porcini and chanterelle cream finished with black truffle oil, toasted brioche soldiers, and chive blossoms.",
    compositionTag: "Vegetarian Concept",
    imageKey: "atelier",
  },
  {
    id: "burrata-heirloom-tomato",
    categoryId: "starters",
    name: "Burrata & Heirloom Tomato",
    priceInr: 780,
    priceFormatted: "₹780",
    description:
      "Hand-pulled creamy burrata paired with sun-ripened heirloom tomatoes, cold-pressed basil emulsion, and aged balsamic pearls.",
    compositionTag: "Vegetarian Concept",
    imageKey: "scallops",
  },
  {
    id: "seared-scallops-citrus-butter",
    categoryId: "starters",
    name: "Seared Scallops with Citrus Butter",
    priceInr: 1250,
    priceFormatted: "₹1,250",
    description:
      "Caramelized diver scallops resting on warm champagne-bergamot beurre blanc, shaved fennel, and crispy sea herbs.",
    compositionTag: "Seafood",
    imageKey: "scallops",
    featured: true,
  },
  {
    id: "caramelised-onion-tart",
    categoryId: "starters",
    name: "Caramelised Onion Tart",
    priceInr: 580,
    priceFormatted: "₹580",
    description:
      "Laminated butter pastry layered with slow-braised sweet shallots, aged Gruyère custard, and fresh thyme leaves.",
    compositionTag: "Vegetarian Concept",
    imageKey: "atelier",
  },

  // B. Main Course
  {
    id: "herb-crusted-lamb-rack",
    categoryId: "main-course",
    name: "Herb-Crusted Lamb Rack",
    priceInr: 1850,
    priceFormatted: "₹1,850",
    description:
      "Rose-roasted rack in rosemary and Dijon herb crust, served with smoked celeriac purée, charred baby carrots, and red-wine jus.",
    compositionTag: "Meat & Poultry",
    imageKey: "lamb",
    featured: true,
  },
  {
    id: "wild-mushroom-risotto",
    categoryId: "main-course",
    name: "Wild Mushroom Risotto",
    priceInr: 1150,
    priceFormatted: "₹1,150",
    description:
      "Carnaroli rice slowly folded with roasted woodland mushrooms, aged Parmigiano-Reggiano, and browned cultured butter.",
    compositionTag: "Vegetarian Concept",
    imageKey: "lamb",
  },
  {
    id: "pan-seared-sea-bass",
    categoryId: "main-course",
    name: "Pan-Seared Sea Bass",
    priceInr: 1650,
    priceFormatted: "₹1,650",
    description:
      "Crisp-skinned Mediterranean sea bass over saffron leek fondue, blistered caper berries, and delicate lemon verbena oil.",
    compositionTag: "Seafood",
    imageKey: "scallops",
  },
  {
    id: "handmade-truffle-tagliatelle",
    categoryId: "main-course",
    name: "Handmade Truffle Tagliatelle",
    priceInr: 1350,
    priceFormatted: "₹1,350",
    description:
      "Egg-yolk ribbon pasta glossed in emulsified alpine butter, cracked black pepper, and freshly shaved seasonal truffle.",
    compositionTag: "Vegetarian Concept",
    imageKey: "lamb",
  },
  {
    id: "roasted-cauliflower-steak",
    categoryId: "main-course",
    name: "Roasted Cauliflower Steak",
    priceInr: 980,
    priceFormatted: "₹980",
    description:
      "Hearth-charred cauliflower glazed in brown-butter miso tare, toasted hazelnut gremolata, and velvety parsnip cream.",
    compositionTag: "Plant-Forward",
    imageKey: "atelier",
  },

  // C. Signature Creations
  {
    id: "aurelia-golden-souffle",
    categoryId: "signature-creations",
    name: "Aurelia Golden Soufflé",
    priceInr: 850,
    priceFormatted: "₹850",
    description:
      "Twice-baked aged Comté cheese soufflé crowned with delicate champagne sabayon and warm golden crust, prepared to order.",
    compositionTag: "Vegetarian Concept",
    imageKey: "wagyu",
  },
  {
    id: "smoked-butter-lobster",
    categoryId: "signature-creations",
    name: "Smoked Butter Lobster",
    priceInr: 2250,
    priceFormatted: "₹2,250",
    description:
      "Butter-poached tail basted in applewood-smoked Normandy butter, charred corn velouté, and tarragon oil.",
    compositionTag: "Seafood",
    imageKey: "scallops",
  },
  {
    id: "midnight-wagyu-experience",
    categoryId: "signature-creations",
    name: "The Midnight Wagyu Experience",
    priceInr: 3200,
    priceFormatted: "₹3,200",
    description:
      "Seared marbled tenderloin finished tableside with charcoal-infused marrow glaze, black garlic purée, and 24-karat gold leaf.",
    compositionTag: "Meat & Poultry",
    imageKey: "wagyu",
    featured: true,
  },

  // D. Desserts
  {
    id: "dark-chocolate-fondant",
    categoryId: "desserts",
    name: "Dark Chocolate Fondant",
    priceInr: 650,
    priceFormatted: "₹650",
    description:
      "Warm 70% single-origin dark chocolate lava cake paired with Madagascar vanilla bean ice cream and cocoa nib tuile.",
    compositionTag: "Artisanal Pastry",
    imageKey: "fondant",
    featured: true,
  },
  {
    id: "vanilla-bean-creme-brulee",
    categoryId: "desserts",
    name: "Vanilla Bean Crème Brûlée",
    priceInr: 580,
    priceFormatted: "₹580",
    description:
      "Slow-baked Tahitian vanilla custard beneath a whisper-thin caramelized amber sugar crust and crisp butter sablé.",
    compositionTag: "Artisanal Pastry",
    imageKey: "fondant",
  },
  {
    id: "raspberry-pistachio-entremet",
    categoryId: "desserts",
    name: "Raspberry Pistachio Entremet",
    priceInr: 720,
    priceFormatted: "₹720",
    description:
      "Velvet raspberry mousse layered over roasted Sicilian pistachio sponge, ruby glaze, and crystallized rose petals.",
    compositionTag: "Artisanal Pastry",
    imageKey: "fondant",
  },
  {
    id: "classic-tiramisu",
    categoryId: "desserts",
    name: "Classic Tiramisu",
    priceInr: 550,
    priceFormatted: "₹550",
    description:
      "Espresso-steeped savoiardi folded into whipped mascarpone cream and dusted with Dutch-process Valrhona cocoa.",
    compositionTag: "Artisanal Pastry",
    imageKey: "fondant",
  },

  // E. Beverages
  {
    id: "artisan-espresso",
    categoryId: "beverages",
    name: "Artisan Espresso",
    priceInr: 250,
    priceFormatted: "₹250",
    description:
      "Single-estate dark-roast double extraction pulled at 9 bars with velvety crema and dark cocoa finish.",
    compositionTag: "Curated Pour",
    imageKey: "elixir",
  },
  {
    id: "signature-botanical-cooler",
    categoryId: "beverages",
    name: "Signature Botanical Cooler",
    priceInr: 380,
    priceFormatted: "₹380",
    description:
      "Zero-proof distillation of elderflower, cucumber ribbon, crushed rosemary, and chilled mineral effervescence.",
    compositionTag: "Curated Pour",
    imageKey: "elixir",
  },
  {
    id: "sparkling-citrus-elixir",
    categoryId: "beverages",
    name: "Sparkling Citrus Elixir",
    priceInr: 420,
    priceFormatted: "₹420",
    description:
      "Blood orange reduction, charred bergamot cordial, and tonic botanicals served over hand-carved crystal ice.",
    compositionTag: "Curated Pour",
    imageKey: "elixir",
    featured: true,
  },
  {
    id: "premium-tea-selection",
    categoryId: "beverages",
    name: "Premium Tea Selection",
    priceInr: 320,
    priceFormatted: "₹320",
    description:
      "Curated whole-leaf service featuring first-flush Darjeeling, white silver needle, and toasted chamomile.",
    compositionTag: "Curated Pour",
    imageKey: "elixir",
  },
] as const;

export const TASTING_JOURNEY: readonly TastingCourse[] = [
  {
    roman: "I",
    index: "01 / 05",
    title: "Amuse-Bouche · Forest Floor",
    subtitle: "Wild Mushroom Essence & Warm Brioche",
    description:
      "A clarified warm porcini consommé served in stoneware beside miniature caramelized shallot tartlets to awaken the palate.",
    technique: "Double clarification & 14-hour roasted mushroom infusion",
    pairingConcept: "Served alongside chilled white silver needle tea infusion",
    imageKey: "chefsTable",
  },
  {
    roman: "II",
    index: "02 / 05",
    title: "Coastal Prelude · Citrus Sea",
    subtitle: "Pan-Seared Scallop & Bergamot Beurre Blanc",
    description:
      "Sweet seared diver scallop finished directly at the pass with warm citrus butter emulsion and crisp sea-herb lace.",
    technique: "Cast-iron sear & champagne-citrus butter emulsion",
    pairingConcept: "Paired with sparkling blood orange & bergamot elixir",
    imageKey: "scallops",
  },
  {
    roman: "III",
    index: "03 / 05",
    title: "Hearth & Meadow",
    subtitle: "Herb-Crusted Lamb Rack & Smoked Celeriac",
    description:
      "Tender rosemary-crusted rack carved tableside over roasted root purée and glossy reduced jus.",
    technique: "Low-temperature resting & open-flame herb finish",
    pairingConcept: "Paired with smoked juniper and rosemary botanical pour",
    imageKey: "lamb",
  },
  {
    roman: "IV",
    index: "04 / 05",
    title: "The Midnight Finale",
    subtitle: "The Midnight Wagyu & Black Garlic Glaze",
    description:
      "A study in richness and texture—marbled Wagyu tenderloin accented with fermented black garlic and 24-karat gold leaf.",
    technique: "Binchotan char & tableside marrow glaze",
    pairingConcept: "Paired with oak-aged spiced hibiscus reduction",
    imageKey: "wagyu",
  },
  {
    roman: "V",
    index: "05 / 05",
    title: "Sweet Architecture",
    subtitle: "70% Single-Origin Chocolate Fondant",
    description:
      "Warm molten dark chocolate anchored by cold Madagascar vanilla bean crème and crisp hazelnut tuile.",
    technique: "Precision 9-minute steam bake & spun sugar garnish",
    pairingConcept: "Concluded with single-estate artisan espresso",
    imageKey: "fondant",
  },
] as const;

export const EXPERIENCES: readonly ExperienceTier[] = [
  {
    id: "private-celebrations",
    index: "01",
    title: "Private Celebrations",
    guestCapacity: "8 – 16 Guests",
    duration: "3 Hours",
    summary:
      "Exclusive access to our walnut-paneled Private Salon with bespoke printed keepsake menus, floral candle styling, and dedicated sommelier-style beverage service.",
    highlights: [
      "Customizable 4 or 5-course seasonal banquet menu",
      "Private service brigade and ambient sound curation",
      "Calligraphed place cards & commemorative menu keepsakes",
    ],
  },
  {
    id: "intimate-anniversaries",
    index: "02",
    title: "Intimate Anniversaries",
    guestCapacity: "2 Guests",
    duration: "Evening Seating",
    summary:
      "A secluded corner alcove bathed in tapered beeswax candlelight, featuring a tailored tasting progression and personalized patisserie finale.",
    highlights: [
      "Private candlelit corner table in the main salon",
      "Bespoke celebratory dessert presentation",
      "Unhurried multi-course pacing by request",
    ],
  },
  {
    id: "executive-dining",
    index: "03",
    title: "Executive Dining",
    guestCapacity: "4 – 12 Guests",
    duration: "Lunch or Dinner",
    summary:
      "Discreet, acoustically calm private hospitality crafted for leadership summits, board dinners, and diplomatic entertaining in Kolkata.",
    highlights: [
      "Sound-insulated dining room with single-bill settlement",
      "Timed multi-course service aligned to your agenda",
      "Dedicated concierge liaison prior to arrival",
    ],
  },
  {
    id: "curated-tasting-evenings",
    index: "04",
    title: "Curated Tasting Evenings",
    guestCapacity: "6 – 10 Guests",
    duration: "3.5 Hours",
    summary:
      "Seasonal salon evenings built around rare harvest themes—from winter black truffle explorations to coastal European seafood flights.",
    highlights: [
      "Chef-narrated course introductions at the table",
      "Zero-proof botanical pairing flight included",
      "Limited seasonal concept calendar",
    ],
  },
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-hero",
    title: "Candlelit Evening Service",
    category: "Atmosphere",
    aspect: "wide",
    imageKey: "hero",
    caption:
      "Warm beeswax candlelight across obsidian stone and fine European stoneware.",
  },
  {
    id: "gal-scallops",
    title: "Seared Scallops with Citrus Butter",
    category: "Plated Dish",
    aspect: "square",
    imageKey: "scallops",
    caption:
      "Golden caramelization balanced with champagne-bergamot emulsion.",
  },
  {
    id: "gal-atelier",
    title: "The Walnut & Bronze Salon",
    category: "Architecture",
    aspect: "tall",
    imageKey: "atelier",
    caption:
      "Fluted dark walnut millwork and hammered antique bronze sconces.",
  },
  {
    id: "gal-chefs-table",
    title: "Precision at the Pass",
    category: "Craftsmanship",
    aspect: "wide",
    imageKey: "chefsTable",
    caption:
      "Final micro-herb placement under the warm spotlight of the Chef's Table pass.",
  },
  {
    id: "gal-wagyu",
    title: "The Midnight Wagyu Experience",
    category: "Signature Creation",
    aspect: "square",
    imageKey: "wagyu",
    caption:
      "Marbled tenderloin finished with charcoal marrow glaze and gold leaf.",
  },
  {
    id: "gal-lamb",
    title: "Herb-Crusted Lamb Rack",
    category: "Main Course",
    aspect: "square",
    imageKey: "lamb",
    caption:
      "Rose-roasted medallions resting in deeply reduced jus.",
  },
  {
    id: "gal-salon",
    title: "The Private Dining Table",
    category: "Private Dining",
    aspect: "wide",
    imageKey: "privateSalon",
    caption:
      "Intimate evening setting prepared for twelve guests.",
  },
  {
    id: "gal-fondant",
    title: "70% Dark Chocolate Fondant",
    category: "Dessert Artistry",
    aspect: "square",
    imageKey: "fondant",
    caption:
      "Warm single-origin chocolate plated beside vanilla bean crème.",
  },
  {
    id: "gal-elixir",
    title: "Citrus Elixir & Espresso Service",
    category: "Beverages",
    aspect: "square",
    imageKey: "elixir",
    caption:
      "Crystal glassware and dark ceramic espresso ritual at the walnut bar.",
  },
] as const;
