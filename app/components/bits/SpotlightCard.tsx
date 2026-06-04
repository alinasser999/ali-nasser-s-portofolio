"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card with a radial spotlight that follows the cursor.
 * Uses CSS custom properties (--x, --y) + ::before pseudo-element.
 * Compatible with the site's light monochrome palette.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(26,26,26,0.07)",
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spot-color", spotlightColor);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn("spotlight-card", className)}
    >
      {children}
    </div>
  );
}
