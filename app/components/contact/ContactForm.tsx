"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Input, Textarea } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { buttonVariants } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success";

const labelClass = "mb-2 block text-xs uppercase tracking-[0.18em] text-muted";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("loading");
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name || "someone"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    // No backend needed: compose the message in the visitor's mail client.
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("success");
    }, 1200);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="cf-name" className={labelClass}>
          Name
        </label>
        <Input
          id="cf-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Your name"
          value={form.name}
          onChange={update("name")}
        />
      </div>

      <div>
        <label htmlFor="cf-email" className={labelClass}>
          Email
        </label>
        <Input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          value={form.email}
          onChange={update("email")}
        />
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Message
        </label>
        <Textarea
          id="cf-message"
          name="message"
          required
          placeholder="Tell me about your project or opportunity…"
          value={form.message}
          onChange={update("message")}
        />
      </div>

      <button
        type="submit"
        disabled={status !== "idle"}
        className={cn(
          buttonVariants({ size: "lg" }),
          "w-full justify-center overflow-hidden"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "idle" && (
            <motion.span
              key="idle"
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              Send Message
              <Icon name="send" className="h-4 w-4" />
            </motion.span>
          )}
          {status === "loading" && (
            <motion.span
              key="loading"
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-background/40 border-t-background" />
              Sending
            </motion.span>
          )}
          {status === "success" && (
            <motion.span
              key="success"
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <Icon name="check" className="h-4 w-4" />
              Message ready
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="text-sm leading-relaxed text-muted"
          >
            Thanks{form.name ? `, ${form.name}` : ""}! Your message is queued in
            your mail app — I&rsquo;ll reply soon. Prefer direct?{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-gold underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
