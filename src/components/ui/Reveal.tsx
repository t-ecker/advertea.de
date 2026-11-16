"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = ComponentPropsWithoutRef<"div">;

/**
 * Reveal beim Reinscrollen wie auf der Startseite: von unten (y) und opacity, --ease-out, einmal,
 * gestaffelt mit --stagger. Kinder mit `data-reveal` kommen nacheinander; gibt es keine, kommt der
 * Block als Ganzes. Linien mit `data-rule` (<Rule>) zeichnen sich dazu von links.
 * Ohne JavaScript ist alles sichtbar. Was beim Laden schon im Bild steht, bleibt stehen (kein
 * Aufblitzen nach dem Hydrieren). Reduced Motion: keine Bewegung.
 */
export function Reveal({ children, ...rest }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const marked = el.querySelectorAll("[data-reveal]");
      const targets = marked.length ? marked : el;
      const rules = el.querySelectorAll("[data-rule]");
      if (rules.length) {
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: readDurationToken("--dur-rule", 1),
            ease: easeFromToken("--ease-out"),
            stagger: readDurationToken("--stagger", 0.06) * 2,
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      }
      gsap.fromTo(
        targets,
        { y: readNumberToken("--reveal-y", 28), opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: readDurationToken("--dur-slow", 0.9),
          ease: easeFromToken("--ease-out"),
          stagger: readDurationToken("--stagger", 0.06),
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} {...rest}>
      {children}
    </div>
  );
}
