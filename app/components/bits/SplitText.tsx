"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
}

/**
 * Spring-physics word reveal — each word springs in with blur + slide.
 * Renders as inline words (not a flex row) so it inherits the parent's
 * `text-align`: centered headings center, left headings stay left.
 */
export function SplitText({
  text,
  className = "",
  stagger = 0.055,
  delay = 0,
  once = true,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const word: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.35 } },
      }
    : {
        hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: "0em",
          filter: "blur(0px)",
          transition: {
            type: "spring" as const,
            stiffness: 280,
            damping: 26,
            mass: 0.65,
          },
        },
      };

  return (
    <motion.span
      aria-label={text}
      className={cn("inline", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -6% 0px" }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span variants={word} aria-hidden className="inline-block">
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
