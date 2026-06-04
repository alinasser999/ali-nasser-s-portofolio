"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { EASE, staggerContainer, fadeUp, VIEWPORT } from "@/lib/animations";

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduced = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const [display, setDisplay] = useState(match ? `0${match[2] ?? ""}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2] ?? "";
    if (reduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.7,
      ease: EASE,
      onUpdate: (v) => setDisplay(`${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduced, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{display}</span>;
}

export function StatsGrid() {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="grid grid-cols-2 gap-4 sm:gap-5"
    >
      {profile.stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={fadeUp}
          className="border-glow group relative overflow-hidden rounded-3xl border border-line bg-card/40 p-6 backdrop-blur-sm md:p-8"
        >
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold-radial opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          <span className="block font-display text-4xl font-semibold text-gradient-gold md:text-6xl">
            <CountUp value={stat.value} />
          </span>
          <span className="mt-3 block text-sm leading-snug text-muted">
            {stat.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
