"use client";

/* ============================================================
   ScrollRail — a floating scroll-spy on the right edge.
   · one dot per section, active one springs larger
   · a "playhead" ring glides between sections (layoutId)
   · a progress spine fills with page scroll
   · labels slide out on hover; click to smooth-jump (Lenis)
   Lives on its own glass capsule so it stays legible over both
   the light sections and the dark Contact section. Desktop only.
   ============================================================ */

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useScrollTo } from "@/components/providers/SmoothScroll";

const ITEMS = [
  { id: "hero", label: "Top" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export function ScrollRail() {
  const reduced = useReducedMotion();
  const scrollTo = useScrollTo();
  const [active, setActive] = useState<string>("hero");

  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const sections = ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Section navigation"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0.2 : 2.3 }}
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-6"
    >
      <div className="relative flex flex-col items-center gap-4 rounded-full border border-line bg-background/55 px-2.5 py-5 shadow-sm backdrop-blur-md">
        {/* progress spine */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 w-px -translate-x-1/2 bg-line"
          style={{ top: "1.25rem", bottom: "1.25rem" }}
        />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-1/2 w-px -translate-x-1/2 origin-top bg-foreground/45"
          style={{ top: "1.25rem", bottom: "1.25rem", scaleY: fill }}
        />

        {ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(`#${item.id}`)}
              aria-label={item.label}
              aria-current={isActive ? "true" : undefined}
              className="group relative z-10 grid h-3.5 w-3.5 cursor-pointer place-items-center"
            >
              {/* label — slides out on hover */}
              <span className="pointer-events-none absolute right-full mr-4 translate-x-2 whitespace-nowrap rounded-full border border-line bg-card/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">
                {item.label}
              </span>

              {/* gliding playhead ring */}
              {isActive && (
                <motion.span
                  layoutId="rail-playhead"
                  className="absolute rounded-full ring-1 ring-foreground/35"
                  style={{ width: 20, height: 20 }}
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}

              {/* dot */}
              <motion.span
                className="block rounded-full"
                animate={{
                  scale: isActive ? 1 : 0.62,
                  backgroundColor: isActive ? "#1A1A1A" : "rgba(0,0,0,0.28)",
                }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                style={{ width: 11, height: 11 }}
              />
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
