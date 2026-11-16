"use client";

import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { Sheet } from "@/components/ui/Sheet";
import type { Flavor } from "@/content/flavors";
import { shop } from "@/content/shop";
import { useCart } from "@/lib/cart";
import type { Suggestion } from "@/lib/upsell";
import { UpsellOffer } from "@/sections/shop/UpsellOffer";

const { upsell: copy } = shop;
const SEEN_KEY = "advertea-upsell-seen";

/** Pop-up höchstens einmal pro Sorte und Besuch (sessionStorage, bleibt im Browser) */
export function upsellSeen(slug: string): boolean {
  try {
    const seen = JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? "[]") as string[];
    return seen.includes(slug);
  } catch {
    return false;
  }
}

export function markUpsellSeen(slug: string) {
  try {
    const seen = JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? "[]") as string[];
    if (!seen.includes(slug)) sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seen, slug]));
  } catch {
    // Ohne Speicher erscheint das Pop-up eben erneut
  }
}

/**
 * Nach „In den Warenkorb“ auf der Produktseite: was jetzt im Warenkorb liegt und der passende
 * Paket-Vorschlag (umwandeln oder aufstocken). Dazu der Weg zum Warenkorb oder weiter einkaufen.
 */
export function UpsellSheet({
  flavor,
  suggestion,
  onClose,
}: {
  flavor: Flavor;
  suggestion: Suggestion | null;
  onClose: () => void;
}) {
  const titleId = useId();
  const inCart = useCart((state) => state.items[flavor.slug] ?? 0);

  return (
    <Sheet
      open={suggestion !== null}
      onClose={onClose}
      labelledBy={titleId}
      closeLabel={copy.sheet.close}
    >
      {suggestion && (
        <>
          <p id={titleId} className="pr-10 text-body font-medium">
            {copy.sheet.inCart(inCart, flavor.name)}
          </p>
          <UpsellOffer suggestion={suggestion} />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={copy.sheet.toCart.href}>
              {copy.sheet.toCart.label}
              <ArrowIcon />
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center text-body font-medium underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {copy.sheet.later}
            </button>
          </div>
        </>
      )}
    </Sheet>
  );
}
