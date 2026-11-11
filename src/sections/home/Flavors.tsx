import Link from "next/link";
import type { CSSProperties } from "react";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";

const { flavors: content } = home;
const price = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

/**
 * Sektion 3. Jede Sorte ist ein Panel in voller Breite. Desktop: Die Sektion hält an, die Panels
 * liegen übereinander. HomeScroll setzt data-active: Der Text wechselt sofort, die Farbfläche
 * blendet über die vorige (die alte verschwindet erst danach). Mobil: Wisch mit Scroll-Snap.
 * Reduced Motion: Panels untereinander.
 */
export function Flavors() {
  return (
    <section
      id={content.id}
      data-scene="flavors"
      style={{ "--flavor-count": flavors.length } as CSSProperties}
      className="relative z-0 motion-safe:md:h-[calc((var(--flavor-count)+var(--flavor-hold))*100dvh)]"
    >
      <div className="relative motion-safe:md:sticky motion-safe:md:top-0 motion-safe:md:h-dvh motion-safe:md:overflow-hidden">
        <h2 className="absolute top-0 left-0 z-10 px-gutter pt-8 text-h3 font-bold">
          {content.heading}
        </h2>

        <ul
          data-flavor-track
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto motion-reduce:flex-col motion-reduce:overflow-visible md:snap-none md:overflow-visible motion-safe:md:grid motion-safe:md:grid-cols-1"
        >
          {flavors.map((flavor, index) => (
            <li
              key={flavor.slug}
              data-flavor={flavor.slug}
              data-active={index === 0 ? "" : undefined}
              className="group grid h-dvh w-full shrink-0 snap-start grid-rows-[45dvh_1fr] md:grid-cols-2 md:grid-rows-1 motion-safe:md:col-start-1 motion-safe:md:row-start-1 motion-safe:md:data-active:z-1"
            >
              <div className="p-gutter pt-20 md:order-2 md:pt-gutter">
                <div
                  className="size-full rounded-lg motion-safe:md:opacity-0 motion-safe:md:transition-opacity motion-safe:md:delay-(--dur-flavor) motion-safe:md:duration-0 motion-safe:md:group-data-active:opacity-100 motion-safe:md:group-data-active:delay-0 motion-safe:md:group-data-active:duration-(--dur-flavor) motion-safe:md:group-data-active:ease-out"
                  style={{ backgroundColor: `var(${flavor.colorToken})` }}
                />
              </div>

              <div className="flex flex-col justify-center gap-5 px-gutter pb-16 md:order-1 md:pb-0 motion-safe:md:invisible motion-safe:md:group-data-active:visible">
                <p className="text-small font-medium text-text-muted">{flavor.taste}</p>
                <h3 className="font-display text-h1 font-bold text-balance">{flavor.name}</h3>
                <p className="max-w-prose text-lead text-text-muted">{flavor.description}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`/shop/${flavor.slug}`}
                    style={{ backgroundColor: `var(${flavor.colorToken})` }}
                    className="inline-flex min-h-12 items-center rounded-pill px-6 text-body font-medium text-on-flavor transition-[scale,opacity] duration-(--dur-fast) ease-out hover:opacity-85 active:scale-(--press-scale)"
                  >
                    {content.linkLabel}
                  </Link>
                  <span className="text-body tabular-nums">
                    {price.format(flavor.price)} · {flavor.volume} ml
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
