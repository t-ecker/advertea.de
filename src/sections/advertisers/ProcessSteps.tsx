"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { easeFromToken } from "@/lib/ease";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; text: string };

// Waagerecht erst ab lg (64rem), auf Tablets senkrecht wie mobil
const DESKTOP = "(min-width: 64rem)";

/**
 * Schritte des Ablaufs als Zeitleiste: Jede Nummer steht in einem Kreis, eine Linie verbindet die
 * Kreise. Desktop: waagerecht, vier Spalten, die Linie zeichnet sich von links nach rechts (scaleX).
 * Mobil: senkrecht, die Linie zeichnet sich von oben nach unten (scaleY). Jeweils an den Scroll
 * gekoppelt; jeder Kreis füllt sich schwarz, sobald die Linie ihn erreicht (scale der Füllung).
 * Kein Gelb: Die Akzentfarbe ist nie Fläche (docs/design.md).
 * Ohne JS und bei Reduced Motion: alles fertig gezeichnet.
 */
export function ProcessSteps({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: DESKTOP }, (context) => {
      const { motion, desktop } = context.conditions ?? {};
      if (!motion) return;
      const lines = el.querySelectorAll(desktop ? "[data-step-line-x]" : "[data-step-line-y]");
      const fills = el.querySelectorAll("[data-step-fill]");
      const axis = desktop ? "scaleX" : "scaleY";
      gsap.set(lines, { [axis]: 0 });
      gsap.set(fills, { scale: 0 });
      const fill = { scale: 1, duration: 0.15, ease: easeFromToken("--ease-out") };
      const tl = gsap.timeline({
        scrollTrigger: desktop
          ? { trigger: el, start: "top 80%", end: "top 30%", scrub: true }
          : { trigger: el, start: "top 65%", end: "bottom 65%", scrub: true },
      });
      tl.to(fills[0] ?? [], fill);
      lines.forEach((line, i) => {
        tl.to(line, { [axis]: 1, duration: 1, ease: "none" });
        tl.to(fills[i + 1] ?? [], fill);
      });
      return () => tl.scrollTrigger?.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <ol
      ref={root}
      className="flex flex-col gap-12 lg:grid lg:grid-cols-4 lg:gap-x-(--step-gap) lg:gap-y-0"
    >
      {steps.map((step, i) => {
        const number = String(i + 1).padStart(2, "0");
        const last = i === steps.length - 1;
        return (
          <li
            key={step.title}
            data-reveal
            className="relative grid grid-cols-[var(--step-dot-size)_1fr] gap-x-5 lg:flex lg:flex-col lg:gap-6"
          >
            {/* Mobil: Linie nach unten zum nächsten Kreis */}
            {!last && (
              <span
                aria-hidden="true"
                data-step-line-y
                className="absolute top-(--step-dot-size) -bottom-12 left-[calc(var(--step-dot-size)/2)] w-(--rule-width) origin-top -translate-x-1/2 bg-text lg:hidden"
              />
            )}
            {/* Desktop: Linie nach rechts bis zum nächsten Kreis (über den Spaltenabstand) */}
            {!last && (
              <span
                aria-hidden="true"
                data-step-line-x
                className="absolute top-[calc(var(--step-dot-size)/2)] -right-(--step-gap) left-(--step-dot-size) hidden h-(--rule-width) origin-left -translate-y-1/2 bg-text lg:block"
              />
            )}
            <span
              aria-hidden="true"
              className="relative grid size-(--step-dot-size) shrink-0 place-items-center rounded-full border border-text text-small font-bold tabular-nums"
            >
              {number}
              <span
                data-step-fill
                className="absolute inset-0 grid place-items-center rounded-full bg-text text-bg"
              >
                {number}
              </span>
            </span>
            <div className="flex flex-col gap-3 pt-2 lg:pt-0">
              <h3 className="text-h3 font-bold text-balance">{step.title}</h3>
              <p className="max-w-prose text-body text-text-muted">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
