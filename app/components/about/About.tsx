"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { RevealText } from "@/components/ui/RevealText";
import { AboutAmbient } from "./AboutAmbient";
import { SpotlightCard } from "@/components/bits/SpotlightCard";
import { fadeUp, scaleIn, staggerContainer, VIEWPORT, EASE } from "@/lib/animations";

/** Counts a numeric stat up from 0 the first time it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12%" });
  const reduced = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const [display, setDisplay] = useState(match ? `0${match[2] ?? ""}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, parseInt(match[1], 10), {
      duration: 1.5,
      ease: EASE,
      onUpdate: (v) => setDisplay(`${Math.round(v)}${match[2] ?? ""}`),
    });
    return () => controls.stop();
  }, [inView, reduced, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{display}</span>;
}

export function About() {
  const { title, lead, status, currently, snapshot } = profile.about;

  return (
    <section id="about" className="relative overflow-hidden py-16 md:py-24">
      <AboutAmbient />
      <div className="container-wide relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ── Editorial column ── */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="lg:col-span-7"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            <span className="h-px w-8 bg-accent/60" />
            01 — About
          </motion.span>

          <RevealText
            text={title}
            as="h2"
            splitBy="word"
            className="mt-6 font-display text-display font-semibold leading-[0.95] tracking-tightest"
          />

          {/* Pull-quote lead — the centerpiece statement */}
          <motion.div variants={fadeUp} className="mt-9 flex max-w-2xl gap-5">
            <motion.span
              className="mt-2 w-[3px] flex-none origin-top rounded-full bg-accent/55"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            />
            <RevealText
              text={lead}
              as="p"
              splitBy="word"
              className="text-balance font-display text-[1.6rem] font-medium leading-[1.25] text-foreground md:text-[2.1rem] lg:text-[2.35rem]"
            />
          </motion.div>

          {/* Editorial signature — frames the statement, adds presence */}
          <motion.div variants={fadeUp} className="mt-9 flex items-center gap-3 pl-8">
            <span className="h-px w-10 bg-foreground/30" />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              {profile.name} · {profile.roles[0]}
            </span>
          </motion.div>
        </motion.div>

        {/* ── "Currently" panel ── */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="lg:col-span-5 lg:pt-2"
        >
          <SpotlightCard
            className="relative rounded-[1.75rem] border border-line bg-card/50 p-7 backdrop-blur-sm md:p-8"
            spotlightColor="rgba(126,152,184,0.14)"
          >
            {/* live status */}
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5 flex-none">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[0.6rem] font-medium uppercase tracking-[0.34em] text-muted">
                {status}
              </span>
            </div>

            <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
              Currently
            </h3>

            <motion.ul
              variants={staggerContainer(0.09, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-5 space-y-4"
            >
              {currently.map((item) => (
                <motion.li key={item.k} variants={fadeUp} className="group flex gap-3.5">
                  <span className="mt-[0.4rem] h-1.5 w-1.5 flex-none rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
                  <div>
                    <div className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-muted/70">
                      {item.k}
                    </div>
                    <div className="mt-0.5 text-[0.95rem] leading-snug text-foreground">
                      {item.v}
                    </div>
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            <div className="my-7 h-px bg-line" />

            <div className="grid grid-cols-2 gap-4">
              {snapshot.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-semibold leading-none tracking-tight text-gradient-gold md:text-5xl">
                    <CountUp value={s.value} />
                  </div>
                  <div className="mt-2 text-[0.7rem] leading-snug text-muted">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
