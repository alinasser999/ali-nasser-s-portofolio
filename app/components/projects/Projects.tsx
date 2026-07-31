"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectsMobile } from "./ProjectsMobile";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/bits/SplitText";
import { staggerContainer, VIEWPORT } from "@/lib/animations";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="work" className="relative py-16 md:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="04 — Selected Work"
          title={<SplitText text="Featured Projects" />}
          description="Real products I've designed and shipped — CRMs, AI tooling, and storefronts, mostly for the Egyptian market. Open any project for the full case study."
        />

        {/* Desktop: alternating editorial stack */}
        <div className="mt-10 hidden space-y-12 md:space-y-16 lg:block">
          {(showAll ? projects : projects.slice(0, 4)).map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {/* Mobile / tablet: horizontal swipe carousel */}
      <ProjectsMobile 
        onOpen={setSelected} 
        projects={showAll ? projects : projects.slice(0, 4)}
      />

      {/* View All Button for both desktop and mobile */}
      {!showAll && projects.length > 4 && (
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            className="pt-12 pb-4 flex justify-center lg:pt-16"
          >
            <button
              onClick={() => setShowAll(true)}
              className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full border border-line bg-surface/50 px-8 py-4 font-display text-sm font-medium tracking-widest text-foreground transition-all duration-500 hover:border-muted/50 hover:bg-surface hover:shadow-glow"
            >
              <span className="relative z-10 flex items-center gap-2 uppercase">
                View All Projects
                <Icon name="arrowDown" className="h-4 w-4 text-accent transition-transform duration-500 group-hover:translate-y-1" />
              </span>
              <div className="absolute inset-0 z-0 bg-gold-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-10" />
            </button>
          </motion.div>
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
