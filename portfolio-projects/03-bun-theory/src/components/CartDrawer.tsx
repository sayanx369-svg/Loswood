"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { DEMO_PROMO_CODES } from "@/lib/menu-data";
import {
  DELIVERY_FEE_STANDARD,
  FREE_DELIVERY_THRESHOLD,
  formatINR,
} from "@/lib/order-utils";
import { DietaryBadge } from "./BrandMarks";
import { useCart } from "./CartProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

export function CartDrawer() {
  const {
    items,
    totals,
    orderMode,
    setOrderMode,
    promoInput,
    applyPromoCode,
    clearPromoCode,
    updateQuantity,
    removeItem,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
  } = useCart();

  const [draftCode, setDraftCode] = useState<string | null>(null);
  const codeField = draftCode ?? promoInput;
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeField);
    setPromoFeedback(res);
  };

  const handleQuickPromo = (code: string) => {
    setDraftCode(code);
    const res = applyPromoCode(code);
    setPromoFeedback(res);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#0B0B0B]/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[rgba(245,240,230,0.12)] bg-[#151515]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[rgba(245,240,230,0.1)] px-5 py-4">
              <div>
                <p className="font-mono text-[11px] text-[#FFD447]">
                  DEMO ORDER BAG
                </p>
                <h2 className="font-display text-[20px] font-bold text-[#F5F0E6]">
                  Your Cart ({totals.itemCount})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-lg border border-[rgba(245,240,230,0.12)] px-2.5 py-1.5 text-[12px] font-medium text-[#A6A6A6] hover:border-[#E94B35]/60 hover:text-[#E94B35]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close cart"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] text-[#F5F0E6] hover:border-[#FFD447]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="bun-scroll flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] text-[#FFD447]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold text-[#F5F0E6]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 max-w-[260px] text-[14px] text-[#A6A6A6]">
                    Add signature burgers, sides, or assemble a custom build to
                    test the demo checkout.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                    <a
                      href="#menu"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-flex h-10 items-center rounded-lg bg-[#FFD447] px-4 text-[13px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
                    >
                      Browse Menu
                    </a>
                    <a
                      href="#build"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-flex h-10 items-center rounded-lg border border-[rgba(245,240,230,0.16)] bg-[#0B0B0B] px-4 text-[13px] font-medium text-[#F5F0E6] hover:border-[#FFD447]"
                    >
                      Build Custom Burger
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Delivery / Pickup Toggle */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-1">
                    {(["delivery", "pickup"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderMode(mode)}
                        className={`h-9 rounded-lg text-[13px] font-medium capitalize transition-colors ${
                          orderMode === mode
                            ? "bg-[#FFD447] text-[#0B0B0B]"
                            : "text-[#A6A6A6] hover:text-[#F5F0E6]"
                        }`}
                      >
                        {mode === "delivery"
                          ? `Delivery (${
                              totals.amountToFreeDelivery === 0
                                ? "Free"
                                : `₹${DELIVERY_FEE_STANDARD}`
                            })`
                          : "Self Pickup (Free)"}
                      </button>
                    ))}
                  </div>

                  {orderMode === "delivery" && (
                    <div className="rounded-lg border border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] px-3.5 py-2.5 text-[12px] text-[#C9C3B8]">
                      {totals.amountToFreeDelivery > 0 ? (
                        <span>
                          Add{" "}
                          <strong className="font-mono text-[#FFD447]">
                            {formatINR(totals.amountToFreeDelivery)}
                          </strong>{" "}
                          more for free demo delivery (orders{" "}
                          {formatINR(FREE_DELIVERY_THRESHOLD)}+).
                        </span>
                      ) : (
                        <span className="text-[#4CC38A]">
                          Free demo delivery unlocked on this order.
                        </span>
                      )}
                    </div>
                  )}

                  {/* Line Items */}
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={item.cartKey}
                        className="rounded-xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-3.5"
                      >
                        <div className="flex gap-3">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#151515]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <DietaryBadge dietary={item.dietary} />
                                <h3 className="truncate text-[14px] font-semibold text-[#F5F0E6]">
                                  {item.name}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.cartKey)}
                                aria-label={`Remove ${item.name}`}
                                className="rounded p-1 text-[#A6A6A6] hover:text-[#E94B35]"
                              >
                                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                            </div>

                            <p className="mt-0.5 font-mono text-[11px] text-[#A6A6A6]">
                              {item.categoryLabel}
                            </p>

                            {item.customizations.length > 0 && (
                              <ul className="mt-1.5 space-y-0.5 text-[11px] leading-[1.4] text-[#C9C3B8]">
                                {item.customizations.map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                            )}

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#151515]">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.cartKey, -1)}
                                  aria-label={`Decrease ${item.name} quantity`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-[#F5F0E6] hover:text-[#FFD447]"
                                >
                                  <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                                </button>
                                <span className="min-w-[26px] text-center font-mono text-[13px] text-[#F5F0E6] tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.cartKey, 1)}
                                  aria-label={`Increase ${item.name} quantity`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-[#F5F0E6] hover:text-[#FFD447]"
                                >
                                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                                </button>
                              </div>

                              <span className="font-mono text-[14px] font-semibold text-[#FFD447] tabular-nums">
                                {formatINR(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Promo Code Section */}
                  <div className="rounded-xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-3.5">
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <label htmlFor="cart-promo-input" className="sr-only">
                        Demo discount code
                      </label>
                      <div className="relative flex-1">
                        <Tag
                          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A6A6A6]"
                          strokeWidth={1.5}
                        />
                        <input
                          id="cart-promo-input"
                          type="text"
                          value={codeField}
                          onChange={(e) => setDraftCode(e.target.value)}
                          placeholder="Promo code (THEORY10)"
                          className="h-9 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#151515] pl-8 pr-3 font-mono text-[12px] uppercase text-[#F5F0E6] placeholder:normal-case placeholder:text-[#A6A6A6] focus:border-[#FFD447] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="h-9 rounded-lg border border-[rgba(255,212,71,0.5)] bg-[#1D1C19] px-3.5 text-[12px] font-semibold text-[#FFD447] hover:bg-[#FFD447] hover:text-[#0B0B0B]"
                      >
                        Apply
                      </button>
                      {totals.appliedPromoCode && (
                        <button
                          type="button"
                          onClick={() => {
                            clearPromoCode();
                            setDraftCode("");
                            setPromoFeedback(null);
                          }}
                          className="h-9 rounded-lg border border-[rgba(245,240,230,0.14)] px-2.5 text-[12px] text-[#A6A6A6] hover:text-[#F5F0E6]"
                        >
                          Remove
                        </button>
                      )}
                    </form>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {DEMO_PROMO_CODES.map((rule) => (
                        <button
                          key={rule.code}
                          type="button"
                          onClick={() => handleQuickPromo(rule.code)}
                          className="rounded border border-[rgba(245,240,230,0.1)] bg-[#151515] px-2 py-0.5 font-mono text-[11px] text-[#C9C3B8] hover:border-[#FFD447]/60 hover:text-[#FFD447]"
                        >
                          {rule.code}
                        </button>
                      ))}
                    </div>

                    {(promoFeedback?.message || totals.promoMessage) && (
                      <p
                        className={`mt-2 text-[12px] ${
                          totals.appliedPromoCode || promoFeedback?.ok
                            ? "text-[#4CC38A]"
                            : "text-[#E94B35]"
                        }`}
                      >
                        {totals.appliedPromoCode
                          ? totals.promoMessage
                          : promoFeedback?.message}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] px-5 py-4">
                <dl className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#C9C3B8]">
                    <dt>Subtotal</dt>
                    <dd className="font-mono tabular-nums">
                      {formatINR(totals.subtotal)}
                    </dd>
                  </div>
                  {totals.discountAmount > 0 && (
                    <div className="flex justify-between text-[#4CC38A]">
                      <dt>Discount ({totals.appliedPromoCode})</dt>
                      <dd className="font-mono tabular-nums">
                        −{formatINR(totals.discountAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#C9C3B8]">
                    <dt>
                      {orderMode === "delivery"
                        ? "Demo Delivery Fee"
                        : "Pickup Fee"}
                    </dt>
                    <dd className="font-mono tabular-nums">
                      {totals.deliveryFee > 0
                        ? formatINR(totals.deliveryFee)
                        : "Free"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[rgba(245,240,230,0.1)] pt-2.5 text-[16px] font-bold text-[#F5F0E6]">
                    <dt>Total</dt>
                    <dd
                      data-testid="cart-final-total"
                      className="font-mono text-[#FFD447] tabular-nums"
                    >
                      {formatINR(totals.total)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FFD447] px-5 text-[15px] font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFE070]"
                >
                  <span>Proceed to Demo Checkout</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
