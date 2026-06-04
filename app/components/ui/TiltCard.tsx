"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** max rotation in degrees */
  intensity?: number;
  /** show a moving specular highlight */
  glare?: boolean;
}

/**
 * 3D tilt-on-hover card. Tracks pointer position and rotates with spring
 * physics, with an optional specular glare. Disabled under reduced motion.
 */
export function TiltCard({
  children,
  className,
  intensity = 7,
  glare = true,
}: TiltCardProps) {
  const reduced = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), {
    stiffness: 150,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), {
    stiffness: 150,
    damping: 16,
  });

  const glareBg = useTransform([px, py], ([x, y]) => {
    const gx = `${(x as number) * 100}%`;
    const gy = `${(y as number) * 100}%`;
    return `radial-gradient(440px circle at ${gx} ${gy}, rgba(231,216,190,0.14), transparent 45%)`;
  });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div
      className="perspective h-full"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative [&>*]:[transform:translateZ(0)]", className)}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ background: glareBg, opacity: glareOpacity }}
          />
        )}
      </motion.div>
    </div>
  );
}
