import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}

/**
 * Seamless infinite marquee. Renders the row twice inside one animated track
 * (translateX 0 → -50%), pauses on hover, and stops under reduced motion.
 */
export function Marquee({ children, reverse = false, className }: MarqueeProps) {
  return (
    <div className={cn("group flex overflow-hidden mask-fade-x", className)}>
      <div
        className={cn(
          "flex w-max will-change-transform",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          "motion-reduce:animate-none group-hover:[animation-play-state:paused]"
        )}
      >
        <div className="flex items-center gap-12 pr-12 md:gap-20 md:pr-20">
          {children}
        </div>
        <div
          className="flex items-center gap-12 pr-12 md:gap-20 md:pr-20"
          aria-hidden
        >
          {children}
        </div>
      </div>
    </div>
  );
}
