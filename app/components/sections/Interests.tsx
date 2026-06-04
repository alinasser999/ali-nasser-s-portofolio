"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { interests } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { Icon } from "@/components/ui/Icon";
import { scaleIn, VIEWPORT } from "@/lib/animations";

const RADIUS = 40; // percent of container

export function Interests() {
  const orbitRef = useRef<HTMLDivElement>(null);
  // Pause the orbit's CSS animations while it's off-screen (invisible anyway).
  const inView = useInView(orbitRef, { margin: "10% 0px 10% 0px" });

  return (
    <section id="interests" className="relative overflow-hidden py-16 md:py-24">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="06 — Curiosities"
          title={<RevealText text="What Keeps Me Exploring" splitBy="word" />}
          description="The fields I keep circling back to — where I read, tinker, and build for the fun of it."
        />

        <motion.div
          ref={orbitRef}
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className={`group relative mx-auto mt-16 aspect-square w-full max-w-[34rem] ${inView ? "" : "anim-paused"}`}
        >
          {/* rings — the dashed one slowly counter-rotates for layered motion */}
          <div className="absolute inset-0 rounded-full border border-line" />
          <div className="absolute inset-[14%] animate-orbit-ccw rounded-full border border-dashed border-line/60" />
          <div className="absolute inset-[28%] rounded-full border border-line/40" />

          {/* glowing comet travelling the outer ring */}
          <div className="absolute inset-0 animate-orbit-cw">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(126,152,184,0.55)]" />
          </div>

          {/* orbiting layer — keeps spinning on hover */}
          <div className="absolute inset-0 animate-spin-slow">
            {interests.map((item, i) => {
              const angle = (-90 + (360 / interests.length) * i) * (Math.PI / 180);
              const x = 50 + RADIUS * Math.cos(angle);
              const y = 50 + RADIUS * Math.sin(angle);
              return (
                <div
                  key={item.label}
                  className="absolute"
                  style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="animate-spin-slow [animation-direction:reverse]">
                    <div className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:border-accent/60 hover:text-accent hover:shadow-glow md:px-4 md:text-sm">
                      <Icon name={item.icon} className="h-4 w-4 text-accent" />
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* center hub */}
          <div className="absolute inset-[37%] grid place-items-center rounded-full border border-gold/30 bg-gradient-to-br from-card to-background shadow-glow">
            <div className="text-center">
              <Icon name="sparkles" className="mx-auto h-6 w-6 text-gold" />
              <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.28em] text-muted">
                Curiosity
              </span>
            </div>
          </div>

          {/* soft core glow */}
          <div className="pointer-events-none absolute inset-[30%] rounded-full bg-gold-radial opacity-50 blur-2xl animate-pulse-glow" />
        </motion.div>
      </div>
    </section>
  );
}
