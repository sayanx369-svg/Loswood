"use client";

import React, { useEffect, useState } from "react";
import { Check, ChefHat, Clock, PackageCheck, Receipt } from "lucide-react";
import type { OrderStage } from "@/lib/cart-types";
import { formatINR } from "@/lib/order-utils";
import { useCart } from "./CartProvider";
import { ScrollReveal } from "./EditorialMotion";

const STAGES: {
  stage: OrderStage;
  detail: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    stage: "Order Received",
    detail: "Demo ticket logged at the kitchen pass.",
    icon: Receipt,
  },
  {
    stage: "Preparing",
    detail: "Simulated grill sear, toasted brioche, and assembly.",
    icon: ChefHat,
  },
  {
    stage: "Ready",
    detail: "Packed in vented matte charcoal carryout box.",
    icon: PackageCheck,
  },
  {
    stage: "Completed",
    detail: "Demo handoff / pickup simulation finished.",
    icon: Check,
  },
];

export function OrderTrackerSection() {
  const { activeOrder, orderHistory, advanceOrderStage, selectTrackedOrder } =
    useCart();
  const [autoAdvance, setAutoAdvance] = useState(false);

  // Local sample stage when user hasn't placed a checkout order yet
  const [previewStage, setPreviewStage] = useState(1);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      if (activeOrder) {
        if (activeOrder.currentStageIndex < 3) {
          advanceOrderStage(activeOrder.orderRef);
        } else {
          setAutoAdvance(false);
        }
      } else {
        setPreviewStage((prev) => (prev < 3 ? prev + 1 : 0));
      }
    }, 2200);
    return () => window.clearInterval(timer);
  }, [autoAdvance, activeOrder, advanceOrderStage]);

  const currentStageIndex = activeOrder
    ? activeOrder.currentStageIndex
    : previewStage;

  return (
    <section
      id="tracker"
      className="border-b border-[rgba(245,240,230,0.08)] bg-[#151515] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#FFD447]">
              Frontend Simulation · Order Tracking Demo
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[#F5F0E6]">
              SIMULATED KITCHEN TRACKER
            </h2>
            <p className="mt-2.5 max-w-[40rem] text-[15px] leading-[1.6] text-[#A6A6A6]">
              Clearly labelled frontend order-stage simulation. No live
              restaurant telemetry or GPS driver tracking is connected.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (activeOrder) {
                  const next =
                    activeOrder.currentStageIndex >= 3
                      ? 0
                      : activeOrder.currentStageIndex + 1;
                  advanceOrderStage(activeOrder.orderRef, next);
                } else {
                  setPreviewStage((prev) => (prev >= 3 ? 0 : prev + 1));
                }
              }}
              className="inline-flex h-10 items-center rounded-lg bg-[#FFD447] px-4 text-[13px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
            >
              {currentStageIndex >= 3
                ? "Restart Simulation"
                : "Advance Stage"}
            </button>

            <button
              type="button"
              onClick={() => setAutoAdvance((v) => !v)}
              aria-pressed={autoAdvance}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-[13px] font-medium transition-colors ${
                autoAdvance
                  ? "border-[#FFD447] bg-[#1D1C19] text-[#FFD447]"
                  : "border-[rgba(245,240,230,0.14)] bg-[#0B0B0B] text-[#C9C3B8] hover:border-[#FFD447]/60"
              }`}
            >
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{autoAdvance ? "Pause Auto-Step" : "Auto-Simulate"}</span>
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-8 rounded-2xl border border-[rgba(245,240,230,0.12)] bg-[#0B0B0B] p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(245,240,230,0.1)] pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11px] text-[#FFD447]">
                {activeOrder
                  ? `ACTIVE DEMO ORDER · ${activeOrder.mode.toUpperCase()}`
                  : "PREVIEW SAMPLE · PLACE A DEMO ORDER TO TRACK YOUR OWN"}
              </span>
              <h3 className="mt-1 font-mono text-[20px] font-bold text-[#F5F0E6]">
                {activeOrder ? activeOrder.orderRef : "BT-DEMO-PREVIEW"}
              </h3>
              {activeOrder && (
                <p className="mt-0.5 text-[13px] text-[#A6A6A6]">
                  {activeOrder.customer.fullName} ·{" "}
                  {activeOrder.items.reduce((s, i) => s + i.quantity, 0)} items ·{" "}
                  <span className="font-mono text-[#FFD447]">
                    {formatINR(activeOrder.total)}
                  </span>
                </p>
              )}
            </div>

            {orderHistory.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-[#A6A6A6]">
                  History:
                </span>
                {orderHistory.slice(0, 4).map((ord) => (
                  <button
                    key={ord.orderRef}
                    type="button"
                    onClick={() => selectTrackedOrder(ord.orderRef)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      activeOrder?.orderRef === ord.orderRef
                        ? "border-[#FFD447] bg-[#FFD447] text-[#0B0B0B]"
                        : "border-[rgba(245,240,230,0.14)] bg-[#151515] text-[#C9C3B8]"
                    }`}
                  >
                    {ord.orderRef}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 4-Stage Visual Stepper */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((step, idx) => {
              const Icon = step.icon;
              const isDone = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              return (
                <button
                  key={step.stage}
                  type="button"
                  onClick={() => {
                    if (activeOrder) {
                      advanceOrderStage(activeOrder.orderRef, idx);
                    } else {
                      setPreviewStage(idx);
                    }
                  }}
                  className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                    isCurrent
                      ? "border-[#FFD447] bg-[#1D1C19]"
                      : isDone
                      ? "border-[#4CC38A]/50 bg-[#151515]"
                      : "border-[rgba(245,240,230,0.08)] bg-[#151515]/60 opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#A6A6A6]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        isCurrent
                          ? "bg-[#FFD447] text-[#0B0B0B]"
                          : isDone
                          ? "bg-[#4CC38A]/20 text-[#4CC38A]"
                          : "bg-[#0B0B0B] text-[#A6A6A6]"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="mt-3 text-[16px] font-semibold text-[#F5F0E6]">
                    {step.stage}
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.45] text-[#A6A6A6]">
                    {step.detail}
                  </p>
                  <div className="mt-3 font-mono text-[11px]">
                    {isCurrent ? (
                      <span className="text-[#FFD447]">Current Demo Stage</span>
                    ) : isDone ? (
                      <span className="text-[#4CC38A]">Completed</span>
                    ) : (
                      <span className="text-[#A6A6A6]">Pending</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
