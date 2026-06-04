"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { SpotlightCard } from "@/components/bits/SpotlightCard";
import { Icon } from "@/components/ui/Icon";
import { fadeUp } from "@/lib/animations";
import type { ExpertiseCard } from "@/data/skills";
import { cn } from "@/lib/utils";

const SPAN: Record<number, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
};

const PILL =
  "rounded-full border border-line bg-black/[0.03] px-3.5 py-1.5 text-sm text-muted transition-colors duration-300 group-hover:border-foreground/20 group-hover:text-foreground";

export function SkillCard({ card }: { card: ExpertiseCard }) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn("h-full", SPAN[card.span ?? (card.feature ? 4 : 2)])}
    >
      <SpotlightCard
        className="h-full bento-grid-card rounded-[1.75rem]"
        spotlightColor="rgba(26,26,26,0.08)"
      >
      <TiltCard
        intensity={5}
        className="border-glow group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-card/50 p-7 backdrop-blur-sm md:p-9"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-radial opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex h-full flex-col">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-gold/20 bg-gold/5 text-gold transition-colors duration-300 group-hover:border-gold/40">
              <Icon name={card.icon} className="h-6 w-6" />
            </span>
            <h3 className="font-display text-xl font-medium md:text-2xl">
              {card.title}
            </h3>
          </div>

          <p className="mt-5 max-w-md leading-relaxed text-muted">{card.blurb}</p>

          {card.groups ? (
            <div className="mt-auto grid grid-cols-1 gap-x-6 gap-y-5 pt-8 sm:grid-cols-2">
              {card.groups.map((g) => (
                <div key={g.label}>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-foreground/45">
                    {g.label}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span key={item} className={PILL}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-auto flex flex-wrap gap-2 pt-8">
              {card.items?.map((item) => (
                <span key={item} className={PILL}>
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </TiltCard>
      </SpotlightCard>
    </motion.div>
  );
}
