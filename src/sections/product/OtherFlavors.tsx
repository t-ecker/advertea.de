"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { setCursorColor } from "@/components/ui/Cursor";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors, type Flavor } from "@/content/flavors";
import { product } from "@/content/shop";

/**
 * „Noch nicht deins?“ am Ende der Produktseite: keine Headline, nur eine kleine Zeile, darunter
 * zwei Farbfelder in den Etikettfarben der anderen Sorten. Jedes Feld trägt die Flasche groß und
 * den Sortennamen, das ganze Feld ist der Link. Die Flaschen schweben und neigen sich beim Scrollen
 * gegeneinander (FloatingBottle). Mit Maus hebt sich die Flasche, der Pfeil rückt vor, der Cursor
 * nimmt die Sortenfarbe an. Reduced Motion: alles steht, Hover ohne Bewegung.
 */
export function OtherFlavors({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);

  return (
    <Section flush className="pt-section pb-section" data-other-flavors>
      <Reveal className="flex flex-col gap-6">
        <h2 data-reveal className="text-body font-medium text-text-muted">
          {product.others.label}
        </h2>
        <ul className="grid grid-cols-2 gap-3 md:gap-gutter">
          {others.map((other, i) => (
            <li key={other.slug} data-reveal>
              <Link
                href={`/shop/${other.slug}`}
                onPointerEnter={() => setCursorColor(other.colorToken)}
                onPointerLeave={() => setCursorColor(flavor.colorToken)}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-(--other) text-on-flavor"
                style={{ "--other": `var(${other.colorToken})` } as CSSProperties}
              >
                <span className="flex justify-center px-4 pt-10 pb-6 md:pt-16 md:pb-10">
                  <FloatingBottle
                    trigger="[data-other-flavors]"
                    mirror={i % 2 === 1}
                    phase={i / others.length}
                  >
                    <BottleStill
                      kind="front"
                      slug={other.slug}
                      alt=""
                      sizes="(min-width: 48rem) 24rem, 40vw"
                      className="h-(--other-bottle-height) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)"
                    />
                  </FloatingBottle>
                </span>
                <span className="mt-auto flex items-end justify-between gap-3 p-4 md:p-8">
                  <span className="text-body font-bold text-balance md:text-h3">{other.name}</span>
                  <ArrowIcon className="size-5 shrink-0 transition-transform duration-(--dur-fast) ease-out motion-safe:group-hover:translate-x-1 md:size-6" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
