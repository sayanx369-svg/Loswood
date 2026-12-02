"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, ShoppingBag } from "lucide-react";
import type { CustomBurgerSelection } from "@/lib/cart-types";
import {
  BUN_OPTIONS,
  CHEESE_OPTIONS,
  DEFAULT_BUILDER_SELECTION,
  EXTRA_OPTIONS,
  PATTY_OPTIONS,
  SAUCE_OPTIONS,
  TOPPING_OPTIONS,
} from "@/lib/menu-data";
import { calculateCustomBurger, formatINR } from "@/lib/order-utils";
import { DietaryBadge } from "./BrandMarks";
import { useCart } from "./CartProvider";
import { ScrollReveal } from "./EditorialMotion";

function BurgerVisualStack({
  selection,
}: {
  selection: CustomBurgerSelection;
}) {
  const bun =
    BUN_OPTIONS.find((b) => b.id === selection.bunId) ?? BUN_OPTIONS[0];
  const patty =
    PATTY_OPTIONS.find((p) => p.id === selection.pattyId) ?? PATTY_OPTIONS[0];
  const cheese =
    CHEESE_OPTIONS.find((c) => c.id === selection.cheeseId) ??
    CHEESE_OPTIONS[0];
  const toppings = TOPPING_OPTIONS.filter((t) =>
    selection.toppingIds.includes(t.id)
  );
  const sauces = SAUCE_OPTIONS.filter((s) =>
    selection.sauceIds.includes(s.id)
  );
  const hasDoublePatty =
    selection.pattyId === "double-smash" ||
    selection.extraIds.includes("extra-patty");
  const hasEgg = selection.extraIds.includes("crispy-egg");
  const hasOnionRing = selection.extraIds.includes("crispy-onion-crunch");

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[rgba(245,240,230,0.08)] bg-[#0B0B0B] px-5 py-7">
      <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px] text-[#A6A6A6]">
        <span>LIVE STACK PREVIEW</span>
        <span>
          {2 +
            (hasDoublePatty ? 2 : 1) +
            (cheese.id !== "no-cheese" ? 1 : 0) +
            toppings.length +
            sauces.length +
            selection.extraIds.length}{" "}
          layers
        </span>
      </div>

      <div className="flex w-full max-w-[260px] flex-col items-center gap-1.5 py-2">
        {/* Crown Bun */}
        <div
          className="relative h-11 w-[210px] rounded-t-[999px] rounded-b-[10px] border border-black/20 transition-colors duration-200"
          style={{ backgroundColor: bun.colorHex ?? "#D99B4E" }}
        >
          {(bun.id === "sesame" || bun.id === "multigrain") && (
            <div className="absolute inset-x-8 top-3 flex justify-between opacity-75">
              <span className="h-1 w-2 rounded-full bg-[#F5F0E6]" />
              <span className="h-1 w-2 rounded-full bg-[#F5F0E6]" />
              <span className="h-1 w-2 rounded-full bg-[#F5F0E6]" />
              <span className="h-1 w-2 rounded-full bg-[#F5F0E6]" />
            </div>
          )}
        </div>

        {/* Sauces */}
        {sauces.map((sauce) => (
          <div
            key={sauce.id}
            className="h-2 w-[190px] rounded-full transition-colors duration-200"
            style={{ backgroundColor: sauce.colorHex ?? "#FFD447" }}
            title={sauce.label}
          />
        ))}

        {/* Toppings */}
        {toppings.map((t) => (
          <div
            key={t.id}
            className="h-2.5 w-[205px] rounded-full transition-colors duration-200"
            style={{ backgroundColor: t.colorHex ?? "#62A856" }}
            title={t.label}
          />
        ))}

        {/* Optional Crispy Onion Ring */}
        {hasOnionRing && (
          <div className="h-3.5 w-[188px] rounded-full border-2 border-[#D48A3B] bg-[#A75F22]" />
        )}

        {/* Optional Crispy Fried Egg */}
        {hasEgg && (
          <div className="flex h-3.5 w-[184px] items-center justify-center rounded-full bg-[#F5F0E6]">
            <span className="h-2.5 w-8 rounded-full bg-[#FFD447]" />
          </div>
        )}

        {/* Cheese */}
        {cheese.id !== "no-cheese" && (
          <div
            className="h-3 w-[214px] rounded-[4px] transition-colors duration-200"
            style={{ backgroundColor: cheese.colorHex ?? "#FFD447" }}
          />
        )}

        {/* Primary Patty */}
        <div
          className="h-6 w-[206px] rounded-lg border border-black/30 transition-colors duration-200"
          style={{ backgroundColor: patty.colorHex ?? "#5C3022" }}
        />

        {/* Second Patty if Double Smash or Extra Patty */}
        {hasDoublePatty && (
          <div
            className="h-6 w-[206px] rounded-lg border border-black/30 transition-colors duration-200"
            style={{ backgroundColor: patty.colorHex ?? "#4A2318" }}
          />
        )}

        {/* Heel Bun */}
        <div
          className="h-6 w-[204px] rounded-t-[6px] rounded-b-[14px] border border-black/20 transition-colors duration-200"
          style={{ backgroundColor: bun.colorHex ?? "#D99B4E" }}
        />
      </div>
    </div>
  );
}

export function BuildYourBurgerSection() {
  const { addCustomBurger } = useCart();
  const [selection, setSelection] = useState<CustomBurgerSelection>(
    DEFAULT_BUILDER_SELECTION
  );

  const breakdown = useMemo(
    () => calculateCustomBurger(selection),
    [selection]
  );

  const toggleListItem = (
    key: "toppingIds" | "sauceIds" | "extraIds",
    id: string,
    maxCount?: number
  ) => {
    setSelection((prev) => {
      const current = prev[key];
      if (current.includes(id)) {
        return { ...prev, [key]: current.filter((item) => item !== id) };
      }
      if (maxCount && current.length >= maxCount) {
        return { ...prev, [key]: [...current.slice(1), id] };
      }
      return { ...prev, [key]: [...current, id] };
    });
  };

  const resetBuilder = () => {
    setSelection(DEFAULT_BUILDER_SELECTION);
  };

  return (
    <section
      id="build"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#151515] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Interactive Burger Lab · Live Pricing
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              BUILD YOUR BURGER
            </h2>
            <p className="mt-2.5 max-w-[38rem] text-[15px] leading-[1.6] text-[#A6A6A6]">
              Select every layer from toasted brioche to double smash and house
              truffle aioli. Different combinations are tracked separately in
              your cart.
            </p>
          </div>

          <button
            type="button"
            onClick={resetBuilder}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] px-4 text-[13px] font-medium text-[#C9C3B8] transition-colors hover:border-[#FFD447]/60 hover:text-[#F5F0E6]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Reset customization</span>
          </button>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Customization Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* 01 Bun */}
            <fieldset>
              <legend className="mb-3 flex items-center gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="text-[#FFD447]">01</span>
                <span>BUN TYPE</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUN_OPTIONS.map((bun) => {
                  const selected = selection.bunId === bun.id;
                  return (
                    <button
                      key={bun.id}
                      type="button"
                      onClick={() =>
                        setSelection((p) => ({ ...p, bunId: bun.id }))
                      }
                      aria-pressed={selected}
                      className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#1D1C19]"
                          : "border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] hover:border-[rgba(245,240,230,0.24)]"
                      }`}
                    >
                      <div>
                        <div className="text-[14px] font-medium text-[#F5F0E6]">
                          {bun.label}
                        </div>
                        {bun.note && (
                          <div className="mt-0.5 text-[12px] text-[#A6A6A6]">
                            {bun.note}
                          </div>
                        )}
                      </div>
                      <span className="font-mono text-[13px] text-[#FFD447] tabular-nums">
                        {bun.price > 0 ? `+${formatINR(bun.price)}` : "Included"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 02 Patty */}
            <fieldset>
              <legend className="mb-3 flex items-center gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="text-[#FFD447]">02</span>
                <span>PATTY TYPE</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PATTY_OPTIONS.map((patty) => {
                  const selected = selection.pattyId === patty.id;
                  return (
                    <button
                      key={patty.id}
                      type="button"
                      onClick={() =>
                        setSelection((p) => ({ ...p, pattyId: patty.id }))
                      }
                      aria-pressed={selected}
                      className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#1D1C19]"
                          : "border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] hover:border-[rgba(245,240,230,0.24)]"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {patty.dietary && (
                          <span className="mt-0.5">
                            <DietaryBadge dietary={patty.dietary} />
                          </span>
                        )}
                        <div>
                          <div className="text-[14px] font-medium text-[#F5F0E6]">
                            {patty.label}
                          </div>
                          {patty.note && (
                            <div className="mt-0.5 text-[12px] text-[#A6A6A6]">
                              {patty.note}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="font-mono text-[13px] text-[#FFD447] tabular-nums">
                        {patty.price > 0
                          ? `+${formatINR(patty.price)}`
                          : "Included"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 03 Cheese */}
            <fieldset>
              <legend className="mb-3 flex items-center gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="text-[#FFD447]">03</span>
                <span>CHEESE</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {CHEESE_OPTIONS.map((cheese) => {
                  const selected = selection.cheeseId === cheese.id;
                  return (
                    <button
                      key={cheese.id}
                      type="button"
                      onClick={() =>
                        setSelection((p) => ({ ...p, cheeseId: cheese.id }))
                      }
                      aria-pressed={selected}
                      className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-medium transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#FFD447] text-[#0B0B0B]"
                          : "border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] text-[#C9C3B8] hover:border-[rgba(245,240,230,0.28)]"
                      }`}
                    >
                      <span>{cheese.label}</span>
                      <span className="font-mono text-[11px] opacity-80 tabular-nums">
                        {cheese.price > 0 ? `+₹${cheese.price}` : "₹0"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 04 Toppings */}
            <fieldset>
              <legend className="mb-3 flex items-center gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="text-[#FFD447]">04</span>
                <span>TOPPINGS (MULTI-SELECT)</span>
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {TOPPING_OPTIONS.map((topping) => {
                  const selected = selection.toppingIds.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleListItem("toppingIds", topping.id)}
                      aria-pressed={selected}
                      className={`flex h-11 items-center justify-between rounded-lg border px-3.5 text-[13px] transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#1D1C19] text-[#F5F0E6]"
                          : "border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] text-[#C9C3B8] hover:border-[rgba(245,240,230,0.24)]"
                      }`}
                    >
                      <span>{topping.label}</span>
                      <span className="font-mono text-[12px] text-[#FFD447] tabular-nums">
                        {topping.price > 0 ? `+₹${topping.price}` : "Free"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 05 Sauces */}
            <fieldset>
              <legend className="mb-3 flex items-center justify-between gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="flex items-center gap-2">
                  <span className="text-[#FFD447]">05</span>
                  <span>SAUCES (UP TO 3)</span>
                </span>
                <span className="text-[#A6A6A6]">
                  {selection.sauceIds.length}/3 selected
                </span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {SAUCE_OPTIONS.map((sauce) => {
                  const selected = selection.sauceIds.includes(sauce.id);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => toggleListItem("sauceIds", sauce.id, 3)}
                      aria-pressed={selected}
                      className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-medium transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#FFD447] text-[#0B0B0B]"
                          : "border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] text-[#C9C3B8] hover:border-[rgba(245,240,230,0.28)]"
                      }`}
                    >
                      <span>{sauce.label}</span>
                      <span className="font-mono text-[11px] opacity-80 tabular-nums">
                        {sauce.price > 0 ? `+₹${sauce.price}` : "Free"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 06 Extras */}
            <fieldset>
              <legend className="mb-3 flex items-center gap-2 font-mono text-[12px] text-[#F5F0E6]">
                <span className="text-[#FFD447]">06</span>
                <span>EXTRAS</span>
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {EXTRA_OPTIONS.map((extra) => {
                  const selected = selection.extraIds.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleListItem("extraIds", extra.id)}
                      aria-pressed={selected}
                      className={`flex h-11 items-center justify-between rounded-lg border px-3.5 text-[13px] transition-colors duration-150 ${
                        selected
                          ? "border-[#FFD447] bg-[#1D1C19] text-[#F5F0E6]"
                          : "border-[rgba(245,240,230,0.1)] bg-[#0B0B0B] text-[#C9C3B8] hover:border-[rgba(245,240,230,0.24)]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {extra.dietary && (
                          <DietaryBadge dietary={extra.dietary} />
                        )}
                        <span>{extra.label}</span>
                      </span>
                      <span className="font-mono text-[12px] text-[#FFD447] tabular-nums">
                        +{formatINR(extra.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Right Live Summary & Breakdown */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[rgba(245,240,230,0.12)] bg-[#1D1C19] p-6">
              <div className="flex items-center justify-between border-b border-[rgba(245,240,230,0.1)] pb-4">
                <div>
                  <p className="font-mono text-[11px] text-[#FFD447]">
                    YOUR CUSTOM BUILD
                  </p>
                  <h3 className="mt-1 font-display text-[22px] font-bold text-[#F5F0E6]">
                    Custom Theory Burger
                  </h3>
                </div>
                <DietaryBadge dietary={breakdown.dietary} showLabel />
              </div>

              <div className="mt-5">
                <BurgerVisualStack selection={selection} />
              </div>

              {/* Price Breakdown */}
              <div className="mt-5 border-t border-[rgba(245,240,230,0.1)] pt-4">
                <p className="mb-2.5 font-mono text-[11px] text-[#A6A6A6]">
                  PRICE BREAKDOWN
                </p>
                <ul className="space-y-1.5 text-[13px]">
                  {breakdown.lineItems.map((line, index) => (
                    <li
                      key={`${line.label}-${index}`}
                      className="flex items-center justify-between gap-2 text-[#C9C3B8]"
                    >
                      <span className="truncate">{line.label}</span>
                      <span className="font-mono text-[12px] text-[#F5F0E6] tabular-nums">
                        {formatINR(line.amount)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-baseline justify-between border-t border-[rgba(245,240,230,0.12)] pt-4">
                  <span className="text-[15px] font-medium text-[#F5F0E6]">
                    Custom Burger Total
                  </span>
                  <span
                    data-testid="builder-total-price"
                    className="font-mono text-[26px] font-bold text-[#FFD447] tabular-nums"
                  >
                    {formatINR(breakdown.unitPrice)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => addCustomBurger(selection)}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFD447] px-5 text-[15px] font-semibold text-[#0B0B0B] transition-colors duration-150 hover:bg-[#FFE070] active:scale-[0.98]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  <span>Add Custom Burger · {formatINR(breakdown.unitPrice)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
