"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Nur mobil: Inhalt schwebt beim Scrollen leicht von seiner Seite herein und wieder hinaus.
 * Kommt der Bereich unten ins Bild, steht er --bottle-drift px zur Seite versetzt, in der Mitte
 * des Bildschirms an seinem Platz, beim Verlassen oben wieder versetzt. Direkt an den Scroll
 * gebunden (scrub), nur waagrecht (transform). Reduced Motion und ab md: steht still.
 * Eigene Ebene, damit die Verschiebung waagrecht bleibt, auch wenn der Inhalt gedreht ist.
 */
export function ScrollDrift({
  side,
  children,
  className,
}: {
  /** Seite, von der der Inhalt kommt: rechts (1) oder links (-1) */
  side: 1 | -1;
  children: ReactNode;
  className?: string;
}) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)", () => {
      const drift = readNumberToken("--bottle-drift", 36) * side;
      // Weg: versetzt → an Ort und Stelle (Mitte) → versetzt, weich ein- und ausschwebend
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        })
        .fromTo(el, { x: drift }, { x: 0, ease: "sine.out" })
        .to(el, { x: drift, ease: "sine.in" });
    });
    return () => mm.revert();
  }, [side]);

  return (
    <div ref={layer} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
