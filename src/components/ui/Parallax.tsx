"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readNumberToken } from "@/lib/tokens";
import { AiBadge } from "./AiBadge";
import { TiltCard, TiltDepth } from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

type ParallaxProps = {
  children: ReactNode;
  /** Faktor auf --parallax-shift (z. B. 0,5 für halben Weg, negativ für Gegenrichtung) */
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Foto oder Video mit leichtem Parallax: Der Inhalt ist etwas größer als sein Rahmen und gleitet
 * beim Durchscrollen von oben nach unten durch (an den Scroll gekoppelt, nur transform).
 * Der Rahmen schneidet ab, Radius und Seitenverhältnis setzt die Seite über className.
 * Reduced Motion und ohne JS: Inhalt steht, ohne Vergrößerung.
 * Dazu Sammelkarten-Effekt mit der Maus (TiltCard): Rahmen kippt, Foto gleitet gegenläufig.
 * KI-Badge: Der Inhalt ist größer als der Rahmen, ein Badge im Foto würde abgeschnitten. Hat der
 * Inhalt eins, blendet Parallax es aus und zeigt es fest im Rahmen. Ohne JS bleibt es im Foto.
 */
export function Parallax({ children, speed = 1, className, style }: ParallaxProps) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [aiBadge, setAiBadge] = useState(false);

  useEffect(() => {
    // Nach dem Laden prüfen, ob ein Foto darin ein KI-Badge trägt (DOM lesen, kein Render-Wert)
    setAiBadge(inner.current?.querySelector("[data-ai-badge]") !== null);
  }, []);

  useEffect(() => {
    const el = frame.current;
    const content = inner.current;
    if (!el || !content) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const shift = readNumberToken("--parallax-shift", 9) * speed;
      gsap.set(content, { scale: 1 + (Math.abs(shift) * 2) / 100 });
      gsap.fromTo(
        content,
        { yPercent: -shift },
        {
          yPercent: shift,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [speed]);

  return (
    <TiltCard ref={frame} className={cn("relative overflow-hidden", className)} style={style}>
      <TiltDepth className="size-full">
        <div
          ref={inner}
          className={cn("size-full will-change-transform", aiBadge && "[&_[data-ai-badge]]:hidden")}
        >
          {children}
        </div>
      </TiltDepth>
      {aiBadge && <AiBadge />}
    </TiltCard>
  );
}
