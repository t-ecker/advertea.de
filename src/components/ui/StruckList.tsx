"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

type StruckListProps = {
  /** Für Screenreader vor der Liste, z. B. „Ausgeschlossen:“ */
  label: string;
  items: readonly string[];
};

/**
 * Große Wörter, die durchgestrichen sind (ausgeschlossene Branchen). Beim Reinscrollen kommen die
 * Wörter von unten, dann zieht sich der Strich einmal durch jedes Wort (scaleX).
 * Ohne JS und bei Reduced Motion: sofort durchgestrichen.
 */
export function StruckList({ label, items }: StruckListProps) {
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const slow = readDurationToken("--dur-slow", 0.9);
      const stagger = readDurationToken("--stagger", 0.06) * 2;
      const ease = easeFromToken("--ease-out");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      tl.fromTo(
        el.querySelectorAll("[data-struck-word]"),
        { y: readNumberToken("--reveal-y", 28), opacity: 0 },
        { y: 0, opacity: 1, duration: slow, ease, stagger },
      ).fromTo(
        el.querySelectorAll("[data-struck-line]"),
        { scaleX: 0 },
        { scaleX: 1, duration: slow, ease: easeFromToken("--ease-in-out"), stagger },
        slow * 0.5,
      );
      return () => tl.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <ul ref={root} className="flex flex-col items-start gap-2">
      {items.map((item) => (
        <li key={item} data-struck-word className="relative">
          <span className="sr-only">{label} </span>
          <span className="font-display text-(length:--text-statement) leading-(--text-statement--line-height) font-bold tracking-(--text-statement--letter-spacing) text-text-muted">
            {item}
          </span>
          <span
            data-struck-line
            aria-hidden="true"
            className="absolute -inset-x-2 top-(--strike-top) h-(--strike-weight) origin-left bg-text text-(length:--text-statement)"
          />
        </li>
      ))}
    </ul>
  );
}
