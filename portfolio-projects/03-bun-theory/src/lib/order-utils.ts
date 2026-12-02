import type {
  CartItem,
  CustomBurgerSelection,
  DemoOrderCustomer,
  DietaryType,
  OrderMode,
} from "./cart-types";
import {
  BUN_OPTIONS,
  CUSTOM_BURGER_BASE_PRICE,
  CHEESE_OPTIONS,
  DEMO_PROMO_CODES,
  EXTRA_OPTIONS,
  PATTY_OPTIONS,
  SAUCE_OPTIONS,
  TOPPING_OPTIONS,
} from "./menu-data";

export const DELIVERY_FEE_STANDARD = 39;
export const FREE_DELIVERY_THRESHOLD = 699;

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export interface CustomBurgerBreakdown {
  unitPrice: number;
  dietary: DietaryType;
  bunLabel: string;
  pattyLabel: string;
  cheeseLabel: string;
  toppingLabels: string[];
  sauceLabels: string[];
  extraLabels: string[];
  lineItems: { label: string; amount: number }[];
  summaryLines: string[];
  canonicalKey: string;
}

export function calculateCustomBurger(
  selection: CustomBurgerSelection
): CustomBurgerBreakdown {
  const bun = BUN_OPTIONS.find((b) => b.id === selection.bunId) ?? BUN_OPTIONS[0];
  const patty =
    PATTY_OPTIONS.find((p) => p.id === selection.pattyId) ?? PATTY_OPTIONS[0];
  const cheese =
    CHEESE_OPTIONS.find((c) => c.id === selection.cheeseId) ?? CHEESE_OPTIONS[0];

  const toppings = TOPPING_OPTIONS.filter((t) =>
    selection.toppingIds.includes(t.id)
  );
  const sauces = SAUCE_OPTIONS.filter((s) => selection.sauceIds.includes(s.id));
  const extras = EXTRA_OPTIONS.filter((e) => selection.extraIds.includes(e.id));

  const lineItems: { label: string; amount: number }[] = [
    { label: "Base Build (Kitchen Prep)", amount: CUSTOM_BURGER_BASE_PRICE },
    { label: `Bun: ${bun.label}`, amount: bun.price },
    { label: `Patty: ${patty.label}`, amount: patty.price },
    { label: `Cheese: ${cheese.label}`, amount: cheese.price },
  ];

  for (const t of toppings) {
    lineItems.push({ label: `Topping: ${t.label}`, amount: t.price });
  }
  for (const s of sauces) {
    lineItems.push({ label: `Sauce: ${s.label}`, amount: s.price });
  }
  for (const e of extras) {
    lineItems.push({ label: `Extra: ${e.label}`, amount: e.price });
  }

  const unitPrice = lineItems.reduce((sum, item) => sum + item.amount, 0);

  const hasNonVegPatty = patty.dietary === "non-veg";
  const hasNonVegExtra = extras.some((e) => e.dietary === "non-veg");
  const dietary: DietaryType =
    hasNonVegPatty || hasNonVegExtra ? "non-veg" : "veg";

  const summaryLines = [
    `Bun: ${bun.label}`,
    `Patty: ${patty.label}`,
    `Cheese: ${cheese.label}`,
    ...(toppings.length
      ? [`Toppings: ${toppings.map((t) => t.label).join(", ")}`]
      : []),
    ...(sauces.length
      ? [`Sauces: ${sauces.map((s) => s.label).join(", ")}`]
      : []),
    ...(extras.length
      ? [`Extras: ${extras.map((e) => e.label).join(", ")}`]
      : []),
  ];

  const sortedToppings = [...toppings.map((t) => t.id)].sort().join(",");
  const sortedSauces = [...sauces.map((s) => s.id)].sort().join(",");
  const sortedExtras = [...extras.map((e) => e.id)].sort().join(",");
  const canonicalKey = `custom::${bun.id}|${patty.id}|${cheese.id}|t:${sortedToppings}|s:${sortedSauces}|e:${sortedExtras}`;

  return {
    unitPrice,
    dietary,
    bunLabel: bun.label,
    pattyLabel: patty.label,
    cheeseLabel: cheese.label,
    toppingLabels: toppings.map((t) => t.label),
    sauceLabels: sauces.map((s) => s.label),
    extraLabels: extras.map((e) => e.label),
    lineItems,
    summaryLines,
    canonicalKey,
  };
}

export interface PromoEvaluation {
  valid: boolean;
  code: string | null;
  discountAmount: number;
  message: string;
}

export function evaluatePromoCode(
  rawCode: string | null,
  subtotal: number
): PromoEvaluation {
  const normalized = (rawCode ?? "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, code: null, discountAmount: 0, message: "" };
  }

  const rule = DEMO_PROMO_CODES.find((p) => p.code === normalized);
  if (!rule) {
    return {
      valid: false,
      code: null,
      discountAmount: 0,
      message: "Code not recognized. Try THEORY10, SILIGURI50, or BUNSTACK.",
    };
  }

  if (subtotal < rule.minSubtotal) {
    return {
      valid: false,
      code: null,
      discountAmount: 0,
      message: `${rule.code} requires a minimum subtotal of ${formatINR(rule.minSubtotal)}.`,
    };
  }

  const discountAmount =
    rule.type === "percent"
      ? Math.round((subtotal * rule.value) / 100)
      : Math.min(subtotal, rule.value);

  return {
    valid: true,
    code: rule.code,
    discountAmount,
    message: `${rule.code} applied (${rule.description})`,
  };
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  promoMessage: string;
  appliedPromoCode: string | null;
  amountToFreeDelivery: number;
}

export function calculateCartTotals(
  items: readonly CartItem[],
  promoCode: string | null,
  mode: OrderMode
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const promo = evaluatePromoCode(promoCode, subtotal);
  const discountedSubtotal = Math.max(0, subtotal - promo.discountAmount);

  const deliveryFee =
    subtotal === 0 || mode === "pickup" || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE_STANDARD;

  const total = discountedSubtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return {
    itemCount,
    subtotal,
    discountAmount: promo.discountAmount,
    deliveryFee,
    total,
    promoMessage: promo.message,
    appliedPromoCode: promo.valid ? promo.code : null,
    amountToFreeDelivery,
  };
}

export interface CheckoutValidationErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  address?: string;
}

export function validateCheckoutCustomer(
  customer: DemoOrderCustomer,
  mode: OrderMode
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (customer.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name (at least 2 characters).";
  }

  const cleanDigits = customer.mobile.replace(/[\s\-+]/g, "");
  const mobileMatch = /^(?:91)?[6-9]\d{9}$/.test(cleanDigits);
  if (!mobileMatch) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(customer.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (mode === "delivery" && customer.address.trim().length < 8) {
    errors.address = "Enter a delivery address (minimum 8 characters) for demo delivery.";
  }

  return errors;
}

export function generateDemoOrderReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `BT-DEMO-${suffix}`;
}
