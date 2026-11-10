import Link from "next/link";
import type { CSSProperties } from "react";
import { Heading } from "@/components/ui/Heading";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";

const { flavors: content } = home;
const price = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

/**
 * Sektion 3. Desktop: Sektion ist mehrere Bildschirme hoch, die Sorten fahren horizontal durch
 * (gesteuert in HomeScroll). Mobil: Wisch mit Scroll-Snap. Reduced Motion: normale Liste.
 */
export function Flavors() {
  return (
    <section
      id={content.id}
      data-scene="flavors"
      style={{ "--flavor-count": flavors.length } as CSSProperties}
      className="relative motion-safe:md:h-[calc((var(--flavor-count)+1)*100dvh)]"
    >
      <div className="flex flex-col gap-stack py-section motion-safe:md:sticky motion-safe:md:top-0 motion-safe:md:h-dvh motion-safe:md:justify-center motion-safe:md:overflow-hidden motion-safe:md:py-0">
        <div data-overlap className="flex flex-col gap-4 px-gutter md:w-1/2">
          <Heading level={2}>{content.heading}</Heading>
          <p className="max-w-prose text-lead text-text-muted">{content.intro}</p>
        </div>

        <div className="md:w-1/2 md:overflow-visible">
          <ul
            data-flavor-track
            className="flex snap-x snap-mandatory scroll-px-gutter [scrollbar-width:none] gap-4 overflow-x-auto px-gutter pb-4 motion-reduce:flex-col motion-reduce:overflow-visible md:snap-none md:overflow-visible"
          >
            {flavors.map((flavor) => (
              <li
                key={flavor.slug}
                data-flavor={flavor.slug}
                className="w-[78%] shrink-0 snap-start motion-reduce:w-full md:w-[55%]"
              >
                <Link
                  href={`/shop/${flavor.slug}`}
                  style={{ backgroundColor: `var(${flavor.colorToken})` }}
                  className="flex aspect-[4/5] flex-col justify-between rounded-lg p-6 text-on-flavor transition-[scale] duration-(--dur-fast) ease-out active:scale-(--press-scale) motion-reduce:aspect-auto motion-reduce:gap-8"
                >
                  <span className="text-small font-medium">{flavor.taste}</span>
                  <span className="flex flex-col gap-2">
                    <span className="text-h2 font-bold text-balance">{flavor.name}</span>
                    <span className="flex items-baseline justify-between gap-4 text-body">
                      <span>
                        {price.format(flavor.price)} · {flavor.volume} ml
                      </span>
                      <span className="font-medium underline underline-offset-4">
                        {content.linkLabel}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-gutter">
          <Link
            href="/shop"
            className="text-body font-medium underline decoration-border underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
          >
            {content.allLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
