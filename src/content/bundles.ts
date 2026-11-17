// Pakete und Mengenrabatt. Der Rabatt geht von unserer Marge ab, nicht von der Werbung:
// Die Rechnung 0,99 € pro Flasche (docs/preisrechnung.md) bleibt gleich.
//
// Mengenrabatt: Ab 6, 12 und 24 Flaschen (Sorten egal) gilt für alle Einzelflaschen der Preis pro
// Flasche des passenden Packs (packs). Die Packs im Shop legen nur Einzelflaschen in den Warenkorb.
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
    price: 5.49,
  },
  { id: "kiste", name: "Kiste", note: "Für die Prüfungsphase", size: 12, price: 10.49 },
  { id: "kasten", name: "Großer Kasten", note: "Für die WG", size: 24, price: 19.99 },
];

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

/** Preis pro Flasche eines Packs (exakt, für die Rechnung) */
const exactPerBottle = (pack: Pack) => pack.price / pack.size;
/** Preis pro Flasche eines Packs, gerundet zum Anzeigen */
export const packPerBottle = (pack: Pack) => round(exactPerBottle(pack));

/** Stufe des Mengenrabatts für so viele Einzelflaschen (undefined unter 6) */
export const tierFor = (bottles: number) =>
  [...packs].reverse().find((pack) => bottles >= pack.size);

/** Nächste Stufe über dieser Menge */
export const nextTier = (bottles: number) => packs.find((pack) => bottles < pack.size);

/** Preis für so viele Einzelflaschen mit Mengenrabatt */
export const looseTotal = (bottles: number) => {
  const tier = tierFor(bottles);
  return round(bottles * (tier ? exactPerBottle(tier) : pricing.shelf));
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
