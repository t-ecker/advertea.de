"use client";

import { useEffect, useId, useRef, useState } from "react";
import { InfoIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Info-Icon mit kurzem Hinweis: erscheint beim Hover, beim Fokus per Tastatur und auf dem Handy
 * beim Antippen (nochmal tippen, daneben tippen oder Escape schließt). Aussehen wie der Hover-Satz
 * im AiBadge. Screenreader lesen den Hinweis als Beschreibung des Buttons.
 * Bewegung: nur opacity und transform, Reduced Motion ohne Verschieben.
 */
export function InfoTip({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <span ref={root} className="group/tip relative inline-flex">
      {/* Tippfläche 44 px, der negative Rand hält die Zeile so hoch wie das Icon */}
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        onClick={() => setOpen((value) => !value)}
        className="peer -m-3 grid size-11 cursor-pointer touch-manipulation place-items-center rounded-full text-text-muted transition-colors duration-(--dur-fast) ease-out hover:text-text"
      >
        <InfoIcon />
      </button>
      <span
        id={id}
        role="tooltip"
        className={cn(
          "font-normal pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-max max-w-(--info-tip-width) rounded-sm bg-text px-3 py-2 text-small text-on-photo transition-[opacity,translate] duration-(--dur-fast) ease-out",
          "group-hover/tip:opacity-100 peer-focus-visible:opacity-100 motion-safe:group-hover/tip:translate-y-0 motion-safe:peer-focus-visible:translate-y-0",
          open ? "opacity-100" : "opacity-0 motion-safe:translate-y-1",
        )}
      >
        {text}
      </span>
    </span>
  );
}
