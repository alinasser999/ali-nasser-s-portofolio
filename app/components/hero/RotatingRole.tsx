"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/animations";

const ROLES = profile.hero.rotatingRoles;
const INTERVAL = 3500;

/**
 * Premium rotating identity. Cycles the role list every 3.5s with a
 * spring blur+slide+fade swap (no typing). Fixed-height stage so the swap
 * never shifts surrounding layout. Reduced motion → quiet crossfade.
 */
export function RotatingRole() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % ROLES.length), INTERVAL);
    return () => clearInterval(id);
  }, []);

  const variants = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
        exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
      }
    : {
        initial: { opacity: 0, y: 14, filter: "blur(8px)" },
        animate: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          // Spring the slide (premium feel); tween the blur/opacity so the
          // spring can't overshoot into invalid negative-blur keyframes.
          transition: {
            y: { type: "spring", stiffness: 320, damping: 26, mass: 0.7 },
            opacity: { duration: 0.45, ease: EASE },
            filter: { duration: 0.45, ease: EASE },
          },
        },
        exit: {
          opacity: 0,
          y: -14,
          filter: "blur(8px)",
          transition: { duration: 0.32, ease: EASE },
        },
      };

  return (
    <div className="flex items-center gap-3">
      {/* leading rule — anchors the line, never animates */}
      <span aria-hidden className="h-px w-8 flex-none bg-foreground/25" />

      {/* fixed-height stage so the swap never reflows the column */}
      <span className="relative block h-[1.6em] flex-1 overflow-hidden" aria-hidden>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ROLES[i]}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 flex items-center whitespace-nowrap font-display text-lg font-semibold tracking-tight text-foreground md:text-xl"
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </span>

      {/* static, screen-reader-friendly list (the visual is aria-hidden) */}
      <span className="sr-only">Roles: {ROLES.join(", ")}</span>
    </div>
  );
}
