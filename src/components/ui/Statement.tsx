"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

type StatementProps = {
  /** Für Screenreader: was der Satz ist, z. B. „Unsere Vision“ */
  label: string;
  /** Feste Zeilen */
  lines: readonly string[];
};

/**
 * Leitsatz als Riesenzeile: Die Wörter stehen blass da und füllen sich nacheinander mit Tinte,
 * während man durch den Satz scrollt (an den Scroll gekoppelt, nur opacity).
 * Ohne JS und bei Reduced Motion: voll lesbar.
 */
export function Statement({ label, lines }: StatementProps) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: readNumberToken("--statement-dim", 0.16) },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <p
      ref={root}
      className="font-display text-(length:--text-statement) leading-(--text-statement--line-height) font-bold tracking-(--text-statement--letter-spacing)"
    >
      <span className="sr-only">{label}: </span>
      {lines.map((line) => (
        <span key={line} className="block">
          {line.split(" ").map((word, i) => (
            <span key={`${word}-${i}`}>
              <span data-word className="inline-block">
                {word}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
