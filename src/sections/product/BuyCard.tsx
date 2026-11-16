"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { figureClass } from "@/components/ui/Stat";
import type { Flavor } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { MAX_QUANTITY, product } from "@/content/shop";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const { card } = product;

/**
 * Kauf-Card der Produktseite (die einzige gewollte Card, CLAUDE.md): Sorte, Preis, Menge,
 * „In den Warenkorb“. Der Preis ohne Werbung steht durchgestrichen daneben; der Strich zeichnet
 * sich einmal (scale). Nach dem Hinzufügen verschwinden Mengenauswahl und Hinweis, der Button wird
 * zu „Warenkorb ansehen“.
 */
export function BuyCard({ flavor }: { flavor: Flavor }) {
  const add = useCart((state) => state.add);
  const inCart = useCart((state) => state.items[flavor.slug] ?? 0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const price = formatPrice(flavor.price);
  const room = Math.max(MAX_QUANTITY - inCart, 0);

  const onAdd = () => {
    add(flavor.slug, Math.min(quantity, room));
    setQuantity(1);
    setJustAdded(true);
  };

  return (
    <div className="flex w-full max-w-(--buy-card-width) flex-col gap-6 rounded-lg bg-surface p-6 shadow-sm motion-safe:animate-rise md:p-8">
      <div className="flex flex-col gap-2">
        <Heading level={1} size="h2">
          {flavor.name}
        </Heading>
        <p className="flex items-center gap-2 text-body text-text-muted">
          <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-(--flavor)" />
          {flavor.taste}
        </p>
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-6">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="sr-only">{card.price.label(price, card.price.withoutAds)}</span>
          <span aria-hidden="true" className={figureClass}>
            {price}
          </span>
          <span aria-hidden="true" className="text-small text-text-muted">
            {card.price.instead}{" "}
            <span className="relative inline-block font-medium text-text tabular-nums">
              {card.price.withoutAds}
              <span className="absolute inset-x-0 top-1/2 h-(--rule-width) origin-left -rotate-6 bg-(--flavor) motion-safe:animate-strike" />
            </span>{" "}
            {card.price.suffix}
          </span>
        </p>
        <p className="text-small text-text-muted">
          {card.meta(flavor.volume, formatPrice(flavor.price / (flavor.volume / 1000)))}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Nach dem Hinzufügen bleibt nur der Button, er wird zu „Warenkorb ansehen“ */}
        {!justAdded && (
          <QuantityStepper
            value={Math.min(quantity, Math.max(room, 1))}
            onChange={setQuantity}
            max={Math.max(room, 1)}
            labels={card.quantity}
          />
        )}
        {justAdded ? (
          <Button href={card.viewCart.href} className="flex-1 whitespace-nowrap">
            <span key="view" className="inline-flex items-center gap-2 motion-safe:animate-rise">
              {card.viewCart.label}
              <ArrowIcon />
            </span>
          </Button>
        ) : (
          <Button onClick={onAdd} disabled={room === 0} className="flex-1 whitespace-nowrap">
            {card.add}
            <ArrowIcon />
          </Button>
        )}
      </div>

      {/* Bestätigung nur für Screenreader, sichtbar bleibt allein der Button */}
      <p aria-live="polite" className="sr-only">
        {justAdded ? card.added : ""}
      </p>
      {!justAdded && (
        <p className="text-small text-text-muted">
          {card.saved(formatPrice(pricing.saving * quantity))}
        </p>
      )}
    </div>
  );
}
