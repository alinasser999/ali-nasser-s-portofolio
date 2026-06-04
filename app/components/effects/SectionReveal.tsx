"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Wraps a section with a full-viewport curtain that retracts upward as the
 * section approaches the fold — a quick page-turn wipe. The positive bottom
 * margin fires the trigger ~12% before the section reaches the viewport, so
 * the wipe is finishing right as the content arrives instead of after it.
 */
export function SectionReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px 12% 0px",
  });

  return (
    <div ref={ref} className="relative overflow-hidden">
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-30"
        style={{ background: "#e9e7e2" }}
        initial={{ y: "0%" }}
        animate={isInView ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}
