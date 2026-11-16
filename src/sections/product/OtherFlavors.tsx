"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { setCursorColor } from "@/components/ui/Cursor";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors, type Flavor } from "@/content/flavors";
import { product } from "@/content/shop";

/**
 * Andere Sorten am Ende der Produktseite: „Oder lieber“ als leise Einleitung, danach je Sorte eine
 * Riesenzeile mit ihrem Namen (wie die Bühne oben, auf die Zeilenbreite gesetzt). Rechts lugt die
 * Flasche oben aus der Zeile. Mit Maus füllt sich die Zeile von unten mit der Sortenfarbe, die
 * Flasche steigt heraus, der Cursor nimmt die Farbe an. Keine Kästen, keine Linien.
 * Touch: Flasche lugt immer. Reduced Motion: Wechsel ohne Bewegung.
 */
export function OtherFlavors({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);

  return (
    <Section flush className="pt-section pb-section">
      <Reveal className="flex flex-col gap-4">
        <h2 data-reveal className="text-lead text-text-muted">
          {product.others.label}
        </h2>
        <ul className="flex flex-col">
          {others.map((other) => (
            <li key={other.slug} data-reveal>
              <Link
                href={`/shop/${other.slug}`}
                onPointerEnter={() => setCursorColor(other.colorToken)}
                onPointerLeave={() => setCursorColor(flavor.colorToken)}
                className="group @container relative block overflow-hidden rounded-lg"
                style={
                  {
                    "--other": `var(${other.colorToken})`,
                    "--chars": other.name.length,
                  } as CSSProperties
                }
              >
                {/* Sortenfarbe füllt die Zeile von unten (nur transform) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-(--other) transition-transform duration-(--dur-base) ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                />
                <span className="relative flex items-center px-3 py-[calc(var(--other-size)*var(--other-pad))] [--other-size:calc(100cqw*var(--other-name-share)/(var(--chars)*var(--giant-char-width)))] md:px-6">
                  <span className="font-display text-(length:--other-size) leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) whitespace-nowrap">
                    {other.name}
                  </span>
                  <BottleStill
                    kind="front"
                    slug={other.slug}
                    alt=""
                    sizes="(min-width: 48rem) 16rem, 30vw"
                    className="absolute right-[calc((100cqw*(1-var(--other-name-share))-var(--other-size)*var(--other-bottle-scale)/3)/2)] bottom-0 h-[calc(var(--other-size)*var(--other-bottle-scale))] translate-y-(--other-peek) transition-transform duration-(--dur-base) ease-out group-hover:translate-y-(--other-peek-hover) group-focus-visible:translate-y-(--other-peek-hover) motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
