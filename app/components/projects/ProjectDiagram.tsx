"use client";

import { useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/data/projects";

/* ============================================================
   PROJECT DIAGRAM
   A small, legible system diagram per project — rendered in the
   same network language as the hero (paper + blueprint grid +
   Slate Azure nodes, links, and a flowing pulse). Replaces the
   old gold-gradient placeholder with something that reads as the
   project's actual architecture.

   viewBox 340 × 234 (≈ the card's 16/11 aspect).
   ============================================================ */

const VB = { w: 340, h: 234 };

type DNode = { x: number; y: number; label?: string };
type Spec = {
  nodes: DNode[];
  /** Static connection paths (cover the full topology). */
  links: string[];
  /** Main route(s) that carry a flowing pulse. */
  flows: { d: string; delay: number }[];
};

/* Bespoke topology per project — derived from each one's real stack. */
const SPECS: Record<string, Spec> = {
  // Client → API → (Auth / RLS) → Supabase — a secured full-stack CRM
  "fovic-crm": {
    nodes: [
      { x: 44, y: 117, label: "Client" },
      { x: 130, y: 117, label: "API" },
      { x: 214, y: 66, label: "Auth" },
      { x: 214, y: 168, label: "RLS" },
      { x: 298, y: 117, label: "Supabase" },
    ],
    links: [
      "M44 117 L130 117",
      "M130 117 Q172 96 214 66",
      "M130 117 Q172 138 214 168",
      "M214 66 Q256 66 298 117",
      "M214 168 Q256 168 298 117",
    ],
    flows: [
      { d: "M44 117 L130 117 Q172 96 214 66 Q256 66 298 117", delay: 0 },
      { d: "M44 117 L130 117 Q172 138 214 168 Q256 168 298 117", delay: 2.3 },
    ],
  },

  // WhatsApp / IG / Messenger → Inbox → Gemini → Reply — multichannel fan-in
  radd: {
    nodes: [
      { x: 40, y: 58 },
      { x: 40, y: 117, label: "Channels" },
      { x: 40, y: 176 },
      { x: 132, y: 117, label: "Inbox" },
      { x: 220, y: 117, label: "Gemini" },
      { x: 300, y: 117, label: "Reply" },
    ],
    links: [
      "M40 58 Q92 82 132 117",
      "M40 117 L132 117",
      "M40 176 Q92 152 132 117",
      "M132 117 L220 117",
      "M220 117 L300 117",
    ],
    flows: [
      { d: "M40 117 L132 117 L220 117 L300 117", delay: 0 },
      { d: "M40 58 Q92 82 132 117 L220 117 L300 117", delay: 1.6 },
      { d: "M40 176 Q92 152 132 117 L220 117 L300 117", delay: 3.0 },
    ],
  },

  // Hero → Story → Work → Contact — an editorial scroll journey
  lumina: {
    nodes: [
      { x: 44, y: 150, label: "Hero" },
      { x: 130, y: 84, label: "Story" },
      { x: 216, y: 150, label: "Work" },
      { x: 300, y: 86, label: "Contact" },
    ],
    links: [
      "M44 150 Q88 108 130 84",
      "M130 84 Q172 120 216 150",
      "M216 150 Q258 116 300 86",
    ],
    flows: [
      { d: "M44 150 Q88 108 130 84 Q172 120 216 150 Q258 116 300 86", delay: 0 },
    ],
  },

  // Store → Shop → (Product / Cart) → Checkout — a storefront funnel
  vire: {
    nodes: [
      { x: 44, y: 117, label: "Store" },
      { x: 130, y: 117, label: "Shop" },
      { x: 214, y: 66, label: "Product" },
      { x: 214, y: 168, label: "Cart" },
      { x: 298, y: 117, label: "Checkout" },
    ],
    links: [
      "M44 117 L130 117",
      "M130 117 Q172 96 214 66",
      "M130 117 Q172 138 214 168",
      "M214 66 Q256 66 298 117",
      "M214 168 Q256 168 298 117",
    ],
    flows: [
      { d: "M44 117 L130 117 Q172 96 214 66 Q256 66 298 117", delay: 0 },
      { d: "M44 117 L130 117 Q172 138 214 168 Q256 168 298 117", delay: 2.3 },
    ],
  },
};

export function ProjectDiagram({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const spec = SPECS[project.id] ?? SPECS["fovic-crm"];

  return (
    <div className="absolute inset-0 bg-card">
      {/* blueprint grid + soft accent radial */}
      <div className="pdg-grid absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 30% 40%, rgba(126,152,184,0.12), transparent 70%)",
        }}
      />

      {/* faint glyph watermark — ties to the project's identity */}
      <Icon
        name={project.glyph}
        strokeWidth={1}
        className="absolute right-6 top-6 h-14 w-14 text-accent/15"
      />

      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        {/* static connections */}
        <g>
          {spec.links.map((d, i) => (
            <path key={`l-${i}`} d={d} className="pdg-link" />
          ))}
        </g>

        {/* flowing pulses along the main routes */}
        {!reduced &&
          spec.flows.map((f, i) => (
            <circle
              key={`p-${i}`}
              r={3.2}
              className="pdg-pulse"
              style={{ offsetPath: `path("${f.d}")`, animationDelay: `${f.delay}s` }}
            />
          ))}

        {/* nodes + labels */}
        {spec.nodes.map((n, i) => (
          <g key={`n-${i}`}>
            <circle cx={n.x} cy={n.y} r={5.5} className="pdg-node" />
            <circle cx={n.x} cy={n.y} r={2.2} className="pdg-node-core" />
            {n.label && (
              <text x={n.x} y={n.y + 19} textAnchor="middle" className="pdg-label">
                {n.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
