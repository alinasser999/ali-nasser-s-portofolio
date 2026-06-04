"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { EASE } from "@/lib/animations";

/**
 * Hero right-side visual — the portrait as the centre of the universe.
 *
 * Layers (back → front):
 *  1. Ambient halo glow (animated, parallax-shifted)
 *  2. Outer orbital ring (slow CW, with orbiting nodes)
 *  3. Inner dashed ring (slow CCW)
 *  4. Portrait (next/image, cinematic overlay)
 *  5. Floating context chips (depth parallax)
 */
export function HeroVisual() {
  const reduced = useReducedMotion();

  /* ── Mouse parallax ── */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX  = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]),  { stiffness: 80, damping: 18 });
  const rotY  = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]),  { stiffness: 80, damping: 18 });
  const haloX = useTransform(mx, [-0.5, 0.5], ["-6%", "6%"]);
  const haloY = useTransform(my, [-0.5, 0.5], ["-6%", "6%"]);

  /* chip parallax — hoisted so hooks order is stable */
  const chip1X = useTransform(mx, [-0.5, 0.5], ["-8px",  "8px"]);
  const chip1Y = useTransform(my, [-0.5, 0.5], ["-6px",  "6px"]);
  const chip2X = useTransform(mx, [-0.5, 0.5], ["6px",  "-6px"]);
  const chip2Y = useTransform(my, [-0.5, 0.5], ["4px",  "-4px"]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      className="perspective relative mx-auto w-full max-w-[32rem]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE, delay: reduced ? 0.3 : 2.1 }}
    >
      {/* ── Ambient cosmic halo ── */}
      <motion.div
        aria-hidden
        style={{ x: haloX, y: haloY }}
        className="pointer-events-none absolute -inset-[18%] rounded-full"
      >
        <div
          className="absolute inset-0 rounded-full animate-halo-pulse"
          style={{
            background:
              "radial-gradient(circle at 48% 52%, rgba(30,42,96,0.55) 0%, rgba(196,149,106,0.18) 35%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* ── Outer orbital ring + nodes ── */}
      <div aria-hidden className="pointer-events-none absolute -inset-[12%]">
        {/* ring */}
        <div className="absolute inset-0 rounded-full border border-silver/10 animate-orbit-cw" />
        {/* CW node */}
        <div className="absolute inset-0 rounded-full animate-orbit-cw">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver/60 shadow-[0_0_8px_3px_rgba(157,160,184,0.5)]" />
        </div>
        {/* CCW node */}
        <div className="absolute inset-0 rounded-full animate-orbit-ccw" style={{ animationDuration: "44s" }}>
          <span className="absolute right-[8%] bottom-[12%] h-1.5 w-1.5 rounded-full bg-warm/50 shadow-[0_0_6px_2px_rgba(196,149,106,0.4)]" />
        </div>
      </div>

      {/* ── Inner dashed orbital ring ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[4%] rounded-full border border-dashed border-warm/10 animate-orbit-ccw"
      />

      {/* ── Portrait card ── */}
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        className="portrait-frame relative overflow-hidden rounded-[2rem] shadow-portrait"
      >
        <Image
          src="/portrait.png"
          alt="Ali Nasser — AI Engineer, Software Developer, Cloud Enthusiast"
          width={640}
          height={800}
          priority
          quality={95}
          className="aspect-[4/5] w-full object-cover object-top"
        />

        {/* Cinematic colour-grade: cool cosmic top + warm preservation + dark edge vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              "linear-gradient(to bottom, rgba(7,7,15,0.45) 0%, transparent 25%, transparent 65%, rgba(7,7,15,0.92) 100%)",
              "linear-gradient(to right, rgba(7,7,15,0.28) 0%, transparent 25%, transparent 75%, rgba(7,7,15,0.22) 100%)",
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(30,42,96,0.32), transparent 60%)",
            ].join(", "),
          }}
        />

        {/* Status badge */}
        <div className="absolute bottom-5 left-5 z-10">
          <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-warm animate-pulse-glow" />
            Available for opportunities
          </div>
        </div>
      </motion.div>

      {/* ── Floating chip 1 — top-right ── */}
      <motion.div
        style={{ x: chip1X, y: chip1Y }}
        className="absolute -right-6 top-[18%] z-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass rounded-2xl px-4 py-3 text-xs font-medium text-foreground">
          <span className="block text-muted">Focus</span>
          <span className="font-display text-sm font-semibold text-gradient-gold">
            AI · Cloud
          </span>
        </div>
      </motion.div>

      {/* ── Floating chip 2 — bottom-left ── */}
      <motion.div
        style={{ x: chip2X, y: chip2Y }}
        className="absolute -left-6 bottom-[22%] z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <div className="glass rounded-2xl px-4 py-3 text-xs font-medium text-foreground">
          <span className="block text-muted">Location</span>
          <span className="font-display text-sm font-semibold text-silver-soft">
            Cairo, Egypt
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
