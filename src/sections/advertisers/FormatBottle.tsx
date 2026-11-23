"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BottleStill, boxY } from "@/components/ui/BottleStill";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

/**
 * Werbefläche im Standbild ad-* (Prozent der Bildhöhe, gemessen wie in WhyAdsBracket der
 * Startseite). Zwei Anzeigen übereinander: „Halbe Fläche“ ist die obere.
 * TODO: echte Maße der Werbefläche (docs/aufbau.md → Offene Punkte)
 */
const AD = { top: boxY(37.56), bottom: boxY(75.76) };
const AD_HEIGHT = AD.bottom - AD.top;

type FormatBottleProps = {
  slug: string;
  alt: string;
  /** Anteil der Werbefläche pro Format in Reihenfolge der Liste (0,5 = halb, 1 = ganz) */
  shares: readonly number[];
  labels: readonly string[];
};

/**
 * Flasche der Formate-Sektion mit Klammer: Rechts neben der Werbefläche zeichnet sich eine
 * Klammer (Linie wie auf der Startseite), die zeigt, wie viel Fläche das Format belegt, das gerade
 * in der Bildmitte steht (Listenpunkte mit data-format). Die Klammer wächst und schrumpft nur
 * über transform (scaleY der Linie, translateY des unteren Strichs).
 * Die Flasche schwebt leicht (FloatingBottle). Reduced Motion: Klammer springt ohne Übergang.
 */
export function FormatBottle({ slug, alt, shares, labels }: FormatBottleProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const share = shares[active] ?? 1;

  useEffect(() => {
    const el = root.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const items = gsap.utils.toArray<HTMLElement>("[data-format]", section);
    const triggers = items.map((item, i) =>
      ScrollTrigger.create({
        trigger: item,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    const show = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      once: true,
      onEnter: () => setDrawn(true),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      show.kill();
    };
  }, []);

  const transition =
    "transition-transform duration-(--dur-slow) ease-out motion-reduce:transition-none";

  return (
    <div ref={root} className="relative w-fit">
      <FloatingBottle>
        <BottleStill
          kind="ad"
          slug={slug}
          alt={alt}
          sizes="(min-width: 48rem) 48rem, 34rem"
          className="h-[calc(var(--bottle-hero-height)*var(--bottle-aside-scale))] md:h-(--bottle-aside-height)"
        />
        <div
          aria-hidden="true"
          className="absolute left-full w-gutter"
          style={{ top: `${AD.top}%`, height: `${AD_HEIGHT}%` } as CSSProperties}
        >
          {/* oberer Strich, senkrechte Linie, unterer Strich (wandert mit dem Anteil) */}
          <span className="absolute top-0 left-0 h-0.5 w-3 bg-text" />
          <span
            className={cn("absolute top-0 left-3 h-full w-0.5 origin-top bg-text", transition)}
            style={{ transform: `scaleY(${drawn ? share : 0})` }}
          />
          {/* Wrapper in voller Höhe: translateY in Prozent bezieht sich auf die Werbefläche */}
          <span
            className={cn("absolute inset-0", transition)}
            style={{ transform: `translateY(${drawn ? share * 100 : 0}%)` }}
          >
            <span className="absolute top-0 left-0 h-0.5 w-3 -translate-y-full bg-text" />
          </span>
          <span
            className={cn("absolute inset-0 max-sm:hidden", transition)}
            style={{ transform: `translateY(${share * 50}%)` }}
          >
            <span
              className={cn(
                "absolute top-0 left-6 -translate-y-1/2 text-small font-medium whitespace-nowrap transition-opacity duration-(--dur-base)",
                drawn ? "opacity-100" : "opacity-0",
              )}
            >
              {labels[active]}
            </span>
          </span>
        </div>
      </FloatingBottle>
    </div>
  );
}
