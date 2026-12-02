export type MenuCategory =
  | "All"
  | "Beef-style"
  | "Chicken"
  | "Vegetarian"
  | "Sides"
  | "Drinks";

export type DietaryType = "veg" | "non-veg";

export interface QuickCustomizationOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  index: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "All">;
  dietary: DietaryType;
  image: string;
  prepMinutes: number;
  tag?: string;
  isSignatureBurger?: boolean;
  quickOptions?: readonly QuickCustomizationOption[];
}

export interface OfferBundle {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  includes: readonly string[];
  originalPrice: number;
  bundlePrice: number;
  dietary: DietaryType;
  image: string;
}

export interface BuilderOption {
  id: string;
  label: string;
  price: number;
  note?: string;
  colorHex?: string;
  dietary?: DietaryType;
}

export interface CustomBurgerSelection {
  bunId: string;
  pattyId: string;
  cheeseId: string;
  toppingIds: string[];
  sauceIds: string[];
  extraIds: string[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
  dietary: DietaryType;
  categoryLabel: string;
  customizations: string[];
  isCustomBurger?: boolean;
}

export type OrderMode = "delivery" | "pickup";

export type OrderStage =
  | "Order Received"
  | "Preparing"
  | "Ready"
  | "Completed";

export interface DemoOrderCustomer {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  landmark: string;
  instructions: string;
}

export interface DemoOrderRecord {
  orderRef: string;
  createdAtIso: string;
  mode: OrderMode;
  paymentMethod: "cod-demo";
  customer: DemoOrderCustomer;
  items: CartItem[];
  promoCode: string | null;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  currentStageIndex: number;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  aspect: "wide" | "tall" | "square";
}
