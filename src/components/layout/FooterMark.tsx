"use client";

import { gsap } from "gsap";
import { useEffect, useRef, type CSSProperties } from "react";
import { flavors } from "@/content/flavors";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken } from "@/lib/tokens";

/**
 * Schriftzug „ADVERTEA“ über die volle Breite oben im Footer, unten leicht angeschnitten.
 * Die Buchstaben steigen beim Hereinkommen einmal nacheinander auf.
 * Mit Maus: ein Buchstabe hebt sich beim Überfahren und nimmt eine Sortenfarbe an.
 * Reduced Motion: steht fertig da, ohne Aufsteigen und ohne Anheben.
 *
 * Start über IntersectionObserver statt ScrollTrigger: Der Footer bleibt beim Seitenwechsel
 * stehen, ein ScrollTrigger behielte die Position der alten Seite. Wird die neue Seite kürzer
 * (oder ändert sich die Höhe durch Bilder), läge der Start hinter dem Seitenende und die
 * Buchstaben blieben unsichtbar. Der Observer hängt am Element selbst und kennt das Problem nicht.
 */
export function FooterMark({ text, className }: { text: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const letters = el.querySelectorAll("[data-mark-letter]");
      gsap.set(letters, { yPercent: 100 });
      // Einmal beim Hereinkommen (auch wenn er beim Laden schon im Bild steht, kurze Seiten)
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer.disconnect();
          gsap.to(letters, {
            yPercent: 0,
            duration: readDurationToken("--dur-slow", 0.9),
            ease: easeFromToken("--ease-out"),
            stagger: readDurationToken("--stagger", 0.06),
          });
        },
        // Wie zuvor „top 92%“: startet, wenn die Oberkante 8 % über dem unteren Rand steht
        { rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(el);
      return () => observer.disconnect();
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
