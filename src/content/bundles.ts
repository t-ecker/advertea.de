// Pakete und Mengenrabatt. Der Rabatt geht von unserer Marge ab, nicht von der Werbung:
// Die Rechnung 0,99 € pro Flasche (docs/preisrechnung.md) bleibt gleich.
//
// Mengenrabatt: Einzelflaschen (Sorten egal) werden zu vollen Packs zusammengefasst, erst 24er,
// dann 12er, dann 6er (packs). Nur volle Packs sind günstiger, was übrig bleibt, kostet den
// Einzelpreis: 7 Flaschen = ein 6er + eine einzeln, 18 = ein 12er + ein 6er. Weil größere Packs
// pro Flasche günstiger sind, ist diese Aufteilung immer die billigste.
// Die Packs im Shop legen nur Einzelflaschen in den Warenkorb.
// Sonderpakete (bundles, z. B. Probierpaket) haben einen festen Preis, sind ein eigener Posten
// (Schlüssel `paket-<id>`) und zählen nicht zum Mengenrabatt. Pfand immer pro Flasche.

import { flavors } from "./flavors";
import { pricing } from "./pricing";

export type Bundle = {
  id: string;
  name: string;
  /** Kurz, wofür das Paket gedacht ist */
  note: string;
  contents: readonly { slug: string; quantity: number }[];
  /** Paketpreis ohne Pfand */
  price: number;
};

/** Pack im Shop: so viele Flaschen einer Sorte oder gemischt, Preis = Stufe des Mengenrabatts */
export type Pack = {
  id: string;
  name: string;
  note: string;
  size: number;
  /** Preis für genau size Flaschen ohne Pfand */
  price: number;
};

const round = (value: number) => Math.round(value * 100) / 100;

export const packs: readonly Pack[] = [
  {
    id: "sixpack",
    name: "Sixpack",
    note: "Für die Woche mit Vorlesung um acht",
    size: 6,
    price: 4.95,
  },
  { id: "kiste", name: "Kiste", note: "Für die Prüfungsphase", size: 12, price: 9.9 },
  { id: "kasten", name: "Großer Kasten", note: "Für die WG", size: 24, price: 19.8 },
];

/** Packs kosten genau so viel wie ein Sechstel weniger Einzelflaschen: 6 für 5, 12 für 10, 24 für 20.
 *  So lässt sich dieselbe Ersparnis als Prozent (A) oder als Gratis-Flaschen (B) zeigen
 *  (A/B-Test, docs/entscheidungen/2026-11-23-ab-test-pakete.md) */
export const packFreeBottles = (pack: Pack) => Math.round(pack.size - pack.price / pricing.shelf);
export const packPercentOff = (pack: Pack) =>
  Math.round((1 - pack.price / (pack.size * pricing.shelf)) * 100);

/** Sonderpakete mit festem Preis */
export const bundles: readonly Bundle[] = [
  {
    id: "probierpaket",
    name: "Probierpaket",
    note: "Alle drei Sorten, einmal durch",
    contents: flavors.map((flavor) => ({ slug: flavor.slug, quantity: 1 })),
    price: 2.79,
  },
];

export const BUNDLE_PREFIX = "paket-";
export const bundleKey = (id: string) => `${BUNDLE_PREFIX}${id}`;
export const getBundle = (key: string) =>
  key.startsWith(BUNDLE_PREFIX) ? bundles.find((b) => bundleKey(b.id) === key) : undefined;

/** Flaschen im Paket */
export const bottlesIn = (bundle: Bundle) =>
  bundle.contents.reduce((sum, item) => sum + item.quantity, 0);
/** Preis pro Flasche im Paket */
export const pricePerBottle = (bundle: Bundle) => round(bundle.price / bottlesIn(bundle));

/** Preis pro Flasche eines Packs, gerundet zum Anzeigen */
export const packPerBottle = (pack: Pack) => round(pack.price / pack.size);

/** Volle Packs in so vielen Einzelflaschen (größte zuerst) und was einzeln übrig bleibt */
export const packsFor = (bottles: number) => {
  let rest = bottles;
  const used: { pack: Pack; count: number }[] = [];
  for (const pack of [...packs].reverse()) {
    const count = Math.floor(rest / pack.size);
    if (count > 0) used.push({ pack, count });
    rest -= count * pack.size;
  }
  return { used, rest };
};

/** Volle Packs als kurzer Text, z. B. „12er + 6er“ oder „2 × 24er“ */
export const packsLabel = (used: readonly { pack: Pack; count: number }[]) =>
  used.map(({ pack, count }) => `${count > 1 ? `${count} × ` : ""}${pack.size}er`).join(" + ");

/** Preis für so viele Einzelflaschen mit Mengenrabatt: volle Packs + Rest zum Einzelpreis */
export const looseTotal = (bottles: number) => {
  const { used, rest } = packsFor(bottles);
  return round(
    used.reduce((sum, { pack, count }) => sum + pack.price * count, 0) + rest * pricing.shelf,
  );
};

/** Einzelflaschen im Warenkorb (ohne Sonderpakete) */
export const looseBottles = (items: Record<string, number>) =>
  flavors.reduce((sum, flavor) => sum + (items[flavor.slug] ?? 0), 0);

/** Preis des ganzen Warenkorbs ohne Pfand: Sonderpakete + Einzelflaschen mit Mengenrabatt */
export const cartPrice = (items: Record<string, number>) =>
  round(
    bundles.reduce((sum, bundle) => sum + bundle.price * (items[bundleKey(bundle.id)] ?? 0), 0) +
      looseTotal(looseBottles(items)),
  );

/**
 * Versand: kostenlos ab freeFrom Flaschen (Einzelflaschen und Sonderpakete zusammen), darunter
 * cost. Ein Karton kostet uns mehr, als wir an wenigen Flaschen verdienen (docs/preisrechnung.md).
 * Abholen im Laden ist immer kostenlos.
 */
export const shippingRule = { freeFrom: 6, cost: 3.9 } as const;
export const shippingFor = (bottles: number, freeShipping = false) =>
  freeShipping || bottles === 0 || bottles >= shippingRule.freeFrom ? 0 : shippingRule.cost;

/**
 * Rabattcode (Demo): Wer genau diesen Code eingibt, zahlt keinen Versand. Groß-/Kleinschreibung
 * und Leerzeichen am Rand zählen nicht. Den Code gibt es über Instagram (Weihnachtsaktion).
 */
export const FREE_SHIPPING_CODE = "TEEBAUM";
export const isFreeShippingCode = (input: string | null | undefined) =>
  input?.trim().toUpperCase() === FREE_SHIPPING_CODE;

/** Preis der Bestellung ohne Pfand: Warenkorb + Versand (Standard; mit Rabattcode ohne Versand) */
export const orderPrice = (items: Record<string, number>, freeShipping = false) =>
  round(cartPrice(items) + shippingFor(cartBottles(items), freeShipping));

/** Flaschen im ganzen Warenkorb */
export const cartBottles = (items: Record<string, number>) =>
  looseBottles(items) +
  bundles.reduce((sum, bundle) => sum + bottlesIn(bundle) * (items[bundleKey(bundle.id)] ?? 0), 0);

/** Sorte im Pack: eine Sorte oder gemischt (gleich viele jeder Sorte) */
export const MIXED = "gemischt";
export const packContents = (pack: Pack, choice: string) =>
  choice === MIXED
    ? flavors.map((flavor) => ({ slug: flavor.slug, quantity: pack.size / flavors.length }))
    : [{ slug: choice, quantity: pack.size }];
