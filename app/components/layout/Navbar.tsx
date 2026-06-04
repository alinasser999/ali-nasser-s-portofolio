"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { profile } from "@/data/profile";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Icon } from "@/components/ui/Icon";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const reduced = useReducedMotion();
  const scrollTo = useScrollTo();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: reduced ? 0.2 : 2.15 }}
        className="fixed inset-x-0 top-0 z-40"
      >
        <nav
          className={cn(
            "container-wide mt-4 flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ease-luxe",
            scrolled
              ? "glass-strong shadow-soft"
              : "border border-line bg-background/70 shadow-sm backdrop-blur-md md:border-transparent md:bg-transparent md:shadow-none md:backdrop-blur-none"
          )}
        >
          <button
            onClick={() => go("#hero")}
            className="group flex cursor-pointer items-center gap-2"
            aria-label="Back to top"
          >
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              A.N
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <button
                    onClick={() => go(link.href)}
                    className={cn(
                      "relative cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-silver/[0.07] ring-1 ring-silver/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <MagneticButton
              href="#contact"
              size="sm"
              variant="outline"
              aria-label="Go to contact section"
            >
              Let&rsquo;s talk
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </MagneticButton>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="cursor-pointer text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col bg-background/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col px-8 pt-28">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => go(link.href)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, ease: EASE }}
                  className="cursor-pointer border-b border-line py-5 text-left font-display text-3xl text-foreground"
                >
                  {link.label}
                </motion.button>
              ))}
              <MagneticButton
                href="#contact"
                className="mt-10 w-full justify-center"
                onClick={() => setOpen(false)}
              >
                Let&rsquo;s talk
                <Icon name="arrowRight" className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
