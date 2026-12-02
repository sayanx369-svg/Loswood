"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Store,
  Truck,
  X,
} from "lucide-react";
import type { DemoOrderCustomer, DemoOrderRecord } from "@/lib/cart-types";
import {
  formatINR,
  validateCheckoutCustomer,
  type CheckoutValidationErrors,
} from "@/lib/order-utils";
import { useCart } from "./CartProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

const INITIAL_CUSTOMER: DemoOrderCustomer = {
  fullName: "",
  mobile: "",
  email: "",
  address: "",
  landmark: "",
  instructions: "",
};

export function CheckoutModal() {
  const {
    items,
    totals,
    orderMode,
    setOrderMode,
    isCheckoutOpen,
    setIsCheckoutOpen,
    placeDemoOrder,
  } = useCart();

  const [customer, setCustomer] = useState<DemoOrderCustomer>(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [completedOrder, setCompletedOrder] = useState<DemoOrderRecord | null>(
    null
  );

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCheckoutOpen(false);
        setCompletedOrder(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCheckoutOpen, setIsCheckoutOpen]);

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validation = validateCheckoutCustomer(customer, orderMode);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const created = placeDemoOrder(customer);
    setCompletedOrder(created);
    setCustomer(INITIAL_CUSTOMER);
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Demo checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0B0B0B]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="bun-scroll relative z-10 max-h-[92svh] w-full max-w-[920px] overflow-y-auto rounded-2xl border border-[rgba(245,240,230,0.14)] bg-[#151515]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[rgba(245,240,230,0.1)] bg-[#151515]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] text-[#FFD447]">
                  DEMO ORDERING EXPERIENCE · PORTFOLIO SIMULATION
                </p>
                <h2 className="font-display text-[22px] font-bold text-[#F5F0E6]">
                  {completedOrder
                    ? "Demo Order Created"
                    : "Checkout — Concept Demonstration"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close checkout"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] text-[#F5F0E6] hover:border-[#FFD447]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {completedOrder ? (
              <div className="p-6 sm:p-8">
                <div className="rounded-2xl border border-[rgba(76,195,138,0.35)] bg-[#0B0B0B] p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#4CC38A]"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="font-mono text-[12px] text-[#4CC38A]">
                          SIMULATED SUBMISSION COMPLETE
                        </p>
                        <h3 className="mt-1 font-display text-[24px] font-bold text-[#F5F0E6]">
                          Reference: {completedOrder.orderRef}
                        </h3>
                        <p className="mt-1 text-[14px] text-[#C9C3B8]">
                          Thank you, {completedOrder.customer.fullName}. This
                          demo order is saved locally in your browser so you can
                          preview the simulated kitchen tracker.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[rgba(245,240,230,0.1)] bg-[#151515] px-4 py-3 text-left sm:text-right">
                      <div className="font-mono text-[11px] text-[#A6A6A6]">
                        Demo Total ({completedOrder.mode})
                      </div>
                      <div className="font-mono text-[22px] font-bold text-[#FFD447] tabular-nums">
                        {formatINR(completedOrder.total)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-[rgba(255,212,71,0.22)] bg-[#151515] p-3.5 text-[13px] text-[#C9C3B8]">
                    <strong className="text-[#FFD447]">Portfolio Notice:</strong>{" "}
                    Bun Theory is a fictional concept project by Losewood. No
                    order was transmitted to any restaurant and no real payment
                    was charged.
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#tracker"
                      onClick={handleClose}
                      className="inline-flex h-11 items-center rounded-lg bg-[#FFD447] px-5 text-[14px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
                    >
                      Open Order Tracking Demo
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex h-11 items-center rounded-lg border border-[rgba(245,240,230,0.16)] bg-[#151515] px-5 text-[14px] font-medium text-[#F5F0E6] hover:border-[#FFD447]"
                    >
                      Continue Exploring
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12"
              >
                {/* Left Form Fields */}
                <div className="space-y-6 lg:col-span-7">
                  <div className="rounded-xl border border-[rgba(255,212,71,0.28)] bg-[#0B0B0B] p-4 text-[13px] leading-[1.5] text-[#C9C3B8]">
                    <span className="font-semibold text-[#FFD447]">
                      Demonstration Notice:
                    </span>{" "}
                    This checkout demonstrates Losewood&apos;s e-commerce UX. Do
                    not enter sensitive payment card details; no order is sent
                    to a live kitchen.
                  </div>

                  {/* Order Mode */}
                  <div>
                    <p className="mb-2.5 font-mono text-[12px] text-[#F5F0E6]">
                      01 · ORDER OPTION
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setOrderMode("delivery")}
                        className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-colors ${
                          orderMode === "delivery"
                            ? "border-[#FFD447] bg-[#1D1C19] text-[#F5F0E6]"
                            : "border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] text-[#A6A6A6]"
                        }`}
                      >
                        <Truck className="h-4 w-4 text-[#FFD447]" strokeWidth={1.5} />
                        <div>
                          <div className="text-[14px] font-semibold">
                            Delivery
                          </div>
                          <div className="text-[12px] text-[#A6A6A6]">
                            Siliguri Demo Zone
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setOrderMode("pickup")}
                        className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-colors ${
                          orderMode === "pickup"
                            ? "border-[#FFD447] bg-[#1D1C19] text-[#F5F0E6]"
                            : "border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] text-[#A6A6A6]"
                        }`}
                      >
                        <Store className="h-4 w-4 text-[#FFD447]" strokeWidth={1.5} />
                        <div>
                          <div className="text-[14px] font-semibold">
                            Pickup
                          </div>
                          <div className="text-[12px] text-[#A6A6A6]">
                            Zero delivery fee
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-4">
                    <p className="font-mono text-[12px] text-[#F5F0E6]">
                      02 · CUSTOMER DETAILS (DEMO)
                    </p>

                    <div>
                      <label
                        htmlFor="co-fullname"
                        className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                      >
                        Full name <span className="text-[#E94B35]">*</span>
                      </label>
                      <input
                        id="co-fullname"
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) =>
                          setCustomer((c) => ({ ...c, fullName: e.target.value }))
                        }
                        placeholder="Aarav Sen"
                        className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-[#E94B35]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="co-mobile"
                          className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                        >
                          Mobile number <span className="text-[#E94B35]">*</span>
                        </label>
                        <input
                          id="co-mobile"
                          type="tel"
                          required
                          value={customer.mobile}
                          onChange={(e) =>
                            setCustomer((c) => ({ ...c, mobile: e.target.value }))
                          }
                          placeholder="98320 00000"
                          className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                        />
                        {errors.mobile && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-[#E94B35]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.mobile}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="co-email"
                          className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                        >
                          Email <span className="text-[#E94B35]">*</span>
                        </label>
                        <input
                          id="co-email"
                          type="email"
                          required
                          value={customer.email}
                          onChange={(e) =>
                            setCustomer((c) => ({ ...c, email: e.target.value }))
                          }
                          placeholder="aarav@example.com"
                          className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-[#E94B35]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {orderMode === "delivery" ? (
                      <>
                        <div>
                          <label
                            htmlFor="co-address"
                            className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                          >
                            Delivery address{" "}
                            <span className="text-[#E94B35]">*</span>
                          </label>
                          <input
                            id="co-address"
                            type="text"
                            required
                            value={customer.address}
                            onChange={(e) =>
                              setCustomer((c) => ({
                                ...c,
                                address: e.target.value,
                              }))
                            }
                            placeholder="House 14, Hakim Para Demo Lane, Siliguri"
                            className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                          />
                          {errors.address && (
                            <p className="mt-1 flex items-center gap-1 text-[12px] text-[#E94B35]">
                              <AlertCircle className="h-3.5 w-3.5" />
                              <span>{errors.address}</span>
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="co-landmark"
                              className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                            >
                              Landmark
                            </label>
                            <input
                              id="co-landmark"
                              type="text"
                              value={customer.landmark}
                              onChange={(e) =>
                                setCustomer((c) => ({
                                  ...c,
                                  landmark: e.target.value,
                                }))
                              }
                              placeholder="Near City Clock Tower"
                              className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="co-instructions"
                              className="mb-1.5 block text-[13px] font-medium text-[#C9C3B8]"
                            >
                              Delivery instructions
                            </label>
                            <input
                              id="co-instructions"
                              type="text"
                              value={customer.instructions}
                              onChange={(e) =>
                                setCustomer((c) => ({
                                  ...c,
                                  instructions: e.target.value,
                                }))
                              }
                              placeholder="Ring bell once"
                              className="h-11 w-full rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-3.5 text-[14px] text-[#F5F0E6] placeholder:text-[#A6A6A6]/70 focus:border-[#FFD447] focus:outline-none"
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-start gap-3 rounded-xl border border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] p-4 text-[13px] text-[#C9C3B8]">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD447]"
                          strokeWidth={1.5}
                        />
                        <div>
                          <div className="font-semibold text-[#F5F0E6]">
                            Concept Pickup Counter · Siliguri
                          </div>
                          <div className="mt-0.5 text-[#A6A6A6]">
                            Unit 03, Theory Kitchen Block (Demo Placeholder),
                            Sevoke Road Corridor, Siliguri.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Payment Options */}
                  <div className="space-y-2.5">
                    <p className="font-mono text-[12px] text-[#F5F0E6]">
                      03 · PAYMENT OPTION
                    </p>
                    <div className="rounded-xl border border-[#FFD447] bg-[#1D1C19] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-semibold text-[#F5F0E6]">
                          Cash on Delivery — Demonstration Flow
                        </span>
                        <span className="rounded bg-[#FFD447] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0B0B0B]">
                          Active
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-[#C9C3B8]">
                        Simulates order placement locally without collecting
                        payment.
                      </p>
                    </div>

                    <div
                      aria-disabled="true"
                      className="flex cursor-not-allowed items-center justify-between rounded-xl border border-[rgba(245,240,230,0.08)] bg-[#0B0B0B]/60 p-3.5 opacity-60"
                    >
                      <div className="flex items-center gap-2.5">
                        <CreditCard
                          className="h-4 w-4 text-[#A6A6A6]"
                          strokeWidth={1.5}
                        />
                        <div>
                          <div className="text-[14px] font-medium text-[#A6A6A6]">
                            Online Payment (UPI / Cards)
                          </div>
                          <div className="text-[12px] text-[#A6A6A6]">
                            Disabled — No live payment gateway configured in demo
                          </div>
                        </div>
                      </div>
                      <Lock className="h-4 w-4 text-[#A6A6A6]" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Right Order Summary */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] p-5">
                    <h3 className="font-display text-[18px] font-bold text-[#F5F0E6]">
                      Order Summary ({totals.itemCount} items)
                    </h3>

                    <ul className="mt-4 max-h-[240px] space-y-3 overflow-y-auto border-b border-[rgba(245,240,230,0.1)] pb-4">
                      {items.map((item) => (
                        <li
                          key={item.cartKey}
                          className="flex items-start justify-between gap-2 text-[13px]"
                        >
                          <div>
                            <div className="font-medium text-[#F5F0E6]">
                              {item.quantity}× {item.name}
                            </div>
                            {item.customizations.length > 0 && (
                              <div className="mt-0.5 text-[11px] text-[#A6A6A6]">
                                {item.customizations.join(" · ")}
                              </div>
                            )}
                          </div>
                          <span className="font-mono text-[#F5F0E6] tabular-nums">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-4 space-y-2 text-[13px]">
                      <div className="flex justify-between text-[#C9C3B8]">
                        <dt>Subtotal</dt>
                        <dd className="font-mono tabular-nums">
                          {formatINR(totals.subtotal)}
                        </dd>
                      </div>
                      {totals.discountAmount > 0 && (
                        <div className="flex justify-between text-[#4CC38A]">
                          <dt>Promo ({totals.appliedPromoCode})</dt>
                          <dd className="font-mono tabular-nums">
                            −{formatINR(totals.discountAmount)}
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between text-[#C9C3B8]">
                        <dt>
                          {orderMode === "delivery"
                            ? "Demo Delivery Fee"
                            : "Pickup"}
                        </dt>
                        <dd className="font-mono tabular-nums">
                          {totals.deliveryFee > 0
                            ? formatINR(totals.deliveryFee)
                            : "Free"}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-[rgba(245,240,230,0.1)] pt-3 text-[17px] font-bold text-[#F5F0E6]">
                        <dt>Demo Total</dt>
                        <dd className="font-mono text-[#FFD447] tabular-nums">
                          {formatINR(totals.total)}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="submit"
                      disabled={items.length === 0}
                      className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#FFD447] px-5 text-[15px] font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFE070] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Place Demo Order · {formatINR(totals.total)}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
