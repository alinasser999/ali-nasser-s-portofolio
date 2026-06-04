"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/animations";

const METRICS = profile.hero.metrics;

function parseValue(value: string): { num: number | null; suffix: string } {
  const m = /^(\d+)(.*)$/.exec(value);
  return m ? { num: Number(m[1]), suffix: m[2] } : { num: null, suffix: "" };
}

function CountUpValue({
  num,
  suffix,
  delay,
}: {
  num: number;
  suffix: string;
  delay: number;
}) {
  const reduced = useReducedMotion();
  const count = useMotionValue(reduced ? num : 0);
  const text = useTransform(count, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (reduced) return;
    const controls = animate(count, num, { duration: 1.1, delay, ease: EASE });
    return controls.stop;
  }, [count, num, delay, reduced]);

  return <motion.span>{text}</motion.span>;
}

export function HeroMetrics({ delay = 0 }: { delay?: number }) {
  const reduced = useReducedMotion();

  const topTwo = METRICS.slice(0, 2);
  const fullStack = METRICS[2];
  const { num: fsNum, suffix: fsSuffix } = parseValue(fullStack.value);

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {/* Top two cards — equal width */}
      {topTwo.map((metric, idx) => {
        const { num, suffix } = parseValue(metric.value);
        const cardDelay = delay + idx * 0.15;
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: cardDelay }}
            whileHover={reduced ? undefined : { y: -3 }}
            className="glass group cursor-default rounded-2xl px-3 py-3 transition-shadow duration-300 hover:shadow-glow sm:px-4 sm:py-4"
          >
            <div className="font-display text-lg font-semibold leading-none tracking-tight text-foreground sm:text-2xl">
              {num !== null ? (
                <CountUpValue num={num} suffix={suffix} delay={cardDelay + 0.1} />
              ) : (
                metric.value
              )}
            </div>
            <div className="mt-1 text-[0.6rem] font-medium uppercase leading-tight tracking-[0.12em] text-muted sm:text-[0.66rem]">
              {metric.label}
            </div>
          </motion.div>
        );
      })}

      {/* Full-Stack System Builder — dominant, full-width */}
      <motion.div
        key={fullStack.label}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: delay + 0.3 }}
        whileHover={reduced ? undefined : { y: -3 }}
        className="group col-span-2 cursor-default rounded-2xl px-4 py-3 transition-shadow duration-300 sm:px-5 sm:py-4"
        style={{
          background: "linear-gradient(135deg, rgba(126,152,184,0.07) 0%, rgba(245,243,238,0.92) 60%)",
          backdropFilter: "blur(18px) saturate(120%)",
          WebkitBackdropFilter: "blur(18px) saturate(120%)",
          border: "1px solid rgba(126,152,184,0.22)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.80), 0 8px 32px -20px rgba(126,152,184,0.18)",
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-semibold leading-none tracking-tight text-foreground sm:text-2xl">
              {fsNum !== null ? (
                <CountUpValue num={fsNum} suffix={fsSuffix} delay={delay + 0.4} />
              ) : (
                fullStack.value
              )}
            </div>
            <div className="mt-1 text-[0.6rem] font-medium uppercase leading-tight tracking-[0.12em] text-muted sm:text-[0.66rem]">
              {fullStack.label}
            </div>
          </div>

          {/* Accent icon — layers stack */}
          <div className="flex-none opacity-60 group-hover:opacity-90 transition-opacity duration-300" style={{ color: "#7E98B8" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <path d="M8 21h8M12 17v4"/>
              <path d="M6 8h.01M10 8h4"/>
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
