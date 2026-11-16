import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { CountUp } from "@/components/ui/CountUp";
import { Parallax } from "@/components/ui/Parallax";
import { Rule } from "@/components/ui/Rule";
import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { flavors, type Flavor } from "@/content/flavors";
import { product, shop } from "@/content/shop";
import { storesForFlavor } from "@/content/stores";
import { formatPrice } from "@/lib/format";
import { BuyCard } from "./BuyCard";
import { ProductStage } from "./ProductStage";

const textLink =
  "font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70";

function Nutrition({ flavor }: { flavor: Flavor }) {
  const { nutrition } = product;
  const rows = [
    [nutrition.kcal, flavor.nutrition.kcal, ""],
    [nutrition.sugar, flavor.nutrition.sugar, " g"],
    [nutrition.caffeine, flavor.nutrition.caffeine, " mg"],
  ] as const;
  return (
    <Reveal className="flex flex-col gap-4">
      <p data-reveal className="text-small text-text-muted">
        {nutrition.heading}
      </p>
      <dl className="grid grid-cols-3 gap-x-gutter">
        {rows.map(([label, value, unit]) => (
          <div
            key={label}
            data-reveal
            className="relative flex flex-col-reverse justify-end gap-2 pt-4"
          >
            <Rule />
            <dt className="text-small text-text-muted">{label}</dt>
            <dd className={figureClass}>
              <CountUp value={value.toLocaleString("de-DE")} />
              <span className="text-body">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

function Stores({ flavor }: { flavor: Flavor }) {
  const { stores: copy } = product;
  const all = storesForFlavor(flavor.slug);
  const shown = all.slice(0, copy.limit);
  if (shown.length === 0) return null;
  return (
    <Reveal className="flex flex-col gap-6">
      <Heading level={2} size="h3" data-reveal>
        {copy.heading}
      </Heading>
      <ul className="flex flex-col border-b border-border">
        {shown.map((store) => (
          <li
            key={`${store.name}-${store.zip}`}
            data-reveal
            className="flex items-baseline justify-between gap-4 border-t border-border py-3"
          >
            <span className="text-body font-medium">
              {store.name}
              {store.isExample && (
                <span className="ml-2 text-small font-regular text-text-muted">
                  {shop.stores.exampleBadge}
                </span>
              )}
            </span>
            <span className="shrink-0 text-small text-text-muted">{store.city}</span>
          </li>
        ))}
      </ul>
      <p data-reveal className="text-body text-text-muted">
        {all.length > shown.length && `${copy.more(all.length - shown.length)}. `}
        <Link href={copy.all.href} className={textLink}>
          {copy.all.label}
        </Link>
      </p>
    </Reveal>
  );
}

/**
 * Produktseite (docs/aufbau.md): links die große Flasche als Standbild vor dem Sortennamen,
 * rechts die Kauf-Card, darunter Nährwerte, Fakten und die Läden, die die Sorte führen.
 * Danach ein Foto der Sorte im Alltag und die anderen Sorten.
 * Die Etikettfarbe der Sorte ist der Akzent der Seite (--flavor) und die Cursorfarbe (Cursor.tsx).
 */
export function ProductDetail({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);
  const photo = product.photos[flavor.slug];
  const { facts } = product;

  return (
    <div style={{ "--flavor": `var(${flavor.colorToken})` } as CSSProperties}>
      <section data-product-top className="overflow-x-clip px-gutter">
        <div className="mx-auto grid w-full max-w-content gap-x-gutter md:grid-cols-12">
          <ProductStage flavor={flavor} className="md:col-span-7" />

          <div className="relative z-10 flex flex-col gap-section pt-stack pb-section md:col-span-5 md:pt-0">
            <div className="flex flex-col justify-center gap-stack md:min-h-svh md:pt-24">
              <BuyCard flavor={flavor} />
              <p className="max-w-prose text-lead text-text-muted motion-safe:animate-rise">
                {flavor.description}
              </p>
            </div>

            <Nutrition flavor={flavor} />

            <Reveal className="flex flex-col gap-stack">
              <Heading level={2} data-reveal>
                <Lines lines={facts.heading} />
              </Heading>
              <FactList items={facts.items} />
              <p data-reveal className="text-lead text-text-muted">
                {facts.why.text}{" "}
                <Link href={facts.why.link.href} className={textLink}>
                  {facts.why.link.label}
                </Link>
              </p>
            </Reveal>

            <Stores flavor={flavor} />
          </div>
        </div>
      </section>

      {photo && (
        <Section flush className="pb-section">
          <Reveal className="grid items-end gap-stack md:grid-cols-12 md:gap-x-gutter">
            <Parallax className="rounded-lg bg-photo-placeholder md:col-span-7">
              <Photo image={photo} sizes="(min-width: 48rem) 58vw, 100vw" />
            </Parallax>
            <p className="text-h2 font-bold text-balance md:col-span-5">
              {product.moments[flavor.slug]}
            </p>
          </Reveal>
        </Section>
      )}

      <Section flush className="pb-section">
        <Reveal className="grid gap-stack md:grid-cols-[1fr_2fr]">
          <Heading level={2} data-reveal>
            <Lines lines={product.others.heading} />
          </Heading>
          <ul className="flex flex-col border-b border-border">
            {others.map((other) => (
              <li key={other.slug} data-reveal className="border-t border-border">
                <Link
                  href={`/shop/${other.slug}`}
                  className="group flex items-center gap-5 py-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
                >
                  <BottleStill
                    kind="front"
                    slug={other.slug}
                    alt=""
                    sizes="16rem"
                    className="h-(--bottle-row-height) shrink-0 transition-transform duration-(--dur-base) ease-out group-hover:-rotate-[calc(var(--sub-bottle-tilt)*1deg)] motion-reduce:transition-none"
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-h3 font-medium">{other.name}</span>
                    <span className="text-small text-text-muted">{other.taste}</span>
                  </span>
                  <span className="hidden text-body font-bold tabular-nums sm:block">
                    {formatPrice(other.price)}
                  </span>
                  <ArrowIcon className="size-6 transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </div>
  );
}
