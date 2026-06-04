import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-8 bg-foreground/25" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-display leading-[0.98] text-balance">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-lg leading-relaxed text-muted text-pretty",
            align === "center" ? "max-w-2xl" : "max-w-prose2"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
