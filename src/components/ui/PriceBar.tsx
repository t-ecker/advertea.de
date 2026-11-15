"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

export type PriceBarPart = {
  key: string;
  /** Anteil an der ganzen Breite in Prozent */
  share: number;
  /** Farbe als Token, z. B. --color-chart-make */
  color: `--${string}`;
};

type PriceBarProps = {
  parts: readonly PriceBarPart[];
  /** Anteil, den die Werbung übernimmt, in Prozent. Liegt gestreift über dem rechten Ende */
  adShare: number;
  /** Für Screenreader: was der Balken zeigt */
  label: string;
  /**
   * "once": baut sich einmal auf, wenn er ins Bild kommt. "manual": Die Seite steuert den Aufbau
   * selbst (z. B. an den Scroll gekoppelt) über [data-bar-part] und [data-bar-ad].
   */
  mode?: "once" | "manual";
  className?: string;
};

/**
 * Preis-Balken: die Diagramm-Sprache der Startseite (Graustufen für die Kosten, gelb gestreifte
 * Werbefläche in der Etikettfarbe) als Balken statt als Ring. Die ganze Breite ist der Preis ohne
 * Werbung, die gestreifte Fläche rechts ist der Teil, den die Marken übernehmen.
 * Aufbau nur über transform: Die grauen Teile wachsen von links (scaleX), die Werbefläche fährt
 * von rechts in ihren Ausschnitt (so verzerren die Streifen nicht).
 * Reduced Motion und ohne JS: sofort der Endzustand.
 */
export function PriceBar({ parts, adShare, label, mode = "once", className }: PriceBarProps) {
  const root = useRef<HTMLDivElement>(null);
  const patternId = `bar-stripes-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const el = root.current;
    if (!el || mode !== "once") return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const total = readDurationToken("--dur-count", 1.2);
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
      tl.fromTo(
        el.querySelectorAll("[data-bar-part]"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: total * 0.5,
          ease: easeFromToken("--ease-in-out"),
          stagger: total * 0.12,
        },
      ).fromTo(
        el.querySelector("[data-bar-ad]"),
        { xPercent: 101 },
        { xPercent: 0, duration: total * 0.5, ease: easeFromToken("--ease-out") },
        ">-0.1",
      );
      return () => tl.kill();
    });
    return () => mm.revert();
  }, [mode]);

  return (
    <div
      ref={root}
      role="img"
      aria-label={label}
      className={cn("relative h-(--price-bar-height) w-full", className)}
    >
      <div className="flex h-full gap-0.5">
        {parts.map((part) => (
          <div
            key={part.key}
            data-bar-part={part.key}
            className="h-full origin-left"
            style={
              {
                flexGrow: part.share,
                flexBasis: 0,
                backgroundColor: `var(${part.color})`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {/* Werbefläche: ragt wie im Ring der Startseite etwas über den Balken hinaus */}
      <div
        className="pointer-events-none absolute -inset-y-2 right-0 overflow-hidden"
        style={{ width: `${adShare}%` }}
      >
        <div data-bar-ad className="size-full border-2 border-(--color-chart-ad)">
          <svg className="size-full" aria-hidden="true">
            <defs>
              <pattern
                id={patternId}
                width="9"
                height="9"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="3.6" height="9" fill="var(--color-chart-ad)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} fillOpacity="0.95" />
          </svg>
        </div>
      </div>
    </div>
  );
}
