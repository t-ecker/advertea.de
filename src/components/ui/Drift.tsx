"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

type DriftProps = {
  children: ReactNode;
  /** Faktor auf --strip-drift: positiv wandert gegen den Scroll, negativ mit ihm */
  speed?: number;
  className?: string;
};

/**
 * Element, das beim Durchscrollen etwas schneller oder langsamer wandert als die Seite (yPercent,
 * an den Scroll gekoppelt). Mehrere nebeneinander mit unterschiedlichem `speed` ergeben einen
 * versetzten Bildstreifen (Team auf Über uns). Kein Abschneiden, anders als <Parallax>.
 * Reduced Motion: --strip-drift ist 0, alles steht.
 */
export function Drift({ children, speed = 1, className }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const drift = readNumberToken("--strip-drift", 14) * speed;
      gsap.fromTo(
        el,
        { yPercent: drift / 2 },
        {
          yPercent: -drift / 2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [speed]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
