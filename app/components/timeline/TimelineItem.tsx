"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { fadeUp } from "@/lib/animations";
import type { TimelineEntry } from "@/data/timeline";

interface TimelineItemProps {
  item: TimelineEntry;
  isLast?: boolean;
  horizontal?: boolean;
}

function Node({ icon }: { icon: TimelineEntry["icon"] }) {
  return (
    <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-card text-gold shadow-glow transition-transform duration-300">
      <Icon name={icon} className="h-5 w-5" />
    </span>
  );
}

function Body({ item }: { item: TimelineEntry }) {
  return (
    <>
      <span className="font-display text-2xl font-semibold text-gradient-gold">
        {item.year}
      </span>
      <h3 className="mt-1.5 font-display text-lg font-medium text-foreground">
        {item.title}
      </h3>
      <p className="text-sm text-gold/75">{item.org}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">
        {item.description}
      </p>
    </>
  );
}

export function TimelineItem({ item, isLast, horizontal }: TimelineItemProps) {
  if (horizontal) {
    return (
      <motion.div
        variants={fadeUp}
        className="group flex flex-col items-center text-center"
      >
        <Node icon={item.icon} />
        <div className="mt-7">
          <Body item={item} />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeUp} className="flex gap-5">
      <div className="flex flex-col items-center">
        <Node icon={item.icon} />
        {!isLast && <span className="mt-2 w-px grow bg-line" />}
      </div>
      <div className="pb-10">
        <Body item={item} />
      </div>
    </motion.div>
  );
}
