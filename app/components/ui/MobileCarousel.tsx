"use client";

/* ============================================================
   MobileCarousel — reusable horizontal swipe carousel for the
   mobile/tablet breakpoint, matching the journey's feel: native
   scroll-snap with momentum, a live "0X / 0N" index, an animated
   progress bar, and a swipe hint. Feed it card nodes as children.
   ============================================================ */

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { EASE } from "@/lib/animations";

export function MobileCarousel({
  children,
  basis = "85vw",
}: {
  children: ReactNode;
  /** flex-basis of each card (CSS length, e.g. "85vw") */
  basis?: string;
}) {
  const reduced = useReducedMotion();
  const items = Children.toArray(children);
  const total = items.length;
  const pad = String(total).padStart(2, "0");

  const scrollRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const progress = useMotionValue(0);
  const fill = useSpring(progress, { stiffness: 120, damping: 30, mass: 0.3 });

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    progress.set(max > 0 ? el.scrollLeft / max : 0);

    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    let best = 0;
    let bestDist = Infinity;
    cellRefs.current.forEach((c, i) => {
      if (!c) return;
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive((prev) => (prev === best ? prev : best));
  }, [progress]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        measure();
        ticking = false;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <div className="mt-8 lg:hidden">
      {/* index + swipe hint + progress */}
      <div className="container-wide">
        <div className="flex items-end justify-between">
          <div className="font-display text-sm font-medium tracking-[0.18em]">
            <motion.span
              key={active}
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="inline-block text-gradient-gold"
            >
              {String(active + 1).padStart(2, "0")}
            </motion.span>
            <span className="text-muted/50"> / {pad}</span>
          </div>
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted/70">
            Swipe →
          </span>
        </div>
        <div className="mt-3 h-px w-full overflow-hidden bg-line">
          <motion.div
            className="h-full w-full origin-left bg-gold-gradient"
            style={{ scaleX: fill }}
          />
        </div>
      </div>

      {/* swipeable track */}
      <div
        ref={scrollRef}
        className="mj-scroll mt-6 flex snap-x snap-mandatory gap-[5vw] overflow-x-auto scroll-smooth px-[7.5vw] sm:gap-[3vw]"
      >
        {items.map((child, i) => (
          <motion.div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="flex snap-center shrink-0 pb-2"
            style={{ flexBasis: basis }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px -5%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="w-full">{child}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
