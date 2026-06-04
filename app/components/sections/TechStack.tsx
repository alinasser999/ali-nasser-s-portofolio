"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { techStack, type TechItem } from "@/data/skills";
import { Marquee } from "@/components/ui/Marquee";
import { Icon } from "@/components/ui/Icon";
import { fadeUp, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/utils";

function StackItem({ name, icon }: TechItem) {
  return (
    <div className="flex items-center gap-4 text-muted transition-colors duration-300 hover:text-foreground">
      <Icon name={icon} className="h-7 w-7 text-gold/70 md:h-8 md:w-8" />
      <span className="font-display text-3xl font-medium md:text-5xl">{name}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-gold/40" />
    </div>
  );
}

export function TechStack() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -5% 0px" });
  return (
    <section
      id="stack"
      ref={ref}
      className={cn("relative overflow-hidden py-14 md:py-20", !inView && "anim-paused")}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="container-wide mb-12"
      >
        <span className="eyebrow">
          <span className="h-px w-8 bg-gold/50" />
          Tools &amp; Technologies
        </span>
      </motion.div>

      <div className="flex flex-col gap-7">
        <Marquee>
          {techStack.map((t) => (
            <StackItem key={t.name} {...t} />
          ))}
        </Marquee>
        <Marquee reverse>
          {[...techStack].reverse().map((t) => (
            <StackItem key={t.name} {...t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
