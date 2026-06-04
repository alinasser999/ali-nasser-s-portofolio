"use client";

import { motion } from "framer-motion";
import { softSkills, type SoftSkill } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { Icon } from "@/components/ui/Icon";
import { staggerContainer, fadeUp, VIEWPORT } from "@/lib/animations";

function PrincipleCard({ skill, i }: { skill: SoftSkill; i: number }) {
  return (
    <motion.div
      variants={fadeUp}
      className="border-glow group relative h-full overflow-hidden rounded-3xl border border-line bg-card/40 p-7 transition-colors duration-500 hover:bg-card/60"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold-radial opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <span className="font-display text-xs tracking-widest text-muted/40">0{i + 1}</span>
      <span className="mt-5 grid h-12 w-12 place-items-center rounded-2xl border border-gold/20 bg-gold/5 text-gold transition-transform duration-300 group-hover:-translate-y-1">
        <Icon name={skill.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-xl font-medium">{skill.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">{skill.blurb}</p>
    </motion.div>
  );
}

export function SoftSkills() {
  return (
    <section id="skills" className="relative py-16 md:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="05 — How I Work"
          title={<RevealText text="Beyond the Code" splitBy="word" />}
          description="Skill ships features — these are the principles behind how I actually build, decide, and work with people."
        />

        {/* Desktop: grid */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-8 hidden gap-5 lg:grid lg:grid-cols-4"
        >
          {softSkills.map((skill, i) => (
            <PrincipleCard key={skill.title} skill={skill} i={i} />
          ))}
        </motion.div>
      </div>

      {/* Mobile / tablet: horizontal swipe carousel */}
      <MobileCarousel basis="78vw">
        {softSkills.map((skill, i) => (
          <PrincipleCard key={skill.title} skill={skill} i={i} />
        ))}
      </MobileCarousel>
    </section>
  );
}
