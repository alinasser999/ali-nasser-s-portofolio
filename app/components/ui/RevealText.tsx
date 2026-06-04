"use client";

import { Fragment } from "react";
import { motion, type Variants } from "framer-motion";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

const MOTION_TAG = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

interface RevealTextProps {
  text: string;
  as?: Tag;
  className?: string;
  /** split into characters for a tighter, more dramatic reveal */
  splitBy?: "word" | "char";
  delay?: number;
  once?: boolean;
}

/**
 * Masked, staggered text reveal — each word/char rises into place behind an
 * overflow mask. Accessible: the full string is exposed via aria-label.
 */
export function RevealText({
  text,
  as = "span",
  className,
  splitBy = "word",
  delay = 0,
  once = true,
}: RevealTextProps) {
  const Wrapper = MOTION_TAG[as];
  const units = splitBy === "char" ? Array.from(text) : text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: splitBy === "char" ? 0.016 : 0.038,
        delayChildren: delay,
      },
    },
  };

  const child: Variants = {
    hidden: { y: "115%" },
    visible: { y: "0%", transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <Wrapper
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -4% 0px" }}
      className={cn(className)}
      aria-label={text}
    >
      {units.map((unit, i) => {
        // A char-mode space collapses inside an inline-block, so use NBSP.
        const display = unit === " " ? " " : unit;
        const isLastWord = splitBy === "word" && i < units.length - 1;
        return (
          <Fragment key={`${unit}-${i}`}>
            <span
              aria-hidden
              className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
            >
              <motion.span variants={child} className="inline-block">
                {display}
              </motion.span>
            </span>
            {isLastWord ? " " : null}
          </Fragment>
        );
      })}
    </Wrapper>
  );
}
