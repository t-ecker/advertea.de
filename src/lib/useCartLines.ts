"use client";

import { flavors, type Flavor } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { useCart } from "./cart";

export type CartLine = { flavor: Flavor; quantity: number; total: number };

const round = (value: number) => Math.round(value * 100) / 100;

/** Zeilen und Summen des Warenkorbs, in der Reihenfolge der Sorten. */
export function useCartLines() {
  const items = useCart((state) => state.items);
  const lines: CartLine[] = flavors
    .map((flavor) => ({ flavor, quantity: items[flavor.slug] ?? 0 }))
    .filter((line) => line.quantity > 0)
    .map((line) => ({ ...line, total: round(line.flavor.price * line.quantity) }));
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = round(lines.reduce((sum, line) => sum + line.total, 0));
  const deposit = round(count * pricing.deposit);

  return {
    lines,
    count,
    subtotal,
    deposit,
    total: round(subtotal + deposit),
    /** Betrag, den die Werbung auf diesen Flaschen übernimmt */
    saved: round(count * pricing.adPays),
    /** Was die Flaschen ohne Werbung kosten würden */
    withoutAds: round(count * pricing.withoutAds),
  };
}
