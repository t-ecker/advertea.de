"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import { flavors } from "@/content/flavors";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Schriftzug „ADVERTEA“ über die volle Breite oben im Footer, unten leicht angeschnitten.
 * Die Buchstaben steigen beim Hereinkommen einmal nacheinander auf.
 * Mit Maus: ein Buchstabe hebt sich beim Überfahren und nimmt eine Sortenfarbe an.
 * Reduced Motion: steht fertig da, ohne Aufsteigen und ohne Anheben.
 */
export function FooterMark({ text, className }: { text: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Einmal beim Hereinkommen (auch wenn er beim Laden schon im Bild steht, kurze Seiten)
      gsap.fromTo(
        el.querySelectorAll("[data-mark-letter]"),
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: readDurationToken("--dur-slow", 0.9),
          ease: easeFromToken("--ease-out"),
          stagger: readDurationToken("--stagger", 0.06),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={cn(
        "flex h-[calc(var(--text-footer-mark)*var(--text-footer-mark--line-height))] justify-between overflow-hidden px-gutter font-display text-(length:--text-footer-mark) leading-(--text-footer-mark--line-height) font-bold tracking-(--text-footer-mark--letter-spacing) select-none",
        className,
      )}
    >
      {[...text].map((letter, i) => (
        <span
          key={`${letter}-${i}`}
          data-mark-letter
          style={
            {
              "--mark-color": `var(${flavors[i % flavors.length]?.colorToken ?? "--color-text"})`,
            } as CSSProperties
          }
          className="block"
        >
          <span className="block transition-transform duration-(--dur-fast) ease-out motion-safe:hover:-translate-y-[0.06em] motion-safe:hover:text-(--mark-color)">
            {letter}
          </span>
        </span>
      ))}
    </div>
  );
}
