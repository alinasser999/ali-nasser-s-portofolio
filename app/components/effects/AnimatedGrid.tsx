import { cn } from "@/lib/utils";

/** Subtle technical grid, radially masked so it fades into the dark. */
export function AnimatedGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 bg-grid-fade bg-grid",
        "[mask-image:radial-gradient(circle_at_50%_28%,#000_0%,transparent_72%)]",
        className
      )}
    />
  );
}
