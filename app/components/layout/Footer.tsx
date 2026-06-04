"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { NAV_LINKS } from "@/lib/constants";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { Icon, type IconName } from "@/components/ui/Icon";
import { fadeUp, VIEWPORT } from "@/lib/animations";

const socials: { label: string; href: string; icon: IconName }[] = [
  { label: "GitHub", href: profile.socials.github, icon: "github" },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];

export function Footer() {
  const scrollTo = useScrollTo();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 border-t border-line">
      <div className="container-wide py-16">
        <motion.button
          onClick={() => scrollTo("#hero")}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="group block w-full cursor-pointer text-left"
          aria-label="Back to top"
        >
          <span className="block font-display text-[clamp(3rem,13vw,11rem)] font-semibold leading-[0.85] tracking-tightest text-foreground/90 transition-colors duration-500 group-hover:text-gradient-gold">
            ALI NASSER
          </span>
        </motion.button>

        <div className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-semibold text-gradient-gold">
                A.N
              </span>
              {profile.available && (
                <span className="ml-2 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-silver animate-pulse-glow" />
                  Open to opportunities
                </span>
              )}
            </div>
            <p className="mt-5 text-pretty leading-relaxed text-muted">
              {profile.hero.tagline} Based in {profile.location}.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="eyebrow mb-1">Navigate</p>
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="w-fit cursor-pointer text-muted transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="eyebrow mb-1">Connect</p>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex w-fit items-center gap-2.5 text-muted transition-colors duration-300 hover:text-foreground"
              >
                <Icon name={s.icon} className="h-4 w-4 text-gold/70 transition-colors group-hover:text-gold" />
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="text-muted/70">Designed &amp; engineered in Cairo.</p>
          <button
            onClick={() => scrollTo("#hero")}
            className="group inline-flex cursor-pointer items-center gap-2 text-muted transition-colors hover:text-foreground"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-gold/50 group-hover:-translate-y-0.5">
              <Icon name="arrowDown" className="h-3.5 w-3.5 rotate-180" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
