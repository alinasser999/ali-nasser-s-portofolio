"use client";

/* ============================================================
   MobileJourney — Awwwards-grade horizontal milestone story.

   Replaces the long vertical timeline on mobile/tablet with an
   immersive, swipeable journey:
     · native scroll-snap (real momentum + magnetic centre snap)
     · scroll-driven active detection (rAF-throttled, passive)
     · count-up year + staggered content on the active card
     · active card scales / glows; neighbours dim + blur
     · an architecture-style roadmap "spine" that draws forward
     · 01 / 04 progress indicator with an animated fill bar
     · faint blueprint + particle parallax backdrop (depth, no noise)

   Everything animates transforms / opacity only (GPU), and the
   whole thing degrades gracefully under prefers-reduced-motion.
   ============================================================ */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { timeline, type TimelineEntry } from "@/data/timeline";
import { Icon } from "@/components/ui/Icon";
import { CertificateLightbox } from "./CertificateLightbox";
import { EASE } from "@/lib/animations";

const TOTAL = timeline.length;

/* ---- Count-up year, replays each time its card becomes active ---- */
function YearCounter({
  year,
  active,
  reduced,
}: {
  year: string;
  active: boolean;
  reduced: boolean | null;
}) {
  const target = Number(year) || 0;
  const start = target - 6;
  const mv = useMotionValue(reduced ? target : start);
  const text = useTransform(mv, (v) => Math.round(v).toString());

  useEffect(() => {
    if (reduced) {
      mv.set(target);
      return;
    }
    if (active) {
      const controls = animate(mv, target, { duration: 0.9, ease: EASE });
      return () => controls.stop();
    }
    mv.set(start);
  }, [active, reduced, target, start, mv]);

  return <motion.span>{text}</motion.span>;
}

/* ---- Staggered content reveal for the card body ---- */
const bodyContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
};
const bodyItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

function Card({
  item,
  index,
  active,
  reduced,
  setRef,
  onCert,
}: {
  item: TimelineEntry;
  index: number;
  active: boolean;
  reduced: boolean | null;
  setRef: (el: HTMLDivElement | null) => void;
  onCert?: () => void;
}) {
  const idle = reduced
    ? { scale: 1, opacity: 0.9, filter: "blur(0px)" }
    : { scale: 0.93, opacity: 0.48, filter: "blur(2px)" };

  const activeState = reduced
    ? {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        boxShadow: "0 30px 70px -24px rgba(0,0,0,0.22)",
        borderColor: "rgba(0,0,0,0.16)",
      }
    : {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        boxShadow: "0 34px 80px -26px rgba(0,0,0,0.24)",
        borderColor: "rgba(0,0,0,0.16)",
      };

  return (
    <motion.div
      ref={setRef}
      className="snap-center shrink-0 basis-[84vw] py-5 sm:basis-[70vw]"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px -8% 0px -8%" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <motion.article
        className="relative h-full overflow-hidden rounded-[1.75rem] border bg-card p-7"
        style={{ borderColor: "rgba(0,0,0,0.07)", willChange: "transform, opacity, filter" }}
        animate={active ? activeState : { ...idle, boxShadow: "0 18px 50px -32px rgba(0,0,0,0.14)", borderColor: "rgba(0,0,0,0.06)" }}
        transition={{
          scale: { type: "spring", stiffness: 260, damping: 28 },
          opacity: { duration: 0.4, ease: EASE },
          filter: { duration: 0.4, ease: EASE },
          boxShadow: { duration: 0.5, ease: EASE },
          borderColor: { duration: 0.5, ease: EASE },
        }}
      >
        {/* faint card-local blueprint wash */}
        <div aria-hidden className="mj-grid pointer-events-none absolute inset-0 rounded-[1.75rem]" />

        <motion.div
          className="relative"
          variants={bodyContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px -8% 0px -8%" }}
        >
          {/* top row — icon + achievement badge */}
          <motion.div variants={bodyItem} className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[rgba(126,152,184,0.32)] bg-surface text-foreground shadow-glow">
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
            <span className="rounded-full border border-line bg-surface/70 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">
              {item.tag}
            </span>
          </motion.div>

          {/* year — count-up */}
          <motion.div
            variants={bodyItem}
            className="mt-6 font-display text-[3.25rem] font-semibold leading-none text-gradient-gold"
          >
            <YearCounter year={item.year} active={active} reduced={reduced} />
          </motion.div>

          {/* title + org */}
          <motion.h3 variants={bodyItem} className="mt-3 font-display text-2xl font-medium text-foreground">
            {item.title}
          </motion.h3>
          <motion.p variants={bodyItem} className="mt-1 text-sm font-medium text-foreground/70">
            {item.org}
          </motion.p>

          {/* description */}
          <motion.p variants={bodyItem} className="mt-4 text-[0.95rem] leading-relaxed text-muted text-pretty">
            {item.description}
          </motion.p>

          {item.certificate && (
            <motion.button
              type="button"
              variants={bodyItem}
              onClick={onCert}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground/75 transition-colors duration-300 hover:border-foreground/30 hover:text-foreground"
            >
              <Icon name="fileText" className="h-4 w-4" />
              View certificate
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </motion.button>
          )}

          {/* index marker, bottom-right — case-study feel */}
          <motion.span
            variants={bodyItem}
            className="mt-7 block text-right font-display text-xs font-medium tracking-[0.2em] text-muted/50"
          >
            {String(index + 1).padStart(2, "0")} — {String(TOTAL).padStart(2, "0")}
          </motion.span>
        </motion.div>
      </motion.article>
    </motion.div>
  );
}

export function MobileJourney() {
  const reduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [cert, setCert] = useState<string | null>(null);

  // 0..1 scroll progress → spring → roadmap fill + parallax
  const progress = useMotionValue(0);
  const progressSpring = useSpring(progress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const gridX = useTransform(progressSpring, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-7%"]);

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    progress.set(max > 0 ? el.scrollLeft / max : 0);

    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((c, i) => {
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
    measure(); // init
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <div className="relative mt-10 lg:hidden">
      {/* ── ambient parallax backdrop (extremely low opacity) ── */}
      <div aria-hidden className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-warm-radial" />
        <motion.div className="mj-grid absolute -inset-x-12 inset-y-0" style={{ x: gridX }} />
        {!reduced && (
          <>
            <span className="absolute left-[12%] top-[18%] h-1 w-1 rounded-full bg-accent/40 animate-float-slow" />
            <span className="absolute right-[16%] top-[30%] h-1.5 w-1.5 rounded-full bg-accent/30 animate-float" />
            <span className="absolute left-[22%] bottom-[16%] h-1 w-1 rounded-full bg-accent/40 animate-float" />
          </>
        )}
      </div>

      {/* ── roadmap spine + progress indicator ── */}
      <div className="mb-5 px-6">
        <div className="flex items-end justify-between">
          <div className="font-display text-sm font-medium tracking-[0.18em] text-foreground">
            <motion.span
              key={active}
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="inline-block text-gradient-gold"
            >
              {String(active + 1).padStart(2, "0")}
            </motion.span>
            <span className="text-muted/50"> / {String(TOTAL).padStart(2, "0")}</span>
          </div>
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted/70">
            Swipe →
          </span>
        </div>

        {/* architecture roadmap: dashed base + drawing fill + diamond nodes */}
        <div className="relative mt-3 h-4">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 border-t border-dashed border-line" />
          <motion.div
            className="absolute left-0 top-1/2 h-px w-full origin-left -translate-y-1/2 bg-gold-gradient"
            style={{ scaleX: progressSpring }}
          />
          {timeline.map((_, i) => {
            const lit = i <= active;
            return (
              <span
                key={i}
                className="absolute top-1/2"
                style={{ left: `${(i / (TOTAL - 1)) * 100}%`, transform: "translate(-50%, -50%)" }}
              >
                <motion.span
                  className="block rotate-45 rounded-[2px] border"
                  animate={{
                    scale: i === active ? 1.25 : 1,
                    backgroundColor: lit ? "#7E98B8" : "rgba(245,243,238,1)",
                    borderColor: lit ? "#7E98B8" : "rgba(0,0,0,0.18)",
                    boxShadow: i === active ? "0 0 0 4px rgba(126,152,184,0.18)" : "0 0 0 0 rgba(126,152,184,0)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  style={{ width: 9, height: 9 }}
                />
              </span>
            );
          })}
        </div>
      </div>

      {/* ── swipeable card track ── */}
      <div
        ref={scrollRef}
        className="mj-scroll flex snap-x snap-mandatory gap-[4vw] overflow-x-auto scroll-smooth px-[8vw] sm:gap-[3vw]"
      >
        {timeline.map((item, i) => (
          <Card
            key={`${item.year}-${item.title}`}
            item={item}
            index={i}
            active={i === active}
            reduced={reduced}
            setRef={(el) => {
              cardRefs.current[i] = el;
            }}
            onCert={item.certificate ? () => setCert(item.certificate!) : undefined}
          />
        ))}
      </div>

      <CertificateLightbox
        src={cert}
        title={timeline.find((t) => t.certificate === cert)?.chapter}
        onClose={() => setCert(null)}
      />
    </div>
  );
}
