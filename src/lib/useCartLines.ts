"use client";

import {
  bundleKey,
  bundles,
  bottlesIn,
  isFreeShippingCode,
  looseTotal,
  packsFor,
  shippingFor,
} from "@/content/bundles";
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
  /** Flaschen pro Stück (1 bei einer Sorte) */
  bottlesEach: number;
  total: number;
};

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * Zeilen und Summen des Warenkorbs: erst die Sorten, dann die Pakete. Die Zeilen rechnen mit dem
 * Einzelpreis. Der Mengenrabatt (volle 6er, 12er, 24er aus allen Einzelflaschen,
 * content/bundles.ts) gilt nicht für einzelne Sorten, sondern für die Packs quer über die Sorten.
 * Deshalb steht er als eigener Abzug unter der Zwischensumme.
 */
export function useCartLines() {
  const items = useCart((state) => state.items);
  const promoCode = useCart((state) => state.promoCode);
  /** Rabattcode eingelöst: kein Versand */
  const freeShipping = isFreeShippingCode(promoCode);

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

  const lines = [...flavorLines, ...bundleLines]
    .filter((line) => line.quantity > 0)
    .map((line) => ({ ...line, total: round(line.unitPrice * line.quantity) }));

  /** Flaschen insgesamt (Pfand, Ersparnis) */
  const count = lines.reduce((sum, line) => sum + line.quantity * line.bottlesEach, 0);
  /** Summe der Zeilen ohne Mengenrabatt */
  const itemsTotal = round(lines.reduce((sum, line) => sum + line.total, 0));

  // Mengenrabatt: Einzelflaschen einzeln gegen volle Packs + Rest
  const loose = flavorLines.reduce((sum, line) => sum + line.quantity, 0);
  const looseRegular = flavorLines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const discount = Math.max(0, round(looseRegular - looseTotal(loose)));
  /** Volle Packs, die der Mengenrabatt zählt (leer unter 6 Flaschen) */
  const packsUsed = packsFor(loose).used;
  /** Was die Waren kosten, Mengenrabatt abgezogen, ohne Pfand */
  const subtotal = round(itemsTotal - discount);
  const deposit = round(count * pricing.deposit);
  /** Versand Standard (Abholen im Laden ist kostenlos, das rechnet der Checkout ab) */
  const shipping = shippingFor(count, freeShipping);
  const withoutAds = round(count * pricing.withoutAds);

  return {
    lines,
    count,
    itemsTotal,
    subtotal,
    discount,
    packsUsed,
    deposit,
    shipping,
    freeShipping,
    /** Einzelflaschen (für den Fortschritt zum nächsten vollen Pack) */
    loose,
    total: round(subtotal + deposit + shipping),
    /** Ersparnis gegenüber dem Preis ohne Werbung (inklusive Paket- und Mengenrabatt) */
    saved: round(withoutAds - subtotal),
    /** Was die Flaschen ohne Werbung kosten würden */
    withoutAds,
  };
}
