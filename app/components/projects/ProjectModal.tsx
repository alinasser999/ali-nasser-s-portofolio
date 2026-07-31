"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { EASE } from "@/lib/animations";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(Boolean(project), dialogRef);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/30 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            data-lenis-prevent
            className="glass-strong relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-line"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-background/60 text-muted backdrop-blur transition-colors hover:border-gold/40 hover:text-foreground"
              aria-label="Close case study"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>

            {/* Hero */}
            <div className="relative aspect-[16/8] w-full overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0" style={{ background: project.gradient }} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <Icon
                name={project.glyph}
                className="absolute right-8 top-8 h-16 w-16 text-white/25"
                strokeWidth={1}
              />
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group absolute left-1/2 top-1/2 z-20 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-black/40 hover:border-white/40"
                  aria-label="Visit live website"
                >
                  <Icon
                    name="arrowUpRight"
                    className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              <div className="absolute bottom-6 left-7 right-7">
                <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.28em] text-gold">
                  <span>{project.index}</span>
                  <span className="h-1 w-1 rounded-full bg-gold/50" />
                  <span>{project.category}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-10 p-7 md:p-10">
              <p className="max-w-2xl text-lg leading-relaxed text-foreground text-pretty">
                {project.tagline}
              </p>

              <div className="grid grid-cols-3 gap-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-line bg-black/[0.03] p-4 text-center md:p-5"
                  >
                    <div className="font-display text-2xl font-semibold text-gradient-gold md:text-3xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-muted">{m.label}</div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="eyebrow mb-4">Overview</h4>
                <p className="max-w-2xl leading-relaxed text-muted text-pretty">
                  {project.overview}
                </p>
              </div>

              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow mb-4">Highlights</h4>
                  <ul className="space-y-3">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-muted">
                        <Icon
                          name="check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="eyebrow mb-4">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-black/[0.03] px-3.5 py-1.5 text-sm text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-xs text-muted/60">
                    Role — {project.role} · {project.year}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-8">
                {project.links.demo && (
                  <MagneticButton href={project.links.demo} size="sm">
                    Live Demo
                    <Icon name="arrowUpRight" className="h-4 w-4" />
                  </MagneticButton>
                )}
                {project.links.code && (
                  <MagneticButton
                    href={project.links.code}
                    size="sm"
                    variant="outline"
                  >
                    <Icon name="github" className="h-4 w-4" />
                    Source
                  </MagneticButton>
                )}
                {!project.links.demo && !project.links.code && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-black/[0.03] px-4 py-2 text-sm text-muted">
                    <Icon name="fileText" className="h-4 w-4" />
                    Private project — walkthrough available on request
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
