"use client";

import { useEffect, useState } from "react";
import { MobileJourney } from "./MobileJourney";
import { DesktopJourney } from "./DesktopJourney";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/bits/SplitText";
import { useMediaQuery } from "@/lib/useMediaQuery";

export function Journey() {
  // Lazy-mount only the variant that matches the viewport, so the heavy pinned
  // desktop journey never mounts (or runs its scroll listeners) on mobile, and
  // the mobile carousel never mounts on desktop. A mounted guard keeps SSR and
  // the first client render identical (no hydration mismatch / flash).
  const [mounted, setMounted] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  useEffect(() => setMounted(true), []);

  return (
    <section id="journey" className="relative">
      {!mounted ? (
        <div aria-hidden className="min-h-[60vh]" />
      ) : isDesktop ? (
        <DesktopJourney />
      ) : (
        <div className="container-wide py-16">
          <SectionHeading
            eyebrow="03 — Journey"
            title={<SplitText text="Education & Growth" />}
            description="Scholarships and professional trainings that shaped how I think, build, and ship — from foundations to applied AI and cloud."
          />
          <MobileJourney />
        </div>
      )}
    </section>
  );
}
