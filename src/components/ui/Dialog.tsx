"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { readSprings } from "@/lib/springs";
import { readNumberToken } from "@/lib/tokens";
import { CloseIcon } from "./Icons";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** Id der Überschrift im Inhalt (aria-labelledby) */
  labelledBy: string;
  closeLabel: string;
  children: ReactNode;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]';

/**
 * Modaler Dialog in der Mitte, dahinter ist die Seite abgedunkelt und weichgezeichnet.
 * Schließt mit Escape, Klick auf den Hintergrund oder den Schließen-Knopf. Fokus bleibt im Dialog
 * und kehrt danach zurück, die Seite scrollt währenddessen nicht.
 * Bewegung: Hintergrund blendet ein, Dialog wächst leicht und steigt auf (nur transform/opacity).
 * Reduced Motion: nur Ein- und Ausblenden.
 */
export function Dialog({ open, onClose, labelledBy, closeLabel, children }: DialogProps) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [spring] = useState(readSprings);
  const [enter] = useState(() =>
    typeof window === "undefined"
      ? { y: 0, scale: 1 }
      : {
          y: readNumberToken("--reveal-y", 28),
          scale: readNumberToken("--dialog-enter-scale", 0.96),
        },
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    lenis?.stop();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panel.current) return;
      // Fokus im Dialog halten
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      lenis?.start();
      previous?.focus();
    };
  }, [open, onClose, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            key="dialog"
            className="fixed inset-0 z-50 grid place-items-center p-gutter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: spring.ui }}
          >
            <div
              aria-hidden="true"
              onClick={onClose}
              className="absolute inset-0 bg-text/30 backdrop-blur-md"
            />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby={labelledBy}
              tabIndex={-1}
              initial={{ opacity: 0, y: enter.y, scale: enter.scale }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: enter.y / 2, scale: enter.scale }}
              transition={{
                type: "spring",
                visualDuration: spring.ui * 1.5,
                bounce: spring.bounce,
              }}
              className="relative flex max-h-[calc(100dvh-var(--spacing-gutter)*2)] w-full max-w-(--dialog-width) flex-col gap-6 overflow-y-auto overscroll-contain rounded-lg bg-surface p-6 shadow-md outline-none md:p-8"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="absolute top-3 right-3 grid size-11 place-items-center rounded-full transition-opacity duration-(--dur-fast) hover:opacity-60"
              >
                <CloseIcon className="size-5" />
              </button>
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
