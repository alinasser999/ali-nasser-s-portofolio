"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { EASE } from "@/lib/animations";

/* ============================================================
   EXPERTISE NETWORK
   A living cloud-infrastructure graph that sits around the
   portrait. A stable hub + spoke skeleton holds the structure;
   chord connections continuously form and dissolve so the
   system always looks like it's routing intelligence between
   services. Pulses ride every active path via CSS offset-path
   (compositor-only — no React re-renders per frame).

   Coordinate space: viewBox 1000 × 1250 with
   preserveAspectRatio="none" + overflow visible, so SVG point
   (x, y) maps linearly to (x/10 %, y/12.5 %) of the container —
   letting the HTML glass pills sit exactly on their SVG nodes,
   and letting nodes spill outside the portrait box.
   ============================================================ */

export const VB = { w: 1000, h: 1250 };

type NodeId =
  | "hub"
  | "aws"
  | "backend"
  | "ai"
  | "automation"
  | "cloud"
  | "fullstack";

type Pt = readonly [number, number];

const NODE_POS: Record<NodeId, Pt> = {
  hub:        [520, 560],   // centre — sits behind the figure's core
  aws:        [810, 150],   // upper right
  automation: [215, 230],   // upper left
  backend:    [855, 520],   // right
  cloud:      [60, 610],    // left
  ai:         [785, 1010],  // lower right
  fullstack:  [240, 1075],  // lower left
};

/** Labelled nodes (the hub stays unlabelled — it's the silent core). */
const LABELLED: { id: NodeId; label: string; floatDur: number }[] = [
  { id: "aws",        label: "AWS",                   floatDur: 6.5 },
  { id: "backend",    label: "Backend Systems",       floatDur: 7.5 },
  { id: "ai",         label: "AI Integration",        floatDur: 8.2 },
  { id: "automation", label: "Automation",            floatDur: 7.0 },
  { id: "cloud",      label: "Cloud Infrastructure",  floatDur: 9.0 },
  { id: "fullstack",  label: "Full-Stack Development", floatDur: 8.6 },
];

/* ── Curve builder: quadratic bezier with a perpendicular bow ── */
function curve(a: Pt, b: Pt, k: number): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * len * k;
  const cy = my + ny * len * k;
  return `M${a[0]} ${a[1]} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0]} ${b[1]}`;
}

interface Edge {
  id: string;
  a: NodeId;
  b: NodeId;
  d: string;
}

function edge(a: NodeId, b: NodeId, k: number): Edge {
  return { id: `${a}-${b}`, a, b, d: curve(NODE_POS[a], NODE_POS[b], k) };
}

/** Spokes — the always-on skeleton radiating from the hub. */
const SPOKES: Edge[] = [
  edge("hub", "aws", 0.14),
  edge("hub", "backend", -0.16),
  edge("hub", "ai", 0.12),
  edge("hub", "automation", 0.16),
  edge("hub", "cloud", -0.12),
  edge("hub", "fullstack", -0.14),
];

/** Chords — the dynamic pool that forms / dissolves over time. */
const CHORDS: Edge[] = [
  edge("aws", "backend", 0.24),
  edge("backend", "ai", -0.2),
  edge("ai", "fullstack", 0.18),
  edge("fullstack", "automation", -0.16),
  edge("automation", "cloud", 0.2),
  edge("cloud", "aws", 0.1),
  edge("automation", "backend", 0.14),
  edge("cloud", "ai", -0.12),
  edge("aws", "ai", 0.16),
  edge("backend", "fullstack", 0.2),
];

/** Faint distant arcs for atmospheric depth (static, no pulses). */
const DISTANT: string[] = [
  "M-130 220 Q300 -50 920 70",
  "M-170 920 Q220 1320 720 1180",
  "M990 280 Q1200 720 820 1120",
];

/** Front-layer wires that cross in front of the figure. */
const FRONT: Edge[] = [
  { ...edge("fullstack", "backend", 0.16), id: "f-fs-be" },
  { ...edge("ai", "automation", 0.1), id: "f-ai-au" },
];

const PULSE_DELAY = (i: number) => `${(i * 0.47) % 3}s`;

/* ============================================================
   Pulse — a small accent dot riding a path (CSS-driven)
   ============================================================ */
function Pulse({
  d,
  i,
  r = 4.6,
  hi = false,
  front = false,
}: {
  d: string;
  i: number;
  r?: number;
  hi?: boolean;
  front?: boolean;
}) {
  return (
    <circle
      className={`net-pulse ${hi ? "is-hi" : ""} ${front ? "is-front" : ""}`}
      r={r}
      style={{ offsetPath: `path("${d}")`, animationDelay: PULSE_DELAY(i) }}
    />
  );
}

/* ============================================================
   NetworkCanvas — the back layer (behind the portrait)
   ============================================================ */
export function NetworkCanvas({
  active,
  hoveredNode,
  entranceDelay = 0,
}: {
  active: boolean;
  hoveredNode: NodeId | null;
  entranceDelay?: number;
}) {
  const reduced = useReducedMotion();

  // Dynamic chord set — starts stable (SSR-safe), then evolves on the client.
  const [activeChords, setActiveChords] = useState<string[]>(() =>
    CHORDS.slice(0, 4).map((c) => c.id)
  );

  useEffect(() => {
    if (reduced) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      setActiveChords((prev) => {
        const set = new Set(prev);
        const inactive = CHORDS.filter((c) => !set.has(c.id));
        // grow: light up a new route
        if (inactive.length && set.size < 5) {
          set.add(inactive[Math.floor(Math.random() * inactive.length)].id);
        }
        // dissolve: drop an existing route
        if (set.size > 3) {
          const arr = [...set];
          set.delete(arr[Math.floor(Math.random() * arr.length)]);
        }
        return [...set];
      });
      if (alive) timer = setTimeout(tick, 2200 + Math.random() * 1700);
    };

    timer = setTimeout(tick, 1900);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [reduced]);

  // Highlighted edges = those incident to the hovered node.
  const hiSet = useMemo(() => {
    const s = new Set<string>();
    if (hoveredNode) {
      SPOKES.forEach((e) => e.b === hoveredNode && s.add(e.id));
      CHORDS.forEach(
        (e) => (e.a === hoveredNode || e.b === hoveredNode) && s.add(e.id)
      );
    }
    return s;
  }, [hoveredNode]);

  // Visible chords = active set ∪ hovered-incident (hover reveals the subgraph).
  const visibleChords = useMemo(() => {
    const ids = new Set(activeChords);
    if (hoveredNode) {
      CHORDS.forEach(
        (e) => (e.a === hoveredNode || e.b === hoveredNode) && ids.add(e.id)
      );
    }
    return CHORDS.filter((c) => ids.has(c.id));
  }, [activeChords, hoveredNode]);

  const nodeEntries = Object.entries(NODE_POS) as [NodeId, Pt][];

  return (
    <motion.div
      aria-hidden
      className={`net-root absolute inset-0 ${active ? "is-active" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: entranceDelay }}
    >
      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        preserveAspectRatio="none"
        className="h-full w-full"
        style={{ overflow: "visible" }}
        fill="none"
      >
        {/* layer 1 — distant atmosphere */}
        <g>
          {DISTANT.map((d, i) => (
            <path
              key={`dist-${i}`}
              d={d}
              className="net-link is-distant"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        {/* layer 2 — spokes (stable skeleton) */}
        <g>
          {SPOKES.map((e, i) => (
            <g key={e.id}>
              <motion.path
                d={e.d}
                className={`net-link is-spoke ${hiSet.has(e.id) ? "is-hi" : ""}`}
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 1.3, delay: entranceDelay + i * 0.12, ease: EASE },
                  opacity: { duration: 0.6, delay: entranceDelay + i * 0.12 },
                }}
              />
              {!reduced && <Pulse d={e.d} i={i} hi={hiSet.has(e.id)} />}
            </g>
          ))}
        </g>

        {/* layer 2 — chords (forming / dissolving) */}
        <AnimatePresence>
          {visibleChords.map((e, i) => {
            const hi = hiSet.has(e.id);
            return (
              <motion.g
                key={e.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <motion.path
                  d={e.d}
                  className={`net-link is-chord ${hi ? "is-hi" : ""}`}
                  vectorEffect="non-scaling-stroke"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  exit={{ pathLength: 0 }}
                  transition={{ duration: 1.1, ease: EASE }}
                />
                {!reduced && <Pulse d={e.d} i={i + 3} r={4.2} hi={hi} />}
              </motion.g>
            );
          })}
        </AnimatePresence>

        {/* junction dots */}
        {nodeEntries.map(([id, p], i) => {
          const isHub = id === "hub";
          return (
            <g key={id} style={{ animationDelay: `${i * 0.4}s` }}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r={isHub ? 11 : 7}
                className="net-dot-ring"
                style={{ animationDelay: `${i * 0.45}s` }}
                vectorEffect="non-scaling-stroke"
              />
              <circle cx={p[0]} cy={p[1]} r={isHub ? 4.5 : 2.8} className="net-dot-core" />
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/* ============================================================
   NetworkFront — thin wires that pass in front of the figure
   ============================================================ */
export function NetworkFront({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden className={`net-root absolute inset-0 ${active ? "is-active" : ""}`}>
      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        preserveAspectRatio="none"
        className="h-full w-full"
        style={{ overflow: "visible" }}
        fill="none"
      >
        {FRONT.map((e, i) => (
          <g key={e.id}>
            <path
              d={e.d}
              className="net-link is-front"
              vectorEffect="non-scaling-stroke"
            />
            {!reduced && <Pulse d={e.d} i={i * 2 + 1} r={3.6} front />}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ============================================================
   NetworkNodes — interactive glass pills sitting on the nodes
   ============================================================ */
export function NetworkNodes({
  hoveredNode,
  setHoveredNode,
  entranceBase = 0,
}: {
  active: boolean;
  hoveredNode: NodeId | null;
  setHoveredNode: Dispatch<SetStateAction<NodeId | null>>;
  entranceBase?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0">
      {LABELLED.map((n, i) => {
        const [x, y] = NODE_POS[n.id];
        return (
          <div
            key={n.id}
            className="pointer-events-auto absolute"
            style={{
              left: `${(x / VB.w) * 100}%`,
              top: `${(y / VB.h) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
            onPointerEnter={() => setHoveredNode(n.id)}
            onPointerLeave={() => setHoveredNode(null)}
          >
            {/* entrance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: entranceBase + i * 0.1 }}
            >
              {/* float + hover */}
              <motion.div
                animate={reduced ? undefined : { y: [0, -7, 0] }}
                transition={
                  reduced
                    ? undefined
                    : {
                        duration: n.floatDur,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5,
                      }
                }
                whileHover={reduced ? undefined : { scale: 1.06 }}
                className="cursor-default"
              >
                <span className="net-pill" data-hot={hoveredNode === n.id}>
                  <span className="net-pill-dot" />
                  {n.label}
                </span>
              </motion.div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export type { NodeId };
