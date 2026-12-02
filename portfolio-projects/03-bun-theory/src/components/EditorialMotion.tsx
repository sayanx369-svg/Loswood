"use client";

import React from "react";
import { motion } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 14,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitHeadlineProps {
  lines: readonly string[];
  className?: string;
  accentLineIndex?: number;
}

/**
 * React Bits-inspired masked line reveal: each headline line rises cleanly
 * from an overflow-hidden mask with unified editorial easing.
 */
export function SplitHeadline({
  lines,
  className = "",
  accentLineIndex,
}: SplitHeadlineProps) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.08 + idx * 0.11,
              ease: EDITORIAL_EASE,
            }}
            className={`block ${
              accentLineIndex === idx ? "text-[#FFD447]" : "text-[#F5F0E6]"
            }`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
