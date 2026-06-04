"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { EASE } from "@/lib/animations";

/**
 * Engineering architecture visualization — a faint, animated cloud-system
 * diagram that sits behind the portrait (desktop only). Ambient packets ride
 * the connection paths continuously; on `active` (portrait hover) the whole
 * thing enters "System Activity Mode": brighter, scaled out, faster packets,
 * and secondary service paths fade in.
 */

const VB = { w: 360, h: 460 };

// Anchor points in viewBox units.
const P = {
  edge:  [180, 46],
  aws:   [62, 122],
  gw:    [188, 150],
  cloud: [300, 232],
  be:    [96, 252],
  ai:    [210, 300],
  auto:  [128, 372],
  data:  [256, 404],
} as const;

const PRIMARY = [
  "M180 46 L188 150",
  "M62 122 Q120 150 188 150",
  "M188 150 Q120 200 96 252",
  "M188 150 Q210 222 210 300",
  "M300 232 Q252 268 210 300",
  "M96 252 Q98 312 128 372",
  "M210 300 Q240 352 256 404",
  "M128 372 Q190 392 256 404",
];

const SECONDARY = [
  "M62 122 Q54 190 96 252",
  "M300 232 Q302 320 256 404",
  "M188 150 Q150 260 128 372",
];

const NODES: { p: readonly [number, number]; label?: string; r: number }[] = [
  { p: P.edge, label: "Edge", r: 5 },
  { p: P.aws, r: 5 },
  { p: P.gw, label: "Gateway", r: 7 },
  { p: P.cloud, r: 5 },
  { p: P.be, label: "Backend", r: 5.5 },
  { p: P.ai, label: "AI Integration", r: 5.5 },
  { p: P.auto, label: "Automation", r: 5.5 },
  { p: P.data, label: "Data", r: 6.5 },
];

const PAPER = "#e9e7e2";

function Packet({ d, delay, r = 2.6 }: { d: string; delay: number; r?: number }) {
  const style: CSSProperties = {
    offsetPath: `path("${d}")`,
    animationDelay: `${delay}s`,
  };
  return <circle className="arch-packet" r={r} fill="currentColor" style={style} />;
}

export function MagneticChip({
  label,
  leftPct,
  topPct,
  entranceDelay,
}: {
  label: string;
  leftPct: number;
  topPct: number;
  entranceDelay: number;
}) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 14, mass: 0.4 });
  const y = useSpring(my, { stiffness: 200, damping: 14, mass: 0.4 });

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className="pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${leftPct}%`, top: `${topPct}%`, x, y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE, delay: entranceDelay }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileHover={reduced ? undefined : { scale: 1.06 }}
    >
      <div
        className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-foreground shadow-glow"
        style={{
          background: "linear-gradient(160deg, rgba(255,255,255,0.82), rgba(255,255,255,0.58))",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(126,152,184,0.28)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px -12px rgba(126,152,184,0.22)",
        }}
      >
        <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
        {label}
      </div>
    </motion.div>
  );
}

export function ArchitectureBackdrop({
  active,
  entranceDelay = 0,
}: {
  active: boolean;
  entranceDelay?: number;
}) {
  const reduced = useReducedMotion();
  const isActive = active && !reduced;

  return (
    <motion.div
      aria-hidden
      className={`arch-root pointer-events-none absolute inset-0 z-0 text-accent ${
        isActive ? "is-active" : ""
      }`}
      style={{ transformOrigin: "center" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scale: isActive ? 1.03 : 1 }}
      transition={{ duration: active ? 0.7 : 0.6, ease: EASE, delay: entranceDelay }}
    >
      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        className="arch-svg h-full w-full"
        fill="none"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, #000 28%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, #000 28%, transparent 78%)",
        }}
      >
        {/* secondary service paths — revealed in System Activity Mode */}
        <g className="arch-secondary">
          <g stroke="currentColor" strokeOpacity={0.5} strokeWidth={1}>
            {SECONDARY.map((d, i) => (
              <path key={`s-${i}`} d={d} strokeDasharray="2 6" />
            ))}
          </g>
          {!reduced && (
            <g>
              {SECONDARY.map((d, i) => (
                <Packet key={`sp-${i}`} d={d} delay={i * 0.7} r={2.2} />
              ))}
            </g>
          )}
        </g>

        {/* primary connections */}
        <g stroke="currentColor" strokeOpacity={0.55} strokeWidth={1}>
          {PRIMARY.map((d, i) => (
            <path key={`p-${i}`} d={d} />
          ))}
        </g>

        {/* primary packets */}
        {!reduced && (
          <g>
            {PRIMARY.map((d, i) => (
              <Packet key={`pp-${i}`} d={d} delay={i * 0.55} />
            ))}
          </g>
        )}

        {/* nodes */}
        {NODES.map((n, i) => (
          <g key={n.label ?? `node-${i}`}>
            <g className="arch-node" style={{ animationDelay: `${i * 0.5}s` }}>
              <circle
                cx={n.p[0]}
                cy={n.p[1]}
                r={n.r}
                fill={PAPER}
                stroke="currentColor"
                strokeOpacity={0.7}
                strokeWidth={1.2}
              />
              <circle cx={n.p[0]} cy={n.p[1]} r={n.r * 0.4} fill="currentColor" />
            </g>
            {n.label && (
              <text
                x={n.p[0] + n.r + 4}
                y={n.p[1] + 3}
                fontSize="8.5"
                fill="currentColor"
                fillOpacity={0.6}
                style={{ letterSpacing: "0.04em" }}
              >
                {n.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
