import { cn } from "@/lib/utils";

interface GradientOrbProps {
  className?: string;
  /** core colour of the orb */
  color?: string;
  /** seconds of animation delay for organic, out-of-phase motion */
  delay?: number;
  /** disable the float animation */
  still?: boolean;
}

/**
 * A soft, heavily-blurred light orb. Position & size via `className`
 * (e.g. "left-[-10%] top-1/4 h-[40rem] w-[40rem]").
 */
export function GradientOrb({
  className,
  color = "rgba(216,178,110,0.16)",
  delay = 0,
  still = false,
}: GradientOrbProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute rounded-full blur-[110px] will-change-transform",
        !still && "animate-float-slow",
        className
      )}
      style={{
        background: `radial-gradient(circle at 50% 50%, ${color}, transparent 70%)`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}
