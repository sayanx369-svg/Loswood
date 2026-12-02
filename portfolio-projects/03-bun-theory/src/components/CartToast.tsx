"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

export function CartToast() {
  const { toastMessage, dismissToast, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-xl border border-[rgba(255,212,71,0.4)] bg-[#151515] px-4 py-3 shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4CC38A]" strokeWidth={2} />
          <span className="text-[13px] font-medium text-[#F5F0E6]">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-md bg-[#FFD447] px-2.5 py-1 text-[12px] font-semibold text-[#0B0B0B] hover:bg-[#FFE070]"
          >
            <ShoppingBag className="h-3 w-3" strokeWidth={2} />
            <span>View Cart</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
