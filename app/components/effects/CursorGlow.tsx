"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Dual-tone cursor glow — outer atmospheric dusk aura + inner warm horizon core.
 * Renders only on fine pointers (desktop) and when motion is allowed.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.5 });

  useEffect(() => {
    const fine    = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden lg:block"
    >
      {/* Outer ambient aura */}
      <div
        className="-translate-x-1/2 -translate-y-1/2"
        style={{
          width: 560,
          height: 560,
          background:
            "radial-gradient(circle, rgba(0,0,0,0.045) 0%, rgba(0,0,0,0.018) 40%, transparent 65%)",
        }}
      />
      {/* Inner precise core */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 160,
          height: 160,
          background:
            "radial-gradient(circle, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.025) 50%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
