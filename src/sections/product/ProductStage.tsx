"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import type { Flavor } from "@/content/flavors";
import { product } from "@/content/shop";
import { cn } from "@/lib/cn";
import { readNumberToken } from "@/lib/tokens";
import { ProductShape } from "./ProductShape";

gsap.registerPlugin(ScrollTrigger);

/** Eine Zeile pro Wort, das „&“ fällt weg (wie in Sektion 3 der Startseite) */
const words = (name: string) => name.split(" ").filter((word) => word !== "&");

/**
 * Bühne der Produktseite: der Sortenname als Riesenzeile, davor die Flasche als Standbild
 * (front-<sorte>, keine Drehung). Beim Laden zieht einmal die Sortenfarbe ins Glas (flavor über
 * front). Desktop: Die Bühne klebt, während rechts Kauf-Card und Fakten scrollen; die zwei Zeilen
 * des Namens schieben sich dabei langsam auseinander (an den Scroll gekoppelt), rechts an der
 * Bühnenkante abgeschnitten, damit sie nicht in die rechte Spalte laufen.
 * Hinter allem liegt die flüssige Sortenform (ProductShape), die Flasche schwebt und neigt sich
 * beim Scrollen leicht (FloatingBottle). Keine Drehung, die gehört der Startseite.
 * Reduced Motion: alles steht.
 */
export function ProductStage({ flavor, className }: { flavor: Flavor; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const lines = words(flavor.name);
  const longest = Math.max(...lines.map((line) => line.length));

  useEffect(() => {
    const el = root.current;
    const trigger = el?.closest("[data-product-top]");
    if (!el || !trigger) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const drift = readNumberToken("--giant-drift", 9);
      const targets = gsap.utils.toArray<HTMLElement>("[data-line]", el);
      const tl = gsap.timeline({
        scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true },
      });
      targets.forEach((line, i) => {
        tl.to(line, { xPercent: i % 2 === 0 ? -drift : drift, ease: "none" }, 0);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={root}
      className={cn(
        "@container relative flex items-center justify-center pt-page-top md:sticky md:top-0 md:h-svh md:pt-0",
        className,
      )}
      style={{ "--chars": longest } as CSSProperties}
    >
      <div className="absolute top-[calc(50%+var(--spacing-page-top)/2)] left-1/2 -translate-1/2 md:top-1/2">
        <ProductShape
          flavor={flavor}
          className="motion-safe:animate-unveil motion-safe:[animation-delay:var(--dur-slow)]"
        />
      </div>
      {/* Rechts an der Bühnenkante abschneiden: Die Zeilen schieben sich beim Scrollen
          auseinander und dürfen nicht in Kauf-Card und Läden laufen. Links und oben/unten frei */}
      <div className="pointer-events-none absolute inset-0 md:[clip-path:inset(-100%_0_-100%_-100vw)]">
        <p
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(50%+var(--spacing-page-top)/2)] -translate-y-1/2 font-display text-[length:calc(100cqw/(var(--chars)*var(--giant-char-width)))] leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) select-none motion-safe:animate-rise md:top-1/2"
        >
          {lines.map((line, i) => (
            <span key={line} data-line className={cn("block", i % 2 === 1 && "text-right")}>
              {line}
            </span>
          ))}
        </p>
      </div>
      <FloatingBottle trigger="[data-product-top]" className="relative">
        <BottleStill
          kind="front"
          overlayKind={flavor.stageStill === "flavor" ? "flavor" : undefined}
          slug={flavor.slug}
          alt={product.bottleAlt(flavor.name)}
          sizes="(min-width: 48rem) 48rem, 34rem"
          priority
          className="h-(--bottle-hero-height) motion-safe:animate-rise"
        />
      </FloatingBottle>
    </div>
  );
}
