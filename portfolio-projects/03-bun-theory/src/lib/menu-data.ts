import type {
  BuilderOption,
  CustomBurgerSelection,
  GalleryPhoto,
  MenuCategory,
  MenuItem,
  OfferBundle,
} from "./cart-types";

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  "All",
  "Beef-style",
  "Chicken",
  "Vegetarian",
  "Sides",
  "Drinks",
];

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "theory-classic",
    index: "01",
    name: "The Theory Classic",
    description:
      "Seared double-crusted beef-style patty, aged sharp cheddar, house yellow theory sauce, dill pickles, crisp iceberg, and buttered brioche.",
    price: 249,
    category: "Beef-style",
    dietary: "non-veg",
    image: "/images/burger-theory-classic.jpg",
    prepMinutes: 12,
    tag: "House Signature",
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-cheddar", label: "Extra Cheddar", priceDelta: 35 },
      { id: "extra-patty", label: "Add Seared Patty", priceDelta: 89 },
      { id: "jalapenos", label: "Pickled Jalapenos", priceDelta: 25 },
      { id: "no-pickles", label: "No Dill Pickles", priceDelta: 0 },
    ],
  },
  {
    id: "double-trouble",
    index: "02",
    name: "Double Trouble",
    description:
      "Two lacy-edged smashed beef-style patties stacked with double molten cheddar, caramelized onions, and cracked black pepper relish.",
    price: 349,
    category: "Beef-style",
    dietary: "non-veg",
    image: "/images/burger-double-trouble.jpg",
    prepMinutes: 14,
    tag: "Double Stack",
    isSignatureBurger: true,
    quickOptions: [
      { id: "cheese-pour", label: "Molten Cheese Pour", priceDelta: 49 },
      { id: "fried-egg", label: "Crispy Fried Egg", priceDelta: 39 },
      { id: "extra-sauce", label: "Extra Pepper Relish", priceDelta: 20 },
    ],
  },
  {
    id: "smoky-bbq-beast",
    index: "03",
    name: "Smoky BBQ Beast",
    description:
      "Char-seared beef-style patty glazed in hickory smoke BBQ, smoked gouda, stacked beer-battered onion rings, and jalapeno crunch.",
    price: 329,
    category: "Beef-style",
    dietary: "non-veg",
    image: "/images/burger-smoky-bbq.jpg",
    prepMinutes: 14,
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-rings", label: "Extra Onion Ring Crunch", priceDelta: 35 },
      { id: "extra-gouda", label: "Double Smoked Gouda", priceDelta: 45 },
      { id: "mild-spice", label: "No Jalapenos", priceDelta: 0 },
    ],
  },
  {
    id: "truffle-melt",
    index: "04",
    name: "Truffle Melt",
    description:
      "Gourmet beef-style sear topped with melted Swiss gruyere, thyme-roasted wild mushrooms, peppery arugula, and black truffle aioli.",
    price: 399,
    category: "Beef-style",
    dietary: "non-veg",
    image: "/images/burger-truffle-melt.jpg",
    prepMinutes: 15,
    tag: "Chef Reserve",
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-truffle", label: "Extra Truffle Aioli", priceDelta: 40 },
      { id: "extra-mushrooms", label: "Double Wild Mushrooms", priceDelta: 45 },
      { id: "extra-gruyere", label: "Extra Gruyere Slice", priceDelta: 55 },
    ],
  },
  {
    id: "firecracker-chicken",
    index: "05",
    name: "Firecracker Chicken",
    description:
      "Buttermilk-brined fried chicken thigh glazed in house chili-garlic oil, crisp cabbage slaw, pickled jalapenos, and sriracha mayo.",
    price: 299,
    category: "Chicken",
    dietary: "non-veg",
    image: "/images/burger-firecracker-chicken.jpg",
    prepMinutes: 13,
    tag: "High Heat",
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-hot", label: "Extra Chili Oil Glaze", priceDelta: 20 },
      { id: "cool-ranch", label: "Add Garlic Herb Dip", priceDelta: 25 },
      { id: "add-cheddar", label: "Melted Cheddar Slice", priceDelta: 35 },
    ],
  },
  {
    id: "crispy-crunch",
    index: "06",
    name: "Crispy Crunch",
    description:
      "Golden panko-crusted chicken fillet, shredded iceberg crunch, roasted garlic herb emulsion, and sharp cheddar on sesame brioche.",
    price: 269,
    category: "Chicken",
    dietary: "non-veg",
    image: "/images/burger-crispy-crunch.jpg",
    prepMinutes: 12,
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-cheese", label: "Extra Cheddar Slice", priceDelta: 35 },
      { id: "spicy-glaze", label: "Side Chili Glaze", priceDelta: 25 },
      { id: "dill-pickles", label: "Add Dill Pickles", priceDelta: 15 },
    ],
  },
  {
    id: "veggie-equation",
    index: "07",
    name: "The Veggie Equation",
    description:
      "Char-seared black bean, roasted mushroom, and herb patty, melted cheddar, blistered vine tomato, and green pesto mayo on multigrain brioche.",
    price: 249,
    category: "Vegetarian",
    dietary: "veg",
    image: "/images/burger-veggie-equation.jpg",
    prepMinutes: 12,
    tag: "100% Veg",
    isSignatureBurger: true,
    quickOptions: [
      { id: "extra-pesto", label: "Extra Herb Pesto", priceDelta: 25 },
      { id: "caramel-onion", label: "Caramelized Onions", priceDelta: 30 },
      { id: "double-patty-veg", label: "Double Veggie Patty", priceDelta: 75 },
    ],
  },
  {
    id: "the-big-bang",
    index: "08",
    name: "The Big Bang",
    description:
      "Monumental triple-tier showcase: double seared beef-style patties, crispy cheese-stuffed crunch layer, tomato-chili jam, and theory yellow sauce.",
    price: 449,
    category: "Beef-style",
    dietary: "non-veg",
    image: "/images/burger-big-bang.jpg",
    prepMinutes: 16,
    tag: "Max Stack",
    isSignatureBurger: true,
    quickOptions: [
      { id: "molten-pour", label: "Molten Cheese Pour", priceDelta: 49 },
      { id: "fried-egg", label: "Crispy Fried Egg", priceDelta: 39 },
      { id: "extra-chili-jam", label: "Extra Tomato-Chili Jam", priceDelta: 25 },
    ],
  },
  {
    id: "theory-fries",
    index: "09",
    name: "Theory Fries",
    description:
      "Skin-on hand-cut potatoes twice-fried crisp, dusted in smoked paprika and flaky sea salt with house yellow dip.",
    price: 119,
    category: "Sides",
    dietary: "veg",
    image: "/images/side-theory-fries.jpg",
    prepMinutes: 7,
    quickOptions: [
      { id: "truffle-dust", label: "Truffle Herb Dust", priceDelta: 35 },
      { id: "extra-dip", label: "Extra Mustard-Garlic Dip", priceDelta: 25 },
    ],
  },
  {
    id: "loaded-cheese-fries",
    index: "10",
    name: "Loaded Cheese Fries",
    description:
      "Crisp paprika fries flooded with warm aged cheddar pour, pickled green jalapenos, crispy shallots, and smoky tomato drizzle.",
    price: 179,
    category: "Sides",
    dietary: "veg",
    image: "/images/side-cheese-fries.jpg",
    prepMinutes: 9,
    tag: "Best Paired",
    quickOptions: [
      { id: "extra-cheese-sauce", label: "Double Cheese Pour", priceDelta: 40 },
      { id: "crispy-chicken-bits", label: "Crispy Chicken Bites", priceDelta: 65 },
    ],
  },
  {
    id: "crispy-onion-rings",
    index: "11",
    name: "Crispy Onion Rings",
    description:
      "Thick-cut sweet onion rings dipped in spiced batter, fried golden and served with roasted garlic herb dip.",
    price: 149,
    category: "Sides",
    dietary: "veg",
    image: "/images/side-onion-rings.jpg",
    prepMinutes: 8,
  },
  {
    id: "classic-lemonade",
    index: "12",
    name: "Classic Lemonade",
    description:
      "Fresh-pressed Gondhoraj-inspired citrus fizz over crushed ice with torn garden mint and a salted rim.",
    price: 99,
    category: "Drinks",
    dietary: "veg",
    image: "/images/drink-lemonade.jpg",
    prepMinutes: 4,
  },
  {
    id: "chocolate-shake",
    index: "13",
    name: "Chocolate Shake",
    description:
      "Thick spun Belgian dark chocolate gelato shake finished with toasted cocoa nibs and chilled glass service.",
    price: 169,
    category: "Drinks",
    dietary: "veg",
    image: "/images/drink-chocolate-shake.jpg",
    prepMinutes: 5,
    tag: "Thick Spun",
  },
  {
    id: "cold-coffee",
    index: "14",
    name: "Cold Coffee",
    description:
      "Double-shot dark roast espresso shaken cold with velvety chilled milk and subtle jaggery caramel notes.",
    price: 149,
    category: "Drinks",
    dietary: "veg",
    image: "/images/drink-cold-coffee.jpg",
    prepMinutes: 5,
  },
];

export const OFFER_BUNDLES: readonly OfferBundle[] = [
  {
    id: "duo-theory-bundle",
    badge: "Demo Combo 01",
    name: "The Duo Theory",
    subtitle: "Two signature burgers and crispy fries built for two.",
    includes: [
      "1x The Theory Classic",
      "1x Crispy Crunch",
      "1x Theory Fries (Regular)",
    ],
    originalPrice: 637,
    bundlePrice: 549,
    dietary: "non-veg",
    image: "/images/burger-theory-classic.jpg",
  },
  {
    id: "lunch-equation-bundle",
    badge: "Demo Combo 02",
    name: "Lunch Equation",
    subtitle: "Balanced midday solo stack with fries and chilled citrus.",
    includes: [
      "1x The Theory Classic",
      "1x Theory Fries",
      "1x Classic Lemonade",
    ],
    originalPrice: 467,
    bundlePrice: 399,
    dietary: "non-veg",
    image: "/images/side-theory-fries.jpg",
  },
  {
    id: "weekend-stack-bundle",
    badge: "Demo Combo 03",
    name: "Weekend Stack",
    subtitle: "Family-style table spread mixing beef-style, chicken, and veg.",
    includes: [
      "2x The Theory Classic",
      "1x Firecracker Chicken",
      "1x The Veggie Equation",
      "2x Theory Fries + 2x Classic Lemonade",
    ],
    originalPrice: 1482,
    bundlePrice: 1199,
    dietary: "non-veg",
    image: "/images/burger-big-bang.jpg",
  },
];

// Build Your Burger Lab Configuration
export const CUSTOM_BURGER_BASE_PRICE = 179;

export const BUN_OPTIONS: readonly BuilderOption[] = [
  {
    id: "brioche",
    label: "Toasted Butter Brioche",
    price: 0,
    note: "Soft glazed crown",
    colorHex: "#D99B4E",
  },
  {
    id: "sesame",
    label: "Toasted Sesame Bun",
    price: 15,
    note: "Classic white & black sesame",
    colorHex: "#C98C43",
  },
  {
    id: "charcoal",
    label: "Charcoal Potato Bun",
    price: 30,
    note: "Velvet matte dark crumb",
    colorHex: "#2B2927",
  },
  {
    id: "multigrain",
    label: "Seeded Multigrain",
    price: 20,
    note: "Oat & flax crust",
    colorHex: "#A47449",
  },
];

export const PATTY_OPTIONS: readonly BuilderOption[] = [
  {
    id: "classic-smash",
    label: "Classic Smash (Beef-style)",
    price: 0,
    note: "Lacy caramelized edges",
    colorHex: "#5C3022",
    dietary: "non-veg",
  },
  {
    id: "buttermilk-chicken",
    label: "Crispy Buttermilk Chicken",
    price: 10,
    note: "Crunchy spiced thigh fillet",
    colorHex: "#B56A2B",
    dietary: "non-veg",
  },
  {
    id: "herb-veggie",
    label: "Black Bean & Mushroom",
    price: 0,
    note: "100% Veg char-seared",
    colorHex: "#4E5B3A",
    dietary: "veg",
  },
  {
    id: "double-smash",
    label: "Double Smash (Beef-style)",
    price: 90,
    note: "Two seared patties stacked",
    colorHex: "#4A2318",
    dietary: "non-veg",
  },
];

export const CHEESE_OPTIONS: readonly BuilderOption[] = [
  {
    id: "aged-cheddar",
    label: "Aged Yellow Cheddar",
    price: 35,
    colorHex: "#FFD447",
  },
  {
    id: "smoked-gouda",
    label: "Smoked Gouda",
    price: 45,
    colorHex: "#F2B84B",
  },
  {
    id: "swiss-gruyere",
    label: "Swiss Gruyere",
    price: 55,
    colorHex: "#EFE4C8",
  },
  {
    id: "double-cheddar",
    label: "Double Molten Cheddar",
    price: 65,
    colorHex: "#FFC82C",
  },
  {
    id: "no-cheese",
    label: "No Cheese",
    price: 0,
  },
];

export const TOPPING_OPTIONS: readonly BuilderOption[] = [
  { id: "iceberg", label: "Crisp Iceberg Lettuce", price: 0, colorHex: "#62A856" },
  { id: "tomato", label: "Blistered Vine Tomato", price: 15, colorHex: "#E94B35" },
  { id: "pickles", label: "Tangy Dill Pickles", price: 15, colorHex: "#5B8E44" },
  { id: "caramel-onions", label: "Caramelized Onions", price: 30, colorHex: "#8B5130" },
  { id: "jalapenos", label: "Pickled Jalapenos", price: 25, colorHex: "#4D8A3F" },
  { id: "mushrooms", label: "Roasted Wild Mushrooms", price: 45, colorHex: "#745C4B" },
];

export const SAUCE_OPTIONS: readonly BuilderOption[] = [
  { id: "theory-yellow", label: "Theory Yellow House Sauce", price: 0, colorHex: "#FFD447" },
  { id: "smoky-bbq", label: "Smoky Hickory BBQ", price: 20, colorHex: "#68291B" },
  { id: "sriracha-mayo", label: "Firecracker Sriracha Mayo", price: 20, colorHex: "#E94B35" },
  { id: "truffle-aioli", label: "Black Truffle Aioli", price: 40, colorHex: "#E8DEC8" },
  { id: "garlic-herb", label: "Roasted Garlic Herb", price: 15, colorHex: "#DFE3C8" },
];

export const EXTRA_OPTIONS: readonly BuilderOption[] = [
  { id: "extra-patty", label: "Add Extra Seared Patty", price: 89, dietary: "non-veg" },
  { id: "crispy-egg", label: "Crispy Sunny Fried Egg", price: 39, dietary: "non-veg" },
  { id: "cheese-pour", label: "Warm Cheddar Cheese Pour", price: 49, dietary: "veg" },
  { id: "crispy-onion-crunch", label: "Beer-Battered Onion Ring", price: 35, dietary: "veg" },
];

export const DEFAULT_BUILDER_SELECTION: CustomBurgerSelection = {
  bunId: "brioche",
  pattyId: "classic-smash",
  cheeseId: "aged-cheddar",
  toppingIds: ["iceberg", "pickles"],
  sauceIds: ["theory-yellow"],
  extraIds: [],
};

export interface PromoRule {
  code: string;
  description: string;
  minSubtotal: number;
  type: "percent" | "flat";
  value: number;
}

export const DEMO_PROMO_CODES: readonly PromoRule[] = [
  {
    code: "THEORY10",
    description: "10% off entire order (Demo)",
    minSubtotal: 0,
    type: "percent",
    value: 10,
  },
  {
    code: "SILIGURI50",
    description: "₹50 off orders ₹399+ (Demo)",
    minSubtotal: 399,
    type: "flat",
    value: 50,
  },
  {
    code: "BUNSTACK",
    description: "₹100 off orders ₹799+ (Demo)",
    minSubtotal: 799,
    type: "flat",
    value: 100,
  },
];

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "gal-hero",
    title: "The Smash Architecture",
    category: "Burgers",
    caption: "Double-crusted patties seared hot and finished with molten cheddar.",
    src: "/images/hero-burger.jpg",
    aspect: "wide",
  },
  {
    id: "gal-kitchen",
    title: "Cast-Iron Sear",
    category: "Kitchen",
    caption: "Open flat-top grilling to lock in crisp caramelized edges.",
    src: "/images/gallery-kitchen.jpg",
    aspect: "square",
  },
  {
    id: "gal-story",
    title: "Warm Butter Glaze",
    category: "Preparation",
    caption: "Every brioche crown toasted and brushed right before assembly.",
    src: "/images/story-craft.jpg",
    aspect: "tall",
  },
  {
    id: "gal-fries",
    title: "Loaded Cheese Fries",
    category: "Sides",
    caption: "Skin-on paprika fries under warm aged cheddar pour and jalapenos.",
    src: "/images/side-cheese-fries.jpg",
    aspect: "square",
  },
  {
    id: "gal-shake",
    title: "Belgian Chocolate Shake",
    category: "Shakes",
    caption: "Thick spun dark chocolate topped with cocoa shavings.",
    src: "/images/drink-chocolate-shake.jpg",
    aspect: "square",
  },
  {
    id: "gal-packaging",
    title: "Carryout Engineering",
    category: "Packaging",
    caption: "Vented matte charcoal clamshells and greaseproof wraps built for heat.",
    src: "/images/gallery-packaging.jpg",
    aspect: "wide",
  },
];

export const DEMO_LOCATION = {
  city: "Siliguri, West Bengal, India",
  neighborhood: "Sevoke Road District (Fictional Concept Location)",
  addressLine1: "Unit 03, Theory Kitchen Block (Demo Placeholder)",
  addressLine2: "Sevoke Road Corridor, Siliguri 734001 (Concept Only)",
  hours: [
    { days: "Monday – Thursday", time: "12:00 PM – 11:00 PM (Demo)" },
    { days: "Friday – Sunday", time: "12:00 PM – 12:30 AM (Demo)" },
  ],
  phonePlaceholder: "+91 00000 00000 (Demo Placeholder)",
  emailPlaceholder: "hello@buntheory-concept.example (Demo Placeholder)",
  socials: [
    { label: "Instagram", handle: "@buntheory.demo (Placeholder)" },
    { label: "X / Twitter", handle: "@buntheory_demo (Placeholder)" },
    { label: "YouTube", handle: "Bun Theory Kitchen (Placeholder)" },
  ],
} as const;
