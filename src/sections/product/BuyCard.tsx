"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon, CheckIcon } from "@/components/ui/Icons";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { figureClass } from "@/components/ui/Stat";
import type { Flavor } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { MAX_QUANTITY, product } from "@/content/shop";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { readDurationToken } from "@/lib/tokens";
import { suggestionFor, type Suggestion } from "@/lib/upsell";
import { UpsellSheet, markUpsellSeen, upsellSeen } from "./UpsellSheet";

const { card } = product;

/**
 * Kauf-Card der Produktseite (die einzige gewollte Card, CLAUDE.md): Sorte, Preis, Menge,
 * „In den Warenkorb“. Der Preis ohne Werbung steht durchgestrichen daneben; der Strich zeichnet
 * sich einmal (scale). Nach dem Hinzufügen bestätigt die Card kurz und bietet den Warenkorb an.
 * Gibt es ein passendes Paket, öffnet sich einmal pro Sorte und Besuch ein Sheet (UpsellSheet).
 */
export function BuyCard({ flavor }: { flavor: Flavor }) {
  const add = useCart((state) => state.add);
  const inCart = useCart((state) => state.items[flavor.slug] ?? 0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  // Paket-Vorschlag nach dem Hinzufügen (einmal pro Sorte und Besuch)
  const [offer, setOffer] = useState<Suggestion | null>(null);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const price = formatPrice(flavor.price);
  const room = Math.max(MAX_QUANTITY - inCart, 0);

  const onAdd = () => {
    add(flavor.slug, Math.min(quantity, room));
    setQuantity(1);
    if (!upsellSeen(flavor.slug)) {
      const suggestion = suggestionFor(useCart.getState().items, flavor.slug);
      if (suggestion) {
        markUpsellSeen(flavor.slug);
        setOffer(suggestion);
      }
    }
    setJustAdded(true);
    window.clearTimeout(timer.current);
    // Bestätigung bleibt so lange stehen wie ein großer Übergang mal vier
    timer.current = window.setTimeout(
      () => setJustAdded(false),
      readDurationToken("--dur-slow", 0.9) * 4000,
    );
  };

  return (
    <>
      <UpsellSheet flavor={flavor} suggestion={offer} onClose={() => setOffer(null)} />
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
          <p className="text-small text-text-muted">{card.meta(flavor.volume)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={Math.min(quantity, Math.max(room, 1))}
            onChange={setQuantity}
            max={Math.max(room, 1)}
            labels={card.quantity}
          />
          <Button onClick={onAdd} disabled={room === 0} className="flex-1 whitespace-nowrap">
            {card.add}
            <ArrowIcon />
          </Button>
        </div>

        <div aria-live="polite" className="flex min-h-11 flex-col justify-center">
          {justAdded ? (
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body font-medium motion-safe:animate-rise">
              <span className="grid size-6 place-items-center rounded-full bg-(--flavor) text-on-flavor motion-safe:animate-pop">
                <CheckIcon className="size-4" />
              </span>
              {card.added}
              <Link
                href={card.toCart.href}
                className="underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {card.toCart.label}
              </Link>
            </p>
          ) : (
            <p className="text-small text-text-muted">
              {card.saved(formatPrice(pricing.saving * quantity))}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
