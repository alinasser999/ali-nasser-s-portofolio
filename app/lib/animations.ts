import type { Variants } from "framer-motion";

/** Signature easing — ease-out entrance: quick start, soft settle. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/**
 * Shared viewport config for scroll reveals. A small negative bottom margin
 * fires the reveal just as the element nears the fold, so content enters early
 * instead of waiting until it is well inside the viewport.
 */
export const VIEWPORT = { once: true, margin: "0px 0px -4% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(14px)", y: 18 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

/** Staggered container. Children should use `fadeUp`/`scaleIn` etc. */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0.03
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Per-character / per-word reveal. Use with `custom={index}`. */
export const charReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.55, ease: EASE, delay: 0.03 * i },
  }),
};
