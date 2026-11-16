"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken } from "@/lib/tokens";

type TweenNumberProps = {
  value: number;
  format: (value: number) => string;
};

/**
 * Zahl, die bei jeder Änderung vom alten zum neuen Wert rechnet (z. B. Preis im Buchungstool).
 * Dauer --dur-base, --ease-out. Screenreader bekommen über aria-live den Endwert (Elternelement).
 * Ohne JS und bei Reduced Motion: springt sofort.
 */
export function TweenNumber({ value, format }: TweenNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      shown.current = value;
      el.textContent = format(value);
      return;
    }
    const state = { n: shown.current };
    const tween = gsap.to(state, {
      n: value,
      duration: readDurationToken("--dur-base", 0.4),
      ease: easeFromToken("--ease-out"),
      onUpdate: () => {
        shown.current = state.n;
        el.textContent = format(state.n);
      },
      onComplete: () => {
        el.textContent = format(value);
      },
    });
    return () => {
      tween.kill();
    };
  }, [value, format]);

  // React setzt den Text nur einmal (Server und erster Render), danach schreibt nur der Effekt.
  // Sonst würden React und GSAP sich gegenseitig den Textknoten überschreiben.
  const [initial] = useState(() => format(value));
  return <span ref={ref}>{initial}</span>;
}
