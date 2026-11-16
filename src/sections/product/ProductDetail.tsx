import type { CSSProperties } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Flavor } from "@/content/flavors";
import { product } from "@/content/shop";
import { BuyCard } from "./BuyCard";
import { OtherFlavors } from "./OtherFlavors";
import { ProductStage } from "./ProductStage";

/**
 * Nährwerte pro Flasche: drei große Zahlen untereinander, Einheit und Bezeichnung daneben.
 * Darüber „Pro Flasche“ mit der Füllmenge. Die Zahlen zählen beim Hereinkommen hoch (CountUp),
 * ein Strich in Sortenfarbe trägt den Block. Keine Linien, keine Tabelle.
 */
function Nutrition({ flavor }: { flavor: Flavor }) {
  const { nutrition } = product;
  const rows = [
    { key: "kcal", value: flavor.nutrition.kcal, unit: nutrition.kcal, label: "" },
    { key: "sugar", value: flavor.nutrition.sugar, unit: nutrition.gram, label: nutrition.sugar },
    {
      key: "caffeine",
      value: flavor.nutrition.caffeine,
      unit: nutrition.milligram,
      label: nutrition.caffeine,
    },
  ];
  return (
    <Reveal className="flex flex-col gap-6 border-l-(length:--rule-width) border-(--flavor) pl-6">
      <p data-reveal className="text-small font-medium text-text-muted">
        {nutrition.heading(flavor.volume)}
      </p>
      <dl className="flex flex-col gap-3">
        {rows.map((row) => (
          <div key={row.key} data-reveal className="flex items-baseline gap-3">
            <dt className="order-last text-lead text-text-muted">
              {row.unit}
              {row.label && <span className="text-text"> {row.label}</span>}
            </dt>
            <dd className="font-display text-(length:--text-nutrition) leading-none font-bold tracking-(--text-h1--letter-spacing) tabular-nums">
              <CountUp value={row.value.toLocaleString("de-DE")} />
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/**
 * Produktseite (docs/aufbau.md): links die große Flasche als Standbild vor dem Sortennamen,
 * rechts die Kauf-Card, darunter die Nährwerte pro Flasche.
 * Danach ein Foto der Sorte im Alltag und die anderen Sorten (OtherFlavors).
 * Die Etikettfarbe der Sorte ist der Akzent der Seite (--flavor) und die Cursorfarbe (Cursor.tsx).
 */
export function ProductDetail({ flavor }: { flavor: Flavor }) {
  const photo = product.photos[flavor.slug];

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
          </div>
        </div>
      </section>

      {photo && (
        // Abstand oben, damit die Sortenform hinter der großen Flasche frei ausläuft
        <Section flush className="pt-section pb-section">
          <Reveal className="grid items-end gap-stack md:grid-cols-12 md:gap-x-gutter">
            {/* Foto rechts, Satz rechtsbündig direkt links daneben (mobil: Foto oben, rechtsbündig) */}
            <Parallax className="w-(--moment-photo-width) justify-self-end rounded-lg bg-photo-placeholder md:col-span-5 md:col-start-8 md:row-start-1 md:w-auto md:justify-self-stretch">
              <Photo image={photo} sizes="(min-width: 48rem) 40vw, 80vw" />
            </Parallax>
            <p className="text-h2 font-bold text-balance md:col-span-6 md:col-start-2 md:row-start-1 md:text-right">
              {product.moments[flavor.slug]}
            </p>
          </Reveal>
        </Section>
      )}

      <OtherFlavors flavor={flavor} />
    </div>
  );
}
