"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

/** Erste Zahl im Text, deutsches Format („0,99“, „100.000“, „43,1“) */
const NUMBER = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/;

/**
 * Kennzahl, die einmal hochzählt, wenn sie ins Bild kommt (--dur-count, --ease-out). Nimmt die
 * erste Zahl im Text, behält Nachkommastellen, Tausenderpunkte und alles drumherum („0,75 €“,
 * „ab 5.000“). Breite bleibt stabil durch tabular-nums der Kennzahl.
 * Ohne JS, bei Reduced Motion und wenn die Zahl beim Laden schon im Bild steht: Endwert sofort.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(NUMBER);
    if (!el || !match || match.index === undefined) return;
    const raw = match[0];
    const decimals = raw.split(",")[1]?.length ?? 0;
    const grouped = raw.includes(".");
    const target = Number.parseFloat(raw.replaceAll(".", "").replace(",", "."));
    const before = value.slice(0, match.index);
    const after = value.slice(match.index + raw.length);
    const format = (n: number) =>
      before +
      n.toLocaleString("de-DE", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      }) +
      after;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const state = { n: 0 };
      el.textContent = format(0);
      const tween = gsap.to(state, {
        n: target,
        duration: readDurationToken("--dur-count", 1.2),
        ease: easeFromToken("--ease-out"),
        onUpdate: () => {
          el.textContent = format(state.n);
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
      return () => {
        tween.kill();
        el.textContent = value;
      };
    });
    return () => mm.revert();
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
