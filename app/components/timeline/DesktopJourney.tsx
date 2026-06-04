"use client";

/* ============================================================
   DesktopJourney — a scroll-scrubbed story of transformation.

   This is NOT a timeline. The section pins to the viewport and,
   as you scroll, a living blueprint route draws itself across the
   stage, a glowing pulse travels its leading edge, milestones
   ignite one by one, and a giant editorial year crossfades behind
   everything. The active milestone becomes the hero (expanded
   chapter card, staggered reveal); the rest recede into context.
   It closes on "Horizon" with the whole route illuminated.

   Depth stack (back → front):
     1 blueprint grid      2 giant year      3 journey route
     4 milestone nodes     5 hero card       6 ambient glow

   Continuous motion (route draw, pulse, parallax, giant-year drift)
   rides motion values — zero React re-renders. Only the active
   chapter index is state, and it changes at most 7 times.
   Falls back to a calm static layout under prefers-reduced-motion.
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { timeline } from "@/data/timeline";
import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/bits/SplitText";
import { useLenis } from "@/components/providers/SmoothScroll";
import { CertificateLightbox } from "./CertificateLightbox";
import { EASE } from "@/lib/animations";

const CERT_BTN =
  "group/cert inline-flex items-center gap-2 rounded-full border border-line bg-card/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:text-foreground";

const N = timeline.length;
const VB = { w: 1200, h: 440 };

/* Hand-tuned anchor points — a route that rises left→right
   (student on the ground → engineer at the horizon). */
const ANCHORS: { x: number; y: number }[] = [
  { x: 80, y: 330 },
  { x: 255, y: 250 },
  { x: 430, y: 305 },
  { x: 605, y: 205 },
  { x: 775, y: 255 },
  { x: 950, y: 160 },
  { x: 1120, y: 95 },
];

/* If the data length ever drifts from the anchor count, distribute evenly. */
const POINTS =
  ANCHORS.length === N
    ? ANCHORS
    : Array.from({ length: N }, (_, i) => ({
        x: 80 + (1040 * i) / Math.max(1, N - 1),
        y: 300 - (205 * i) / Math.max(1, N - 1) + (i % 2 ? -34 : 0),
      }));

/* Catmull-Rom → cubic bezier: a smooth curve through every anchor. */
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}
const ROUTE_D = smoothPath(POINTS);

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

/* ---- Hero chapter card — staggered cinematic reveal ---- */
const cardContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const cardLine = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.3, ease: EASE } },
};

export function DesktopJourney() {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [cert, setCert] = useState<string | null>(null);
  const certOpenRef = useRef(false);

  const openCert = (src: string) => {
    setCert(src);
    certOpenRef.current = true;
  };
  const closeCert = () => {
    setCert(null);
    certOpenRef.current = false;
  };

  // Jump straight to a chapter (clicking a node on the route).
  const goToChapter = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const scrub = section.offsetHeight - window.innerHeight;
    if (scrub <= 0) return;
    const clamped = Math.max(0, Math.min(N - 1, i));
    const to = absTop + (clamped / (N - 1)) * scrub;
    if (lenis) lenis.scrollTo(to, { duration: 0.9, lock: true });
    else window.scrollTo({ top: to, behavior: "smooth" });
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth, springy draw progress — drives the route + pulse.
  // Snappier + lighter than before so the route keeps pace with faster scrolling.
  const draw = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.22 });
  const pulseOffset = useTransform(draw, (v) => Math.max(0, Math.min(0.94, v - 0.06)));

  // Parallax layers (subtle, different speeds = depth).
  const yearY = useTransform(scrollYProgress, [0, 1], ["32px", "-32px"]);
  const gridX = useTransform(scrollYProgress, [0, 1], ["0px", "-34px"]);
  const stageY = useTransform(scrollYProgress, [0, 1], ["14px", "-14px"]);

  // Active chapter from scroll — aligned to the route's node fractions.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.max(0, Math.min(N - 1, Math.round(v * (N - 1))));
    setActive((prev) => (prev === i ? prev : i));
  });

  // ── Gentle chapter magnetism (no scroll hijack) ──
  // The user scrolls completely freely — fast, slow, or straight past the
  // section. We never preventDefault. Only when they come to *rest* inside the
  // pinned range do we ease to the nearest chapter, so the journey settles on a
  // moment instead of between two. Resting outside the section leaves them be.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    let idle: number | undefined;
    let snapping = false;

    const settle = () => {
      if (snapping || certOpenRef.current) return;
      const rect = section.getBoundingClientRect();
      const scrub = section.offsetHeight - window.innerHeight;
      if (scrub <= 0) return;
      const pinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      if (!pinned) return;

      const top = rect.top + window.scrollY;
      const progress = (window.scrollY - top) / scrub;
      const i = Math.max(0, Math.min(N - 1, Math.round(progress * (N - 1))));
      const targetProgress = i / (N - 1);
      if (Math.abs(progress - targetProgress) < 0.012) return; // already settled

      const to = top + targetProgress * scrub;
      snapping = true;
      const done = () => {
        snapping = false;
      };
      if (lenis) {
        lenis.scrollTo(to, {
          duration: 0.5,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          onComplete: done,
        });
      } else {
        window.scrollTo({ top: to, behavior: "smooth" });
      }
      window.setTimeout(done, 700);
    };

    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 160);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
  }, [lenis, reduced]);

  const current = timeline[active];
  const isFinal = active === N - 1;

  // Giant editorial backdrop token — year for the documented path, concept
  // words for the climax (so it never freezes on a repeated "2026").
  const giant = current.glyph ?? current.year;
  // Size by character count so 4-char years and short words both read huge.
  const giantVw = Math.round((30 * 4) / Math.max(4, giant.length));
  const giantSize = `clamp(8rem, ${giantVw}vw, 30rem)`;

  /* ---------- Reduced-motion / no-pin fallback ---------- */
  if (reduced) {
    return (
      <section className="relative hidden py-20 lg:block">
        <div className="container-wide">
          <Heading />
          <div className="mt-12 grid grid-cols-2 gap-5 xl:grid-cols-3">
            {timeline.map((item, i) => (
              <article
                key={`${item.year}-${item.title}`}
                className="rounded-[1.5rem] border border-line bg-card p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[rgba(126,152,184,0.32)] bg-surface">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-semibold text-gradient-gold">
                    {item.year}
                  </span>
                </div>
                <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted/70">
                  {String(i + 1).padStart(2, "0")} · {item.phase}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{item.chapter ?? item.title}</h3>
                <p className="text-sm font-medium text-foreground/70">{item.title} — {item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                {item.certificate && (
                  <button type="button" onClick={() => openCert(item.certificate!)} className={`${CERT_BTN} mt-5`}>
                    <Icon name="fileText" className="h-4 w-4" />
                    View certificate
                    <Icon name="arrowUpRight" className="h-4 w-4" />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
        <CertificateLightbox src={cert} title={timeline.find((t) => t.certificate === cert)?.chapter} onClose={closeCert} />
      </section>
    );
  }

  /* ---------- Full cinematic pinned journey ---------- */
  return (
    <section
      ref={sectionRef}
      className="relative hidden h-[340vh] lg:block"
      data-final={isFinal ? "true" : undefined}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* Layer 1 — blueprint grid (parallax) */}
        <motion.div
          aria-hidden
          className="dj-grid pointer-events-none absolute -inset-x-16 inset-y-0"
          style={{ x: gridX }}
        />
        {/* atmosphere — soft radials */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 bg-warm-radial" />
          <div className="absolute right-[8%] top-[14%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(126,152,184,0.10),transparent_70%)] blur-2xl" />
        </div>

        {/* Layer 2 — GIANT editorial backdrop (year → concept) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ y: yearY }}
        >
          <AnimatePresence>
            <motion.span
              key={giant}
              initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              animate={{ opacity: 0.06, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-display font-semibold leading-none tracking-tightest text-foreground"
              style={{ fontSize: giantSize }}
            >
              {giant}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Header */}
        <div className="container-wide relative z-10 shrink-0 pt-[clamp(1rem,4vh,2.5rem)]">
          <Heading />
        </div>

        {/* Layers 3 + 4 — route stage with milestone nodes */}
        <motion.div
          className="relative z-10 flex flex-1 items-center justify-center px-6"
          style={{ y: stageY }}
        >
          {/* Sized by HEIGHT so the box aspect always equals the viewBox —
             keeps the % node positions glued to the SVG route. */}
          <div
            className="relative mx-auto max-w-full"
            style={{ height: "clamp(260px, 42vh, 400px)", aspectRatio: `${VB.w} / ${VB.h}` }}
          >
            <svg
              viewBox={`0 0 ${VB.w} ${VB.h}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="dj-stroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7E98B8" />
                  <stop offset="55%" stopColor="#3a3a3a" />
                  <stop offset="100%" stopColor="#1A1A1A" />
                </linearGradient>
              </defs>

              {/* ghost of the full planned route */}
              <path d={ROUTE_D} className={`dj-route-ghost${hovered !== null || isFinal ? " is-hot" : ""}`} />

              {/* the route drawing itself */}
              <motion.path d={ROUTE_D} className="dj-route-draw" style={{ pathLength: draw }} />

              {/* traveling pulse at the leading edge */}
              <motion.path
                d={ROUTE_D}
                className="dj-route-pulse"
                style={{ pathLength: 0.06, pathOffset: pulseOffset }}
              />
            </svg>

            {/* milestone nodes (HTML overlay — crisp text + icons) */}
            {timeline.map((item, i) => {
              const p = POINTS[i];
              const state = i === active ? "active" : i < active ? "passed" : "future";
              const isHover = hovered === i;
              const lit = state !== "future" || isFinal;
              return (
                <button
                  type="button"
                  key={`${item.year}-${item.title}`}
                  className="absolute cursor-pointer appearance-none border-0 bg-transparent p-0"
                  style={{ left: pct(p.x, VB.w), top: pct(p.y, VB.h), transform: "translate(-50%, -50%)" }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  onClick={() => goToChapter(i)}
                  aria-label={`Go to ${item.chapter ?? item.title} (${item.year})`}
                  aria-current={state === "active" ? "true" : undefined}
                >
                  {/* active / hover halo */}
                  <motion.span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    animate={{
                      width: state === "active" || isHover ? 96 : 0,
                      height: state === "active" || isHover ? 96 : 0,
                      opacity: state === "active" || isHover ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 26 }}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(126,152,184,0.28), transparent 70%)",
                    }}
                  />

                  <motion.span
                    className="grid place-items-center rounded-full border bg-surface text-foreground"
                    animate={{
                      scale: state === "active" ? 1.18 : isHover ? 1.1 : state === "passed" ? 1 : 0.82,
                      opacity: lit ? 1 : 0.42,
                      borderColor: lit ? "rgba(126,152,184,0.7)" : "rgba(0,0,0,0.14)",
                      boxShadow:
                        state === "active"
                          ? "0 0 0 5px rgba(126,152,184,0.16), 0 18px 36px -16px rgba(0,0,0,0.3)"
                          : "0 10px 24px -16px rgba(0,0,0,0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{ width: 52, height: 52 }}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </motion.span>

                  {/* always-on year tag */}
                  <motion.span
                    className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap font-display text-xs font-semibold tracking-[0.14em]"
                    animate={{ opacity: lit ? 0.9 : 0.4, color: lit ? "#1A1A1A" : "#8A8780" }}
                  >
                    {item.year}
                  </motion.span>

                  {/* hover/active chapter chip */}
                  <AnimatePresence>
                    {(isHover || state === "active") && (
                      <motion.span
                        initial={{ opacity: 0, y: 6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="net-pill absolute bottom-full left-1/2 mb-3 -translate-x-1/2"
                        data-hot="true"
                      >
                        <span className="net-pill-dot" />
                        {item.chapter ?? item.title}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Layer 5 — hero chapter card */}
        <div className="container-wide relative z-10 shrink-0 pb-[clamp(1.5rem,5vh,3.5rem)]">
          <div className="relative mx-auto min-h-[260px] max-w-3xl">
            <AnimatePresence>
              <motion.div
                key={active}
                variants={cardContainer}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute inset-x-0 top-0 text-center"
              >
                <motion.p
                  variants={cardLine}
                  className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-muted/70"
                >
                  {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} · {current.phase}
                </motion.p>
                <motion.h3
                  variants={cardLine}
                  className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tightest text-foreground xl:text-5xl"
                >
                  <span className="text-gradient-gold">{current.chapter ?? current.title}</span>
                </motion.h3>
                <motion.p variants={cardLine} className="mt-3 text-sm font-medium text-foreground/70">
                  {current.title} · {current.org}
                </motion.p>
                <motion.p
                  variants={cardLine}
                  className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted text-pretty"
                >
                  {current.description}
                </motion.p>
                {current.certificate && (
                  <motion.div variants={cardLine} className="mt-6">
                    <button
                      type="button"
                      onClick={() => openCert(current.certificate!)}
                      className={CERT_BTN}
                    >
                      <Icon name="fileText" className="h-4 w-4" />
                      View certificate
                      <Icon name="arrowUpRight" className="h-4 w-4 transition-transform duration-300 group-hover/cert:translate-x-0.5 group-hover/cert:-translate-y-0.5" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* discoverability cue — fades once the journey starts moving */}
          <AnimatePresence>
            {active === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-6 flex items-center justify-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.24em] text-muted/70"
              >
                Scroll to travel · tap a node to jump
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Icon name="arrowDown" className="h-3.5 w-3.5" />
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* progress bar */}
          <div className="mx-auto mt-5 h-px w-full max-w-3xl overflow-hidden bg-line">
            <motion.div className="h-full w-full origin-left bg-gold-gradient" style={{ scaleX: draw }} />
          </div>
        </div>
      </div>

      <CertificateLightbox src={cert} title={current.certificate === cert ? current.chapter : undefined} onClose={closeCert} />
    </section>
  );
}

function Heading() {
  return (
    <div className="text-center">
      <span className="eyebrow justify-center">
        <span className="h-px w-8 bg-current opacity-40" />
        03 — Journey
      </span>
      <h2 className="mt-4 font-display text-display font-semibold leading-[0.98] tracking-tightest">
        <SplitText text="Education & Growth" />
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
        Not a list of credentials — a route. Scroll to travel it: from first principles to
        cloud architecture, one chapter at a time.
      </p>
    </div>
  );
}
