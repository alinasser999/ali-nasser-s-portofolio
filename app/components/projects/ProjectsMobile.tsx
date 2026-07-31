"use client";

/* ============================================================
   ProjectsMobile — horizontal swipe carousel (mobile/tablet),
   mirroring the journey's mobile feel: native scroll-snap with
   momentum, a live "0X / 0N" index, an animated progress bar, and
   a swipe hint. Each card opens the shared case-study modal.
   ============================================================ */

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { type Project } from "@/data/projects";
import { ProjectDiagram } from "./ProjectDiagram";
import { Icon } from "@/components/ui/Icon";
import { EASE } from "@/lib/animations";

export function ProjectsMobile({ onOpen, projects = [] }: { onOpen: (p: Project) => void; projects: Project[] }) {
  const TOTAL = projects.length;
  const PAD = String(TOTAL).padStart(2, "0");
  const reduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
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
            <span className="text-muted/50"> / {PAD}</span>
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
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="snap-center shrink-0 basis-[85vw] pb-2 sm:basis-[66vw]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px -5%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <button
              onClick={() => onOpen(p)}
              aria-label={`View ${p.title} case study`}
              className="group block w-full cursor-pointer text-left"
            >
              {/* diagram or image cover */}
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] border border-line shadow-glow">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ProjectDiagram project={p} />
                )}
                <span className="absolute left-5 top-4 font-display text-xs tracking-widest text-muted/70">
                  {p.index} / {PAD}
                </span>
              </div>

              {/* meta */}
              <div className="mt-5 px-1">
                <div className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                  <span className="text-accent">{p.category}</span>
                  <span className="h-1 w-1 rounded-full bg-muted/40" />
                  <span>{p.year}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
                  {p.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">
                  {p.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-black/[0.03] px-3 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  View case study
                  <Icon name="arrowUpRight" className="h-4 w-4 text-accent" />
                </span>
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
