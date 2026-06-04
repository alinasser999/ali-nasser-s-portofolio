"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectsMobile } from "./ProjectsMobile";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/bits/SplitText";
import { staggerContainer, VIEWPORT } from "@/lib/animations";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-16 md:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="04 — Selected Work"
          title={<SplitText text="Featured Projects" />}
          description="Real products I've designed and shipped — CRMs, AI tooling, and storefronts, mostly for the Egyptian market. Open any project for the full case study."
        />

        {/* Desktop: alternating editorial stack */}
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 hidden space-y-12 md:space-y-16 lg:block"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setSelected(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Mobile / tablet: horizontal swipe carousel */}
      <ProjectsMobile onOpen={setSelected} />

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
