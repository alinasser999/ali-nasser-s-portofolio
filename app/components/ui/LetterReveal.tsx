"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface LetterRevealProps {
  text: string;
  className?: string;
  /** delay before the first letter (seconds) */
  delay?: number;
  /** per-letter stagger (seconds) */
  stagger?: number;
  once?: boolean;
}

/**
 * Letter-by-letter "write-on" reveal — each character rises into place behind
 * an overflow mask, staggered globally so the line writes itself out one letter
 * at a time. Words are kept intact (inline-block, nowrap) so they still wrap at
 * word boundaries instead of breaking mid-word. Accessible via aria-label;
 * collapses to a simple fade under prefers-reduced-motion.
 */
export function LetterReveal({
  text,
  className,
  delay = 0,
  stagger = 0.028,
  once = true,
}: LetterRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const char: Variants = reduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { y: "115%" },
        visible: { y: "0%", transition: { duration: 0.5, ease: EASE } },
      };

  return (
    <motion.span
      aria-label={text}
      className={cn("block", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -6% 0px" }}
    >
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, ci) => (
              <span
                key={ci}
                className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
              >
                <motion.span variants={char} className="inline-block">
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
