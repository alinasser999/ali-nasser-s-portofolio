"use client";

import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { HeroHeadline } from "./HeroHeadline";
import { RotatingRole } from "./RotatingRole";
import { HeroMetrics } from "./HeroMetrics";
import { NetworkCanvas, NetworkFront, NetworkNodes, type NodeId } from "./ExpertiseNetwork";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Icon } from "@/components/ui/Icon";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { EASE } from "@/lib/animations";

const PORTRAIT_SPRING = { stiffness: 55, damping: 16, mass: 0.8 };

export function Hero() {
  const reduced = useReducedMotion();
  const scrollTo = useScrollTo();
  const base = reduced ? 0.2 : 1.2;
  const sectionRef = useRef<HTMLElement>(null);
  // Freeze the hero's decorative CSS animations once it's scrolled out of view.
  const inView = useInView(sectionRef, { margin: "0px 0px -5% 0px" });
  const portraitRef = useRef<HTMLDivElement>(null);
  const [systemActive, setSystemActive] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);

  // ── Mouse spotlight (desktop) ──
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotlightBg = useMotionTemplate`radial-gradient(550px circle at ${spotX}% ${spotY}%, rgba(0,0,0,0.05), transparent 62%)`;

  // ── Portrait 3D tilt (max ±4°) ──
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [4, -4]), PORTRAIT_SPRING);
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-4, 4]), PORTRAIT_SPRING);

  // ── Network parallax (subtle ≤8px depth shift on mouse move) ──
  const netX = useSpring(useTransform(tiltX, [-0.5, 0.5], [7, -7]), { stiffness: 50, damping: 18 });
  const netY = useSpring(useTransform(tiltY, [-0.5, 0.5], [7, -7]), { stiffness: 50, damping: 18 });
  // Front wires sit closer to the camera → larger parallax for depth separation.
  const netFrontX = useSpring(useTransform(tiltX, [-0.5, 0.5], [14, -14]), { stiffness: 50, damping: 18 });
  const netFrontY = useSpring(useTransform(tiltY, [-0.5, 0.5], [12, -12]), { stiffness: 50, damping: 18 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reduced) return;
      const rect = e.currentTarget.getBoundingClientRect();
      spotX.set(((e.clientX - rect.left) / rect.width) * 100);
      spotY.set(((e.clientY - rect.top) / rect.height) * 100);
      if (portraitRef.current) {
        const pr = portraitRef.current.getBoundingClientRect();
        tiltX.set((e.clientX - (pr.left + pr.width / 2)) / (pr.width * 2));
        tiltY.set((e.clientY - (pr.top + pr.height / 2)) / (pr.height * 2));
      }
    },
    [reduced, spotX, spotY, tiltX, tiltY]
  );

  const handleMouseLeave = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const entrance = (offset: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, ease: EASE, delay: base + offset },
  });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={cn("relative h-[100svh] min-h-[640px] overflow-hidden", !inView && "anim-paused")}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Mobile: portrait cutout (starts below the navbar so the head clears it) ── */}
      <div className="absolute inset-x-0 bottom-0 top-24 z-0 lg:hidden">
        <Image
          src="/portrait.png"
          alt="Ali Nasser"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-contain object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(233,231,226,1) 0%, rgba(233,231,226,0.96) 40%, rgba(233,231,226,0.72) 58%, rgba(233,231,226,0.3) 72%, rgba(233,231,226,0.05) 86%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Desktop: mouse spotlight ── */}
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
          style={{ background: spotlightBg }}
        />
      )}

      {/* ── Main layout ── */}
      <div className="relative z-10 flex h-full w-full flex-col justify-end pb-12 pl-4 pr-6 lg:flex-row lg:items-center lg:justify-between lg:pb-0 lg:pl-10 lg:pr-10">

        {/* ── Text panel ── */}
        <div className="flex flex-col gap-3 lg:max-w-[54%] lg:gap-4">

          {/* Availability pulse */}
          <motion.div {...entrance(0)} className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5 flex-none">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[0.62rem] font-medium uppercase tracking-[0.38em] text-muted/55">
              Available for opportunities
            </span>
          </motion.div>

          {/* Cloud Engineer badge — desktop only (redundant with the rotating role on mobile) */}
          <motion.div {...entrance(0.1)} className="hidden lg:block">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
              style={{
                border: "1px solid rgba(126,152,184,0.32)",
                background: "rgba(126,152,184,0.07)",
              }}
            >
              <svg
                className="h-3.5 w-3.5 flex-none"
                style={{ color: "#7E98B8" }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
              </svg>
              <span className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-foreground/65">
                Cloud Engineer
              </span>
            </div>
          </motion.div>

          {/* Kinetic name */}
          <HeroHeadline />

          {/* Positioning statement */}
          <motion.p
            {...entrance(0.42)}
            className="max-w-[44ch] font-display text-[1.05rem] font-medium leading-snug text-foreground/90 md:text-[1.18rem]"
          >
            {profile.hero.positioning}
          </motion.p>

          {/* Rotating identity */}
          <motion.div {...entrance(0.55)}>
            <RotatingRole />
          </motion.div>

          {/* Credibility metrics — desktop only (too heavy over the mobile portrait) */}
          <div className="hidden max-w-[27rem] pt-1 lg:block">
            <HeroMetrics delay={base + 0.7} />
          </div>

          {/* CTAs */}
          <motion.div
            {...entrance(0.85)}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton
              href="#work"
              size="default"
              emphasis
              className="!border-[#7E98B8] ![background:#7E98B8] hover:![background:#6E8FB8] !text-white"
            >
              Explore My Work
              <Icon name="arrowRight" className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton href="#contact" size="default" variant="outline" emphasis>
              Let's Connect
            </MagneticButton>
            <MagneticButton
              href={profile.cv}
              download
              target="_blank"
              size="default"
              variant="ghost"
              aria-label="Download CV"
            >
              <Icon name="arrowDown" className="h-3.5 w-3.5" />
              Download CV
            </MagneticButton>
          </motion.div>
        </div>

        {/* ── Portrait + expertise network (desktop) ── */}
        <motion.div
          ref={portraitRef}
          className="relative hidden flex-shrink-0 lg:block"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: base + 0.2 }}
          style={{
            width: "clamp(380px, 40vw, 600px)",
            height: "clamp(500px, 78vh, 860px)",
          }}
          onMouseEnter={() => setSystemActive(true)}
          onMouseLeave={() => setSystemActive(false)}
        >
          {/* Layer 0 — atmosphere: soft radial + blueprint grid */}
          <div aria-hidden className="pointer-events-none absolute -inset-[16%] z-0 overflow-hidden">
            <div className="net-radial absolute inset-0" />
            <div className="net-grid absolute inset-0" />
          </div>

          {/* Layer 2 — network behind the portrait (≤7px parallax) */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            style={{ x: netX, y: netY }}
          >
            <NetworkCanvas
              active={systemActive}
              hoveredNode={hoveredNode}
              entranceDelay={Math.max(0, base - 0.1)}
            />
          </motion.div>

          {/* Layer 3 — portrait cutout with 3D tilt */}
          <motion.div
            className="relative z-10 h-full w-full"
            style={{
              rotateX: reduced ? 0 : rotateX,
              rotateY: reduced ? 0 : rotateY,
              transformPerspective: 1100,
            }}
          >
            <div
              className="absolute inset-0"
              style={{ filter: "drop-shadow(0 30px 45px rgba(0,0,0,0.22))" }}
            >
              <Image
                src="/portrait.png"
                alt="Ali Nasser"
                fill
                priority
                quality={95}
                sizes="(min-width: 1024px) 700px, 0vw"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>

          {/* Front wires — cross in front of the figure for depth */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20"
            style={{ x: netFrontX, y: netFrontY }}
          >
            <NetworkFront active={systemActive} />
          </motion.div>

          {/* Labelled glass nodes — interactive, share the network parallax */}
          <motion.div className="absolute inset-0 z-30" style={{ x: netX, y: netY }}>
            <NetworkNodes
              active={systemActive}
              hoveredNode={hoveredNode}
              setHoveredNode={setHoveredNode}
              entranceBase={base + 0.9}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={() => scrollTo("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: base + 1.2, ease: EASE }}
        className="absolute bottom-8 right-8 z-10 hidden cursor-pointer flex-col items-center gap-2 md:flex"
        aria-label="Scroll to About"
      >
        <div
          className="h-10 w-px"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.28))",
          }}
        />
        <span className="text-[0.54rem] uppercase tracking-[0.45em] text-muted/32">
          Scroll
        </span>
      </motion.button>
    </section>
  );
}
