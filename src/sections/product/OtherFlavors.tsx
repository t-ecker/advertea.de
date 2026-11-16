"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { setCursorColor } from "@/components/ui/Cursor";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors, type Flavor } from "@/content/flavors";
import { product } from "@/content/shop";
import { formatPrice } from "@/lib/format";

/**
 * „Noch nicht deins?“ am Ende der Produktseite: Überschrift zentriert, darunter die zwei anderen
 * Sorten groß nebeneinander, ohne Trennlinien. Hinter jeder Flasche eine runde Fläche in ihrer Etikettfarbe. Die Flaschen schweben
 * und neigen sich beim Scrollen gegeneinander (FloatingBottle). Mit Maus hebt sich die Flasche,
 * die Fläche wächst leicht, der Cursor nimmt die Sortenfarbe an.
 * Reduced Motion: alles steht, Hover ohne Bewegung.
 */
export function OtherFlavors({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);
  return (
    <Section flush className="pt-section pb-section" data-other-flavors>
      <Reveal className="flex flex-col gap-stack">
        {/* Zentriert über den Flaschen: setzt sich vom linksbündigen Satz zum Foto davor ab */}
        <div className="flex flex-col items-center gap-4 text-center">
          <Heading level={2} data-reveal>
            <Lines lines={product.others.heading} />
          </Heading>
          <p data-reveal className="text-lead text-text-muted">
            {product.others.lead}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-gutter">
          {others.map((other, i) => (
            <li key={other.slug} data-reveal>
              <Link
                href={`/shop/${other.slug}`}
                onPointerEnter={() => setCursorColor(other.colorToken)}
                onPointerLeave={() => setCursorColor(flavor.colorToken)}
                className="group flex flex-col items-center gap-6 text-center"
                style={{ "--other": `var(${other.colorToken})` } as CSSProperties}
              >
                <span className="relative flex w-full justify-center pt-6">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 aspect-square w-(--other-disc-size) -translate-x-1/2 rounded-pill bg-(--other) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:scale-(--other-disc-hover-scale)"
                  />
                  <FloatingBottle
                    trigger="[data-other-flavors]"
                    mirror={i % 2 === 1}
                    phase={i / others.length}
                    className="relative"
                  >
                    <BottleStill
                      kind="front"
                      slug={other.slug}
                      alt=""
                      sizes="(min-width: 48rem) 30rem, 60vw"
                      className="h-(--bottle-shelf-height) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)"
                    />
                  </FloatingBottle>
                </span>
                <span className="flex flex-col items-center gap-1">
                  <span className="text-h3 font-medium text-balance">{other.name}</span>
                  <span className="text-small text-text-muted">{other.taste}</span>
                  <span className="flex items-center gap-2 pt-2 text-body font-bold tabular-nums">
                    {formatPrice(other.price)}
                    <ArrowIcon className="size-5 transition-transform duration-(--dur-fast) ease-out motion-safe:group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
