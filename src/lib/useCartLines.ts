"use client";

import { bundleKey, bundles, bottlesIn, tierFor } from "@/content/bundles";
import { flavors } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { MAX_BUNDLES, MAX_QUANTITY } from "@/content/shop";
import { useCart } from "./cart";

/** Eine Zeile im Warenkorb: eine Sorte (Flaschen) oder ein Kombi-Paket */
export type CartLine = {
  key: string;
  kind: "flavor" | "bundle";
  name: string;
  href: string;
  /** Sorten für das Bild (eine Sorte oder die Sorten im Paket) */
  slugs: readonly string[];
  quantity: number;
  max: number;
  unitPrice: number;
  /** Einzelpreis ohne Mengenrabatt (nur gesetzt, wenn der Rabatt greift) */
  regularPrice?: number;
  /** Stufe des Mengenrabatts in Flaschen (6, 12, 24), wenn er greift */
  tierSize?: number;
  /** Flaschen pro Stück (1 bei einer Sorte) */
  bottlesEach: number;
  total: number;
};

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * Zeilen und Summen des Warenkorbs: erst die Sorten, dann die Pakete. Greift der Mengenrabatt
 * (ab 6, 12, 24 Einzelflaschen, content/bundles.ts), rechnen die Sorten-Zeilen direkt mit dem
 * Pack-Preis pro Flasche.
 */
export function useCartLines() {
  const items = useCart((state) => state.items);

  const flavorLines: CartLine[] = flavors.map((flavor) => ({
    key: flavor.slug,
    kind: "flavor",
    name: flavor.name,
    href: `/shop/${flavor.slug}`,
    slugs: [flavor.slug],
    quantity: items[flavor.slug] ?? 0,
    max: MAX_QUANTITY,
    unitPrice: flavor.price,
    bottlesEach: 1,
    total: 0,
  }));
  const bundleLines: CartLine[] = bundles.map((bundle) => ({
    key: bundleKey(bundle.id),
    kind: "bundle",
    name: bundle.name,
    href: "/shop#pakete",
    slugs: bundle.contents.map((item) => item.slug),
    quantity: items[bundleKey(bundle.id)] ?? 0,
    max: MAX_BUNDLES,
    unitPrice: bundle.price,
    bottlesEach: bottlesIn(bundle),
    total: 0,
  }));

  // Mengenrabatt: Einzelflaschen kosten so viel wie im passenden Pack, direkt in der Zeile
  const loose = flavorLines.reduce((sum, line) => sum + line.quantity, 0);
  const tier = tierFor(loose);
  const discounted = (line: CartLine): CartLine =>
    tier && line.kind === "flavor"
      ? {
          ...line,
          unitPrice: tier.price / tier.size,
          regularPrice: line.unitPrice,
          tierSize: tier.size,
        }
      : line;

  const lines = [...flavorLines, ...bundleLines]
    .filter((line) => line.quantity > 0)
    .map(discounted)
    .map((line) => ({ ...line, total: round(line.unitPrice * line.quantity) }));

  /** Flaschen insgesamt (Pfand, Ersparnis) */
  const count = lines.reduce((sum, line) => sum + line.quantity * line.bottlesEach, 0);
  const subtotal = round(lines.reduce((sum, line) => sum + line.total, 0));
  /** Was der Mengenrabatt spart (steckt schon in den Zeilen und in subtotal) */
  const discount = round(
    lines.reduce(
      (sum, line) => sum + (line.regularPrice ? line.regularPrice * line.quantity - line.total : 0),
      0,
    ),
  );
  const deposit = round(count * pricing.deposit);
  const withoutAds = round(count * pricing.withoutAds);

  return {
    lines,
    count,
    subtotal,
    discount,
    tier,
    deposit,
    total: round(subtotal + deposit),
    /** Ersparnis gegenüber dem Preis ohne Werbung (inklusive Paket- und Mengenrabatt) */
    saved: round(withoutAds - subtotal),
    /** Was die Flaschen ohne Werbung kosten würden */
    withoutAds,
  };
}
