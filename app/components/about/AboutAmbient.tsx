"use client";

/* ============================================================
   AboutAmbient — a playful, cursor-reactive blueprint field
   behind the About column. Marks drift continuously (CSS float)
   AND parallax toward the cursor at different depths, so the
   space feels alive instead of empty. Slate-azure + low opacity
   keeps it on-brand; fully static under reduced motion.
   ============================================================ */

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type MarkType = "ring" | "dot" | "diamond" | "plus";
interface MarkSpec {
  type: MarkType;
  left: string;
  top: string;
  size: number;
  depth: number; // parallax strength
  delay: string; // float offset
}

const MARKS: MarkSpec[] = [
  // structural outline marks
  { type: "ring", left: "5%", top: "18%", size: 104, depth: 1.8, delay: "0s" },
  { type: "plus", left: "60%", top: "22%", size: 34, depth: 2.2, delay: "0.4s" },
  { type: "diamond", left: "15%", top: "72%", size: 48, depth: 1.3, delay: "2.1s" },
  { type: "ring", left: "52%", top: "84%", size: 66, depth: 1.0, delay: "1.6s" },
  { type: "plus", left: "91%", top: "28%", size: 26, depth: 1.6, delay: "2.6s" },
  { type: "ring", left: "73%", top: "78%", size: 34, depth: 1.5, delay: "1.0s" },
  { type: "diamond", left: "44%", top: "60%", size: 22, depth: 2.4, delay: "0.6s" },
  // dots — bold and plentiful
  { type: "dot", left: "38%", top: "10%", size: 18, depth: 0.9, delay: "1.2s" },
  { type: "dot", left: "85%", top: "56%", size: 22, depth: 2.0, delay: "0.8s" },
  { type: "dot", left: "27%", top: "44%", size: 14, depth: 0.7, delay: "0.2s" },
  { type: "dot", left: "12%", top: "40%", size: 16, depth: 1.2, delay: "1.8s" },
  { type: "dot", left: "48%", top: "32%", size: 13, depth: 1.5, delay: "0.5s" },
  { type: "dot", left: "68%", top: "48%", size: 24, depth: 1.9, delay: "2.3s" },
  { type: "dot", left: "22%", top: "58%", size: 12, depth: 0.8, delay: "1.0s" },
  { type: "dot", left: "78%", top: "16%", size: 19, depth: 2.1, delay: "0.3s" },
  { type: "dot", left: "58%", top: "72%", size: 15, depth: 1.1, delay: "1.5s" },
  { type: "dot", left: "33%", top: "88%", size: 17, depth: 1.4, delay: "2.0s" },
  { type: "dot", left: "94%", top: "68%", size: 13, depth: 1.7, delay: "0.7s" },
  { type: "dot", left: "8%", top: "62%", size: 15, depth: 1.0, delay: "2.4s" },
  { type: "dot", left: "50%", top: "50%", size: 11, depth: 0.6, delay: "1.3s" },
];

const SLATE = "rgba(126, 152, 184, 0.4)";
const DOT = "rgba(126, 152, 184, 0.5)";

function Shape({ type, size }: { type: MarkType; size: number }) {
  if (type === "dot") {
    return (
      <div
        style={{
          width: size,
          height: size,
          background: DOT,
          borderRadius: 9999,
          boxShadow: "0 0 8px rgba(126,152,184,0.22)",
        }}
      />
    );
  }
  if (type === "ring") {
    return (
      <div
        style={{ width: size, height: size, border: `1px solid ${SLATE}`, borderRadius: 9999 }}
      />
    );
  }
  if (type === "diamond") {
    return (
      <div
        className="rotate-45"
        style={{ width: size, height: size, border: `1px dashed ${SLATE}`, borderRadius: 4 }}
      />
    );
  }
  // plus
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#7E98B8" strokeOpacity={0.7} strokeWidth={1.6} strokeLinecap="round">
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

function Mark({
  spec,
  i,
  sx,
  sy,
}: {
  spec: MarkSpec;
  i: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}) {
  // Outer layer = cursor parallax.
  const x = useTransform(sx, (v) => v * spec.depth * -58);
  const y = useTransform(sy, (v) => v * spec.depth * -58);

  // Inner layer = autonomous wander — varied per mark so nothing moves in sync.
  const ax = 22 + (i % 4) * 10; // 22..52
  const ay = 26 + (i % 3) * 14; // 26..54
  const dur = 6 + (i % 5) * 1.6; // 6..12.4
  const spins = spec.type === "diamond" || spec.type === "plus";

  return (
    <motion.div className="absolute" style={{ left: spec.left, top: spec.top, x, y }}>
      <motion.div
        animate={{
          x: [0, ax, -ax * 0.6, ax * 0.3, 0],
          y: [0, -ay, ay * 0.5, -ay * 0.3, 0],
          rotate: spins ? [0, 12, -8, 0] : 0,
        }}
        transition={{
          duration: dur,
          repeat: Infinity,
          ease: "easeInOut",
          delay: parseFloat(spec.delay) || 0,
        }}
      >
        <Shape type={spec.type} size={spec.size} />
      </motion.div>
    </motion.div>
  );
}

export function AboutAmbient() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Only animate while the section is near/in the viewport — off-screen the
  // marks freeze (invisible anyway), freeing the main thread elsewhere.
  const inView = useInView(ref, { margin: "20% 0px 20% 0px" });
  const active = inView && !reduced;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (!active) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [active, mx, my]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* breathing glow */}
      <div className="absolute left-[12%] top-1/2 h-[52vh] w-[52vh] -translate-y-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(circle,rgba(126,152,184,0.18),transparent_70%)] blur-2xl" />

      {active
        ? MARKS.map((m, i) => <Mark key={i} spec={m} i={i} sx={sx} sy={sy} />)
        : MARKS.map((m, i) => (
            <div key={i} className="absolute" style={{ left: m.left, top: m.top }}>
              <Shape type={m.type} size={m.size} />
            </div>
          ))}
    </div>
  );
}
