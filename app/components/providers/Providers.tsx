"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";

/**
 * Global client providers.
 * - MotionConfig reducedMotion="user" → Framer Motion honours the OS
 *   "reduce motion" setting automatically across every component.
 * - SmoothScroll → Lenis-powered inertia scrolling.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
