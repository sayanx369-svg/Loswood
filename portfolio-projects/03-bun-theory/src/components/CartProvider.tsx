"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  CartItem,
  CustomBurgerSelection,
  DemoOrderCustomer,
  DemoOrderRecord,
  MenuItem,
  OfferBundle,
  OrderMode,
  QuickCustomizationOption,
} from "@/lib/cart-types";
import {
  calculateCartTotals,
  calculateCustomBurger,
  evaluatePromoCode,
  generateDemoOrderReference,
  type CartTotals,
} from "@/lib/order-utils";

const STORAGE_CART_KEY = "bun_theory_cart_v1";
const STORAGE_ORDERS_KEY = "bun_theory_orders_v1";
const STORAGE_PROMO_KEY = "bun_theory_promo_v1";
const STORAGE_MODE_KEY = "bun_theory_mode_v1";

interface PersistedSnapshot {
  items: CartItem[];
  promoCode: string | null;
  orderMode: OrderMode;
  orderHistory: DemoOrderRecord[];
  activeOrderRef: string | null;
  hydrated: boolean;
}

const SERVER_SNAPSHOT: PersistedSnapshot = {
  items: [],
  promoCode: null,
  orderMode: "delivery",
  orderHistory: [],
  activeOrderRef: null,
  hydrated: false,
};

let cachedClientSnapshot: PersistedSnapshot | null = null;
const storeListeners = new Set<() => void>();

function readStorageSnapshot(): PersistedSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (cachedClientSnapshot) return cachedClientSnapshot;

  let items: CartItem[] = [];
  let promoCode: string | null = null;
  let orderMode: OrderMode = "delivery";
  let orderHistory: DemoOrderRecord[] = [];
  let activeOrderRef: string | null = null;

  try {
    const savedCart = window.localStorage.getItem(STORAGE_CART_KEY);
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      if (Array.isArray(parsed)) items = parsed;
    }

    const savedPromo = window.localStorage.getItem(STORAGE_PROMO_KEY);
    if (savedPromo) promoCode = savedPromo;

    const savedMode = window.localStorage.getItem(STORAGE_MODE_KEY);
    if (savedMode === "delivery" || savedMode === "pickup") {
      orderMode = savedMode;
    }

    const savedOrders = window.localStorage.getItem(STORAGE_ORDERS_KEY);
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      if (Array.isArray(parsedOrders) && parsedOrders.length > 0) {
        orderHistory = parsedOrders;
        activeOrderRef = parsedOrders[0].orderRef ?? null;
      }
    }
  } catch {
    // Ignore malformed storage entries
  }

  cachedClientSnapshot = {
    items,
    promoCode,
    orderMode,
    orderHistory,
    activeOrderRef,
    hydrated: true,
  };
  return cachedClientSnapshot;
}

function updateStore(
  updater: (prev: PersistedSnapshot) => PersistedSnapshot
) {
  const next = updater(readStorageSnapshot());
  cachedClientSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(next.items));
      if (next.promoCode) {
        window.localStorage.setItem(STORAGE_PROMO_KEY, next.promoCode);
      } else {
        window.localStorage.removeItem(STORAGE_PROMO_KEY);
      }
      window.localStorage.setItem(STORAGE_MODE_KEY, next.orderMode);
      window.localStorage.setItem(
        STORAGE_ORDERS_KEY,
        JSON.stringify(next.orderHistory)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  storeListeners.forEach((listener) => listener());
}

function subscribeStore(listener: () => void) {
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  orderMode: OrderMode;
  promoInput: string;
  setOrderMode: (mode: OrderMode) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  addMenuItem: (
    item: MenuItem,
    selectedOptions?: QuickCustomizationOption[]
  ) => void;
  addCustomBurger: (selection: CustomBurgerSelection) => void;
  addOfferBundle: (bundle: OfferBundle) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  activeOrder: DemoOrderRecord | null;
  orderHistory: DemoOrderRecord[];
  placeDemoOrder: (customer: DemoOrderCustomer) => DemoOrderRecord;
  advanceOrderStage: (orderRef: string, targetStageIndex?: number) => void;
  selectTrackedOrder: (orderRef: string) => void;
  toastMessage: string | null;
  dismissToast: () => void;
  hydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeStore,
    readStorageSnapshot,
    () => SERVER_SNAPSHOT
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totals = useMemo(
    () =>
      calculateCartTotals(
        snapshot.items,
        snapshot.promoCode,
        snapshot.orderMode
      ),
    [snapshot.items, snapshot.promoCode, snapshot.orderMode]
  );

  const upsertCartItem = useCallback((newItem: Omit<CartItem, "quantity">) => {
    updateStore((prev) => {
      const existingIndex = prev.items.findIndex(
        (entry) => entry.cartKey === newItem.cartKey
      );
      if (existingIndex >= 0) {
        const updated = [...prev.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return { ...prev, items: updated };
      }
      return { ...prev, items: [...prev.items, { ...newItem, quantity: 1 }] };
    });
  }, []);

  const addMenuItem = useCallback(
    (item: MenuItem, selectedOptions: QuickCustomizationOption[] = []) => {
      const sortedIds = [...selectedOptions.map((o) => o.id)].sort().join(",");
      const cartKey = sortedIds
        ? `menu::${item.id}::${sortedIds}`
        : `menu::${item.id}`;
      const extraCost = selectedOptions.reduce(
        (sum, opt) => sum + opt.priceDelta,
        0
      );

      upsertCartItem({
        cartKey,
        productId: item.id,
        name: item.name,
        unitPrice: item.price + extraCost,
        image: item.image,
        dietary: item.dietary,
        categoryLabel: item.category,
        customizations: selectedOptions.map((o) =>
          o.priceDelta > 0 ? `${o.label} (+₹${o.priceDelta})` : o.label
        ),
      });
      setToastMessage(`${item.name} added to cart`);
    },
    [upsertCartItem]
  );

  const addCustomBurger = useCallback(
    (selection: CustomBurgerSelection) => {
      const breakdown = calculateCustomBurger(selection);
      upsertCartItem({
        cartKey: breakdown.canonicalKey,
        productId: "custom-burger",
        name: "Custom Theory Burger",
        unitPrice: breakdown.unitPrice,
        image: "/images/hero-burger.jpg",
        dietary: breakdown.dietary,
        categoryLabel: "Build Your Burger",
        customizations: breakdown.summaryLines,
        isCustomBurger: true,
      });
      setToastMessage("Custom Theory Burger added to cart");
      setIsCartOpen(true);
    },
    [upsertCartItem]
  );

  const addOfferBundle = useCallback(
    (bundle: OfferBundle) => {
      upsertCartItem({
        cartKey: `bundle::${bundle.id}`,
        productId: bundle.id,
        name: bundle.name,
        unitPrice: bundle.bundlePrice,
        image: bundle.image,
        dietary: bundle.dietary,
        categoryLabel: "Demo Bundle Offer",
        customizations: [...bundle.includes],
      });
      setToastMessage(`${bundle.name} added to cart`);
      setIsCartOpen(true);
    },
    [upsertCartItem]
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    updateStore((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    updateStore((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.cartKey !== cartKey),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateStore((prev) => ({
      ...prev,
      items: [],
      promoCode: null,
    }));
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const evaluation = evaluatePromoCode(rawCode, totals.subtotal);
      if (evaluation.valid && evaluation.code) {
        updateStore((prev) => ({ ...prev, promoCode: evaluation.code }));
        return { ok: true, message: evaluation.message };
      }
      return { ok: false, message: evaluation.message };
    },
    [totals.subtotal]
  );

  const clearPromoCode = useCallback(() => {
    updateStore((prev) => ({ ...prev, promoCode: null }));
  }, []);

  const setOrderMode = useCallback((mode: OrderMode) => {
    updateStore((prev) => ({ ...prev, orderMode: mode }));
  }, []);

  const placeDemoOrder = useCallback(
    (customer: DemoOrderCustomer) => {
      const orderRef = generateDemoOrderReference();
      const record: DemoOrderRecord = {
        orderRef,
        createdAtIso: new Date().toISOString(),
        mode: snapshot.orderMode,
        paymentMethod: "cod-demo",
        customer,
        items: [...snapshot.items],
        promoCode: totals.appliedPromoCode,
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        currentStageIndex: 0,
      };
      updateStore((prev) => ({
        ...prev,
        orderHistory: [record, ...prev.orderHistory].slice(0, 8),
        activeOrderRef: orderRef,
        items: [],
        promoCode: null,
      }));
      return record;
    },
    [snapshot.items, snapshot.orderMode, totals]
  );

  const advanceOrderStage = useCallback(
    (orderRef: string, targetStageIndex?: number) => {
      updateStore((prev) => ({
        ...prev,
        orderHistory: prev.orderHistory.map((ord) => {
          if (ord.orderRef !== orderRef) return ord;
          const nextIndex =
            typeof targetStageIndex === "number"
              ? Math.max(0, Math.min(3, targetStageIndex))
              : Math.min(3, ord.currentStageIndex + 1);
          return { ...ord, currentStageIndex: nextIndex };
        }),
      }));
    },
    []
  );

  const selectTrackedOrder = useCallback((orderRef: string) => {
    updateStore((prev) => ({ ...prev, activeOrderRef: orderRef }));
  }, []);

  const activeOrder = useMemo(() => {
    if (!snapshot.orderHistory.length) return null;
    if (!snapshot.activeOrderRef) return snapshot.orderHistory[0];
    return (
      snapshot.orderHistory.find(
        (o) => o.orderRef === snapshot.activeOrderRef
      ) ?? snapshot.orderHistory[0]
    );
  }, [snapshot.orderHistory, snapshot.activeOrderRef]);

  const value: CartContextValue = {
    items: snapshot.items,
    totals,
    orderMode: snapshot.orderMode,
    promoInput: snapshot.promoCode ?? "",
    setOrderMode,
    applyPromoCode,
    clearPromoCode,
    addMenuItem,
    addCustomBurger,
    addOfferBundle,
    updateQuantity,
    removeItem,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    activeOrder,
    orderHistory: snapshot.orderHistory,
    placeDemoOrder,
    advanceOrderStage,
    selectTrackedOrder,
    toastMessage,
    dismissToast: () => setToastMessage(null),
    hydrated: snapshot.hydrated,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
