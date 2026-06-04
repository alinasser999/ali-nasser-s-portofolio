"use client";

import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { expertise } from "@/data/skills";
import { SkillCard } from "./SkillCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/bits/SplitText";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { staggerContainer, VIEWPORT } from "@/lib/animations";

export function Expertise() {
  const gridRef = useRef<HTMLDivElement>(null);

  // Global cursor spotlight — updates CSS props on each card simultaneously
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>(".bento-grid-card");
    if (!cards) return;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const glow = Math.max(0, 1 - dist / 380);
      card.style.setProperty("--bento-glow-x", `${x}%`);
      card.style.setProperty("--bento-glow-y", `${y}%`);
      card.style.setProperty("--bento-glow", String(glow));
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    gridRef.current?.querySelectorAll<HTMLElement>(".bento-grid-card").forEach((card) => {
      card.style.setProperty("--bento-glow", "0");
    });
  }, []);

  return (
    <section id="expertise" className="relative py-16 md:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="02 — Expertise"
          title={<SplitText text="What I Work With" />}
          description="The real stack behind what I ship — AWS infrastructure, AI-powered development, and full-stack engineering from database to deployment."
        />

        {/* Desktop: bento grid with cursor spotlight */}
        <motion.div
          ref={gridRef}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className="mt-8 hidden gap-5 lg:grid lg:grid-cols-6"
        >
          {expertise.map((card) => (
            <SkillCard key={card.title} card={card} />
          ))}
        </motion.div>
      </div>

      {/* Mobile / tablet: horizontal swipe carousel */}
      <MobileCarousel basis="86vw">
        {expertise.map((card) => (
          <SkillCard key={card.title} card={card} />
        ))}
      </MobileCarousel>
    </section>
  );
}
