"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { easeFromToken } from "@/lib/ease";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; text: string };

/**
 * Schritte des Ablaufs mit Linie: Jede Nummer steht in einem Kreis, eine dünne Linie verbindet
 * die Kreise. Beim Scrollen zeichnet sich die Linie von oben nach unten (scaleY, an den Scroll
 * gekoppelt), und jeder Kreis füllt sich gelb, sobald die Linie ihn erreicht (scale der Füllung).
 * Zurückscrollen nimmt es zurück. Ohne JS und bei Reduced Motion: alles fertig gezeichnet.
 */
export function ProcessSteps({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = el.querySelectorAll("[data-step-line]");
      const fills = el.querySelectorAll("[data-step-fill]");
      gsap.set(lines, { scaleY: 0 });
      gsap.set(fills, { scale: 0 });
      const fill = { scale: 1, duration: 0.15, ease: easeFromToken("--ease-out") };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: true },
      });
      tl.to(fills[0] ?? [], fill);
      lines.forEach((line, i) => {
        tl.to(line, { scaleY: 1, duration: 1, ease: "none" });
        tl.to(fills[i + 1] ?? [], fill);
      });
      return () => tl.scrollTrigger?.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <ol ref={root} className="flex flex-col gap-12 md:gap-16">
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          className="relative grid grid-cols-[var(--step-dot-size)_1fr] gap-x-5 md:gap-x-8"
        >
          {/* Linie zum nächsten Kreis: von der Unterkante dieses Kreises über den Abstand */}
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              data-step-line
              className="absolute top-(--step-dot-size) -bottom-12 left-[calc(var(--step-dot-size)/2)] w-(--rule-width) origin-top -translate-x-1/2 bg-text md:-bottom-16"
            />
          )}
          <span
            aria-hidden="true"
            className="relative grid size-(--step-dot-size) place-items-center rounded-full border border-text text-small font-bold tabular-nums"
          >
            <span data-step-fill className="absolute inset-0 rounded-full bg-accent" />
            <span className="relative">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <div className="flex flex-col gap-3 pt-2">
            <h3 className="text-h2 font-bold text-balance">{step.title}</h3>
            <p className="max-w-prose text-lead text-text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
