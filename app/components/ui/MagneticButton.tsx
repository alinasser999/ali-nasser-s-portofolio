"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import type { VariantProps } from "class-variance-authority";
import { useRef, useState, type ReactNode } from "react";
import { buttonVariants } from "./Button";
import { ClickSpark } from "@/components/bits/ClickSpark";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends VariantProps<typeof buttonVariants> {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  /** Hero-grade polish: spring micro-scale on hover/tap + a softer glow lift. */
  emphasis?: boolean;
  /** Render the anchor as a file download. */
  download?: boolean;
  /** Override the anchor target (e.g. "_blank"). */
  target?: string;
  "aria-label"?: string;
}

/**
 * Magnetic button with a cosmic orbital-ring ripple on hover.
 * Hash hrefs → Lenis smooth-scroll. "#" → no-op. External → new tab.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant,
  size,
  className,
  strength = 0.4,
  emphasis = false,
  download,
  target,
  ...rest
}: MagneticButtonProps) {
  const reduced = useReducedMotion();
  const ref  = useRef<HTMLElement | null>(null);
  const mx   = useMotionValue(0);
  const my   = useMotionValue(0);
  const x    = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.4 });
  const y    = useSpring(my, { stiffness: 200, damping: 15, mass: 0.4 });
  const scrollTo  = useScrollTo();
  const [hovered, setHovered] = useState(false);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width  / 2)) * strength);
    my.set((e.clientY - (r.top  + r.height / 2)) * strength);
  };
  const onPointerEnter = () => setHovered(true);
  const onPointerLeave = () => {
    mx.set(0); my.set(0);
    setHovered(false);
  };

  const isHash    = href?.startsWith("#");
  const isBarehash = href === "#";
  const external  = !!href && /^https?:\/\//.test(href);

  const handleClick = (e: React.MouseEvent) => {
    if (isBarehash) { e.preventDefault(); onClick?.(); return; }
    if (isHash && href) { e.preventDefault(); scrollTo(href); }
    onClick?.();
  };

  const classes = cn(
    buttonVariants({ variant, size }),
    "relative will-change-transform overflow-hidden",
    emphasis && "hover:shadow-glow-lg",
    className
  );

  const emphasisMotion =
    emphasis && !reduced
      ? {
          whileHover: { scale: 1.03 },
          whileTap: { scale: 0.97 },
          transition: { type: "spring" as const, stiffness: 360, damping: 22, mass: 0.5 },
        }
      : {};

  const LightPulse = () => (
    <AnimatePresence>
      {hovered && !reduced && (
        <motion.span
          key="bloom"
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 45%, transparent 72%)",
          }}
          initial={{ scale: 0.82, opacity: 0.9 }}
          animate={{ scale: 1.6, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </AnimatePresence>
  );

  const motionProps = {
    style: { x, y },
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    className: classes,
    ...emphasisMotion,
  };

  if (href) {
    return (
      <ClickSpark sparkColor="rgba(26,26,26,0.55)" sparkCount={7} sparkRadius={20}>
        <motion.a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          onClick={handleClick}
          download={download}
          target={target ?? (external ? "_blank" : undefined)}
          rel={target || external ? "noopener noreferrer" : undefined}
          {...motionProps}
          {...rest}
        >
          {children}
          <LightPulse />
        </motion.a>
      </ClickSpark>
    );
  }

  return (
    <ClickSpark sparkColor="rgba(26,26,26,0.55)" sparkCount={7} sparkRadius={20}>
      <motion.button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type="button"
        onClick={handleClick}
        {...motionProps}
        {...rest}
      >
        {children}
        <LightPulse />
      </motion.button>
    </ClickSpark>
  );
}
