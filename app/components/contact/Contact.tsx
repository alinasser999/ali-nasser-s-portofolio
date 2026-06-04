"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/profile";
import { LetterReveal } from "@/components/ui/LetterReveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { fadeUp, scaleIn, staggerContainer, VIEWPORT, EASE } from "@/lib/animations";

const details: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
}[] = [
  { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    icon: "phone",
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  { icon: "mapPin", label: "Location", value: profile.location },
];

const socials: { icon: IconName; href: string; label: string }[] = [
  { icon: "github", href: profile.socials.github, label: "GitHub" },
  { icon: "linkedin", href: profile.socials.linkedin, label: "LinkedIn" },
  { icon: "mail", href: `mailto:${profile.email}`, label: "Email" },
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -5% 0px" });
  return (
    <section
      id="contact"
      ref={ref}
      className={cn(
        "contact-dark relative overflow-hidden py-24 md:py-32",
        !inView && "anim-paused"
      )}
      style={{ color: "#e9e7e2" }}
    >
      <div className="container-wide relative z-10">
        {/* ── Centered headline composition ── */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.32em] text-white/55"
          >
            <span className="h-px w-8 bg-white/40" />
            07 — Contact
            <span className="h-px w-8 bg-white/40" />
          </motion.span>

          {profile.available && (
            <motion.span
              variants={fadeUp}
              className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.about.status}
            </motion.span>
          )}

          <h2 className="mt-7 text-center font-display text-display font-semibold leading-[0.98] tracking-tightest">
            <LetterReveal text={profile.contact.headline[0]} className="text-white" />
            <LetterReveal
              text={profile.contact.headline[1]}
              className="text-white/45"
              delay={0.05 + profile.contact.headline[0].replace(/\s/g, "").length * 0.028}
            />
          </h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-md leading-relaxed text-white/65 text-pretty"
          >
            {profile.contact.blurb}
          </motion.p>

          {/* primary CTA + CV */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#e9e7e2] px-7 py-3.5 text-sm font-semibold text-[#141414] shadow-[0_18px_45px_-18px_rgba(0,0,0,0.7)]"
            >
              <Icon name="mail" className="h-4 w-4" />
              Start a conversation
              <Icon
                name="arrowUpRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
            <a
              href={profile.cv}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/90 transition-colors duration-300 hover:border-white/50 hover:text-white"
            >
              <Icon name="arrowDown" className="h-4 w-4" />
              Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* ── Balanced detail cards ── */}
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {details.map((d) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.05] text-white/90 transition-colors duration-300 group-hover:border-[#7E98B8]/50 group-hover:text-[#a9c0dc]">
                  <Icon name={d.icon} className="h-5 w-5" />
                </span>
                <span className="mt-4 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/45">
                  {d.label}
                </span>
                <span className="mt-1 block text-sm text-white/90">{d.value}</span>
              </>
            );
            const cls =
              "group flex flex-col items-center rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-7 text-center transition-all duration-300";
            return d.href ? (
              <motion.a
                key={d.label}
                variants={scaleIn}
                href={d.href}
                className={`${cls} hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]`}
              >
                {inner}
              </motion.a>
            ) : (
              <motion.div key={d.label} variants={scaleIn} className={cls}>
                {inner}
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Socials ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7E98B8]/60 hover:text-[#a9c0dc]"
            >
              <Icon name={s.icon} className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
