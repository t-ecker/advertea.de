"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readNumberToken } from "@/lib/tokens";
import { TiltBottle } from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

type FloatingBottleProps = {
  children: ReactNode;
  /** Element, an dessen Scroll die Neigung hängt (Standard: die Flasche selbst) */
  trigger?: string;
  /** Neigung in die andere Richtung (z. B. zweite Flasche daneben) */
  mirror?: boolean;
  /** Versatz der Schwebe-Phase (0–1 von --dur-float), damit Flaschen nicht im Gleichtakt gehen */
  phase?: number;
  className?: string;
};

/**
 * Leichte Bewegung für Flaschen-Standbilder auf Unterseiten (keine Drehung, die gehört der
 * Startseite):
 * - Schweben im Stand: CSS-Animation mit den Werten der Bühne (--stage-float-*).
 * - Beim Durchscrollen neigt sich die Flasche um --sub-bottle-tilt und wandert um
 *   --sub-bottle-drift (an den Scroll gekoppelt).
 * - Mit der Maus neigt sie sich zum Zeiger (TiltBottle, Sammelkarten-Effekt).
 * Drei Ebenen, damit sich die Transforms nicht überschreiben.
 * Reduced Motion: beide Werte sind 0, die Flasche steht.
 */
export function FloatingBottle({
  children,
  trigger,
  mirror = false,
  phase = 0,
  className,
}: FloatingBottleProps) {
  const outer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tilt = readNumberToken("--sub-bottle-tilt", 5) * (mirror ? -1 : 1);
      const drift = readNumberToken("--sub-bottle-drift", 6);
      const scope = (trigger && el.closest(trigger)) || el;
      gsap.fromTo(
        el,
        { rotate: -tilt, yPercent: drift },
        {
          rotate: tilt,
          yPercent: -drift,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, [trigger, mirror]);

  return (
    <div ref={outer} className={cn("origin-bottom will-change-transform", className)}>
      <TiltBottle>
        <div
          className="motion-safe:animate-float"
          style={{ animationDelay: `calc(var(--dur-float) * ${-phase})` }}
        >
          {children}
        </div>
      </TiltBottle>
    </div>
  );
}
