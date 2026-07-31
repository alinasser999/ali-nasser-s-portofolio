"use client";

import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectDiagram } from "./ProjectDiagram";
import { fadeUp, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const flipped = index % 2 === 1;

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={fadeUp}
      className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <button
        onClick={onOpen}
        aria-label={`View ${project.title} case study`}
        className={cn(
          "relative block aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[2rem] border border-line shadow-glow transition-shadow duration-500 hover:shadow-glow-lg",
          flipped && "lg:order-2"
        )}
      >
        {/* Architecture diagram or Project Image */}
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <ProjectDiagram project={project} />
        )}

        {/* Index marker */}
        <span className="absolute left-6 top-5 font-display text-sm tracking-widest text-muted/70">
          {project.index} / {String(projects.length).padStart(2, "0")}
        </span>

        {/* Bottom-left reveal */}
        <span className="absolute bottom-5 left-6 inline-flex translate-y-2 items-center gap-2 text-sm font-medium text-foreground opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
          View case study
          <Icon name="arrowUpRight" className="h-4 w-4 text-accent" />
        </span>
      </button>

      <div className={cn(flipped && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-muted">
          <span className="text-accent">{project.category}</span>
          <span className="h-1 w-1 rounded-full bg-muted/40" />
          <span>{project.year}</span>
          <span className="h-1 w-1 rounded-full bg-muted/40" />
          <span>{project.role}</span>
        </div>

        <h3 className="mt-5 font-display text-3xl font-semibold leading-[1.05] md:text-5xl">
          {project.title}
        </h3>

        <p className="mt-5 max-w-md leading-relaxed text-muted text-pretty">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-black/[0.03] px-3 py-1 text-xs text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <MagneticButton
            onClick={onOpen}
            variant="outline"
            aria-label={`Explore ${project.title}`}
          >
            Explore project
            <Icon name="arrowRight" className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </motion.article>
  );
}
