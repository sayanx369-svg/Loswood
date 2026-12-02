export type MenuCategory =
  | "Espresso & Coffee"
  | "Signature Drinks"
  | "Cold Brews"
  | "Tea & Infusions"
  | "Desserts & Bakery";

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  "Espresso & Coffee",
  "Signature Drinks",
  "Cold Brews",
  "Tea & Infusions",
  "Desserts & Bakery",
] as const;

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceInr: number;
  description: string;
  servingNote: string;
  image: string;
  featured?: boolean;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  // ESPRESSO & COFFEE
  {
    id: "classic-espresso",
    name: "Classic Espresso",
    category: "Espresso & Coffee",
    priceInr: 120,
    description:
      "Double-shot single-origin Chikmagalur roast pulled with dense golden crema and cocoa finish.",
    servingNote: "60 ml · Double ristretto extraction",
    image: "/images/hero-espresso.jpg",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "Espresso & Coffee",
    priceInr: 180,
    description:
      "Velvety microfoam folded cleanly over rich espresso for a balanced sweet-roast cup.",
    servingNote: "180 ml · Classic ceramic cup",
    image: "/images/portfolio-cover.jpg",
  },
  {
    id: "cafe-latte",
    name: "Café Latte",
    category: "Espresso & Coffee",
    priceInr: 190,
    description:
      "Silky steamed milk poured through a double espresso shot with toasted caramel sweetness.",
    servingNote: "240 ml · Hot or iced option",
    image: "/images/signature-latte.jpg",
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "Espresso & Coffee",
    priceInr: 200,
    description:
      "Textured glossy milk over twin ristretto shots for forward espresso clarity.",
    servingNote: "160 ml · Thin microfoam",
    image: "/images/hero-espresso.jpg",
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "Espresso & Coffee",
    priceInr: 220,
    description:
      "70% dark single-origin cocoa melted into fresh espresso and steamed milk.",
    servingNote: "240 ml · Dark chocolate ganache",
    image: "/images/bakery-desserts.jpg",
  },

  // SIGNATURE DRINKS
  {
    id: "ember-signature-latte",
    name: "Ember Signature Latte",
    category: "Signature Drinks",
    priceInr: 260,
    description:
      "Our house icon: smoked oak cane reduction, double espresso, silky cream, and warm toasted cinnamon dust.",
    servingNote: "240 ml · Fluted amber glass",
    image: "/images/signature-latte.jpg",
    featured: true,
  },
  {
    id: "vanilla-cloud-coffee",
    name: "Vanilla Cloud Coffee",
    category: "Signature Drinks",
    priceInr: 240,
    description:
      "Chilled espresso layered beneath whipped Madagascar vanilla bean cream.",
    servingNote: "250 ml · Whipped cream cap",
    image: "/images/signature-latte.jpg",
  },
  {
    id: "caramel-oak-macchiato",
    name: "Caramel Oak Macchiato",
    category: "Signature Drinks",
    priceInr: 250,
    description:
      "Slow-cooked salted amber caramel marked with double espresso and roasted oak aroma.",
    servingNote: "220 ml · House caramel drizzle",
    image: "/images/portfolio-cover.jpg",
  },
  {
    id: "hazelnut-velvet",
    name: "Hazelnut Velvet",
    category: "Signature Drinks",
    priceInr: 270,
    description:
      "Stone-ground roasted hazelnut praline folded with espresso and velvety textured milk.",
    servingNote: "240 ml · Roasted nut praline",
    image: "/images/signature-latte.jpg",
  },

  // COLD BREWS
  {
    id: "classic-cold-brew",
    name: "Classic Cold Brew",
    category: "Cold Brews",
    priceInr: 220,
    description:
      "18-hour cold immersion brew over hand-cut clear ice with dark stone-fruit sweetness.",
    servingNote: "280 ml · 18-hour steep",
    image: "/images/cold-brew-tonic.jpg",
  },
  {
    id: "orange-espresso-tonic",
    name: "Orange Espresso Tonic",
    category: "Cold Brews",
    priceInr: 250,
    description:
      "Crisp botanical tonic and fresh Nagpur orange peel crowned with chilled single-origin espresso.",
    servingNote: "280 ml · Citrus & effervescence",
    image: "/images/cold-brew-tonic.jpg",
    featured: true,
  },
  {
    id: "vanilla-cream-cold-brew",
    name: "Vanilla Cream Cold Brew",
    category: "Cold Brews",
    priceInr: 260,
    description:
      "Slow-steeped dark cold brew finished with a cascading pour of sweet vanilla sweet-cream.",
    servingNote: "280 ml · Slow-cascading cream",
    image: "/images/cold-brew-tonic.jpg",
  },

  // TEA & INFUSIONS
  {
    id: "darjeeling-first-flush",
    name: "Darjeeling First Flush",
    category: "Tea & Infusions",
    priceInr: 180,
    description:
      "Spring-harvested whole leaves from nearby Himalayan estates brewed in glass for floral brightness.",
    servingNote: "300 ml pot · Loose leaf steep",
    image: "/images/darjeeling-tea.jpg",
    featured: true,
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    category: "Tea & Infusions",
    priceInr: 100,
    description:
      "Whole Assam CTC simmered with crushed green cardamom, fresh ginger, and cinnamon bark.",
    servingNote: "180 ml · Fresh crushed spice",
    image: "/images/darjeeling-tea.jpg",
  },
  {
    id: "chamomile-tea",
    name: "Chamomile Tea",
    category: "Tea & Infusions",
    priceInr: 160,
    description:
      "Caffeine-free whole dried chamomile blossoms steeped warm with subtle wildflower honey notes.",
    servingNote: "300 ml pot · Evening calm",
    image: "/images/darjeeling-tea.jpg",
  },

  // DESSERTS & BAKERY
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate Fudge Cake",
    category: "Desserts & Bakery",
    priceInr: 220,
    description:
      "Rich dark cocoa sponge layered with warm dark chocolate fudge ganache and toasted almond slivers.",
    servingNote: "Single slice · Served slightly warm",
    image: "/images/bakery-desserts.jpg",
    featured: true,
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "Desserts & Bakery",
    priceInr: 160,
    description:
      "27-layer laminated cultured butter pastry baked each morning for a crisp honeycomb crumb.",
    servingNote: "Baked fresh · Morning batch",
    image: "/images/bakery-desserts.jpg",
  },
  {
    id: "blueberry-cheesecake",
    name: "Blueberry Cheesecake",
    category: "Desserts & Bakery",
    priceInr: 240,
    description:
      "Slow-baked cream cheese custard on toasted biscuit crust topped with wild blueberry compote.",
    servingNote: "Chilled slice · Berry reduction",
    image: "/images/bakery-desserts.jpg",
  },
  {
    id: "almond-brownie",
    name: "Almond Brownie",
    category: "Desserts & Bakery",
    priceInr: 180,
    description:
      "Dense dark-roast espresso-kissed brownie folded with roasted whole almonds and sea salt.",
    servingNote: "Square cut · Pairs with Espresso",
    image: "/images/bakery-desserts.jpg",
  },
] as const;

export interface SignatureExperience {
  index: string;
  id: string;
  title: string;
  timeWindow: string;
  tagline: string;
  description: string;
  pairing: string;
  image: string;
}

export const SIGNATURE_EXPERIENCES: readonly SignatureExperience[] = [
  {
    index: "01",
    id: "morning-ritual",
    title: "The Morning Ritual",
    timeWindow: "8:00 AM – 11:30 AM",
    tagline: "Warm oak light, fresh pastry steam, and calibrated espresso.",
    description:
      "The day opens quietly with laminated butter croissants coming off the stone deck while the bar dials in fresh single-origin espresso and bright Darjeeling First Flush pours.",
    pairing: "Paired with Flat White (₹200) & Butter Croissant (₹160)",
    image: "/images/bakery-desserts.jpg",
  },
  {
    index: "02",
    id: "slow-brew",
    title: "The Slow Brew Experience",
    timeWindow: "12:00 PM – 5:30 PM",
    tagline: "Measured manual pour-overs brewed table-side by weight and temperature.",
    description:
      "Every pour-over is ground to order, bloomed slowly in ribbed glass, and served with origin tasting cards—inviting unhurried conversation over clean floral and caramel aromatics.",
    pairing: "Paired with Orange Espresso Tonic (₹250) & Darjeeling Tea (₹180)",
    image: "/images/pour-over-craft.jpg",
  },
  {
    index: "03",
    id: "evening-sessions",
    title: "The Evening Coffee Sessions",
    timeWindow: "6:00 PM – Close",
    tagline: "Low amber pendant light, smoked signature drinks, and warm desserts.",
    description:
      "As Siliguri cools down after dusk, overhead lights dim into burnished amber warmth. Guests linger over Ember Signature Lattes, chamomile infusions, and warm chocolate fudge cake.",
    pairing: "Paired with Ember Signature Latte (₹260) & Chocolate Fudge Cake (₹220)",
    image: "/images/cafe-evening.jpg",
  },
] as const;

export interface GalleryPiece {
  id: string;
  index: string;
  theme: string;
  title: string;
  caption: string;
  image: string;
  span: "wide" | "tall" | "standard";
}

export const GALLERY_PIECES: readonly GalleryPiece[] = [
  {
    id: "gal-prep",
    index: "01",
    theme: "Coffee preparation",
    title: "Controlled bloom at 93°C",
    caption: "Gooseneck pour-over extraction over washed highland Arabica.",
    image: "/images/pour-over-craft.jpg",
    span: "wide",
  },
  {
    id: "gal-signature",
    index: "02",
    theme: "Coffee close-ups",
    title: "Ember Signature Latte layers",
    caption: "Smoked oak cane reduction crowned with toasted cinnamon foam.",
    image: "/images/signature-latte.jpg",
    span: "tall",
  },
  {
    id: "gal-interior",
    index: "03",
    theme: "Café interior",
    title: "The oiled oak communal room",
    caption: "Fluted walnut brew bar under hand-blown amber pendant lamps.",
    image: "/images/cafe-evening.jpg",
    span: "wide",
  },
  {
    id: "gal-barista",
    index: "04",
    theme: "Barista craftsmanship",
    title: "Single-origin crema & brass dosing",
    caption: "Precision grind calibration before every espresso service.",
    image: "/images/portfolio-cover.jpg",
    span: "standard",
  },
  {
    id: "gal-desserts",
    index: "05",
    theme: "Desserts",
    title: "Morning lamination & dark fudge",
    caption: "Cultured butter croissants and roasted-almond chocolate cake.",
    image: "/images/bakery-desserts.jpg",
    span: "standard",
  },
  {
    id: "gal-evening",
    index: "06",
    theme: "Warm evening ambience",
    title: "Citrus cold brew & twilight pours",
    caption: "Sparkling Orange Espresso Tonic over hand-cut clear ice.",
    image: "/images/cold-brew-tonic.jpg",
    span: "tall",
  },
] as const;

export const CAFE_INFO = {
  brandName: "The Ember & Oak",
  subtitle: "Luxury Specialty Coffee House",
  location: "Siliguri, West Bengal, India",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
    { days: "Saturday – Sunday", time: "8:00 AM – 11:00 PM" },
  ],
  demoDisclaimer:
    "Concept showcase crafted by Losewood. Location details, reservations, and contact messages shown on this page are interactive demonstrations—no real table bookings or street-level address claims are made.",
} as const;
