"use client";

import { AnimatePresence, MotionConfig, motion, type PanInfo } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readSprings } from "@/lib/springs";
import { readNumberToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { CloseIcon } from "./Icons";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  /** Id der Überschrift im Inhalt (aria-labelledby) */
  labelledBy: string;
  closeLabel: string;
  children: ReactNode;
};

/**
 * Nicht-modales Sheet (apple-design): mobil von unten, mit dem Finger nach unten wegwischen
 * (nach echtem Schwung federt es leicht nach), Desktop als kleine Karte unten rechts.
 * Escape und der Schließen-Knopf schließen. Beim Öffnen geht der Fokus ins Sheet.
 * Reduced Motion: nur Ein- und Ausblenden.
 */
export function Sheet({ open, onClose, labelledBy, closeLabel, children }: SheetProps) {
  const desktop = useMediaQuery("(min-width: 48rem)");
  const panel = useRef<HTMLDivElement>(null);
  const [spring] = useState(readSprings);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const distance = readNumberToken("--sheet-dismiss-distance", 80);
    const velocity = readNumberToken("--sheet-dismiss-velocity", 500);
    if (info.offset.y > distance || info.velocity.y > velocity) onClose();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            key="sheet"
            role="dialog"
            aria-modal="false"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "110%", opacity: 0 }}
            transition={{ type: "spring", visualDuration: spring.ui * 1.5, bounce: spring.bounce }}
            drag={desktop ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={onDragEnd}
            className={cn(
              "fixed z-40 flex flex-col gap-5 bg-surface p-6 shadow-md outline-none",
              "inset-x-0 bottom-0 rounded-t-lg pb-[calc(var(--spacing)*6+env(safe-area-inset-bottom))]",
              "md:inset-x-auto md:right-gutter md:bottom-gutter md:w-(--sheet-width) md:rounded-lg md:pb-6",
            )}
          >
            {/* Griff zum Wegwischen (nur mobil) */}
            <span
              aria-hidden="true"
              className="mx-auto -mt-2 h-1 w-10 rounded-pill bg-border md:hidden"
            />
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
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
