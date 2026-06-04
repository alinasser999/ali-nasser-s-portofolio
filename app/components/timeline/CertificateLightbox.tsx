"use client";

/* ============================================================
   CertificateLightbox — proof on demand, without cluttering the
   journey. Opens a certificate image in a focused overlay:
   backdrop blur, spring-in, Esc / click-outside / button to close.
   Pauses Lenis while open so the page behind stays put.
   ============================================================ */

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { useLenis } from "@/components/providers/SmoothScroll";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { EASE } from "@/lib/animations";

interface Props {
  src: string | null;
  title?: string;
  onClose: () => void;
}

export function CertificateLightbox({ src, title, onClose }: Props) {
  const lenis = useLenis();
  const open = Boolean(src);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(open, dialogRef);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-6 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title ? `${title} certificate` : "Certificate"}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

          <motion.div
            ref={dialogRef}
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.34, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src ?? ""}
              alt={title ? `${title} — certificate` : "Certificate"}
              className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
            />
            {title && (
              <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.24em] text-white/70">
                {title}
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="absolute -right-3 -top-3 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white text-[#141414] shadow-lg transition-transform duration-200 hover:scale-105"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
