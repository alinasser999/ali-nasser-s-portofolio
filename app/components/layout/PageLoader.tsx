"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/animations";

export function PageLoader() {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const duration = reduced ? 400 : 1200;
    const timer = setTimeout(() => setDone(true), duration);
    return () => {
      clearTimeout(timer);
      html.style.overflow = "";
    };
  }, [reduced]);

  useEffect(() => {
    if (done) {
      document.documentElement.style.overflow = "";
      window.scrollTo(0, 0);
    }
  }, [done]);

  const chars = profile.initials.split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {/* Pure dark background */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "#e9e7e2" }} />

          <div className="relative flex flex-col items-center gap-7">
            <div className="flex items-end">
              {chars.map((c, i) => (
                <span key={`${c}-${i}`} className="overflow-hidden">
                  <motion.span
                    className="block font-display text-7xl font-semibold leading-none text-gradient-gold md:text-8xl"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.55, ease: EASE, delay: 0.08 + i * 0.09 }}
                  >
                    {c}
                  </motion.span>
                </span>
              ))}
            </div>

            <motion.div
              className="h-px w-44 overflow-hidden bg-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
            >
              <motion.div
                className="h-full w-full bg-accent-gradient"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: reduced ? 0.3 : 0.8, ease: EASE, delay: 0.25 }}
              />
            </motion.div>

            <motion.span
              className="eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {profile.name} — Portfolio
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
