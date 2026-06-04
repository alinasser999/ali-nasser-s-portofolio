"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/animations";

const charVariants = {
  hidden: { y: 28, opacity: 0, filter: "blur(8px)" },
  visible: (delay: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

export function HeroHeadline() {
  const reduced = useReducedMotion();
  const base = reduced ? 0.2 : 2.2;
  const lines = profile.hero.headline;

  return (
    <h1 className="font-editorial text-hero-editorial font-extrabold uppercase leading-[0.9] tracking-tight">
      {lines.map((line, li) => (
        <span key={line} className="block whitespace-nowrap pb-[0.04em]">
          {Array.from(line).map((ch, ci) => {
            const delay = base + li * 0.1 + ci * 0.04;
            return (
              <motion.span
                key={`${ch}-${ci}`}
                custom={delay}
                variants={charVariants}
                initial="hidden"
                animate="visible"
                whileHover={
                  !reduced
                    ? {
                        y: -12,
                        transition: {
                          type: "spring",
                          stiffness: 620,
                          damping: 17,
                          mass: 0.4,
                        },
                      }
                    : undefined
                }
                className="inline-block cursor-default select-none text-foreground"
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
