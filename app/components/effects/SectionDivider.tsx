import { cn } from "@/lib/utils";

/** Hairline divider with a glowing gold node at centre. */
export function SectionDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("container-wide", className)}>
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />
    </div>
  );
}
