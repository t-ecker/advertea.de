// Kombi-Pakete im Shop (Sektion unter den Einzelflaschen). Der Rabatt geht von unserer Marge ab,
// nicht von der Werbung: Die Rechnung 0,99 € pro Flasche (docs/preisrechnung.md) bleibt gleich.
// Im Warenkorb ist ein Paket ein eigener Posten (Schlüssel `paket-<id>`), Pfand pro Flasche.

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

const round = (value: number) => Math.round(value * 100) / 100;

export const bundles: readonly Bundle[] = [
  {
    id: "probierpaket",
    name: "Probierpaket",
    note: "Alle drei Sorten, einmal durch",
    contents: [
      { slug: "gruentee-zitrone", quantity: 1 },
      { slug: "kamille-pfirsich", quantity: 1 },
      { slug: "mate-blutorange", quantity: 1 },
    ],
    price: 2.79,
  },
  {
    id: "sixpack-zitrone",
    name: "Sixpack Zitrone",
    note: "Für die Woche mit Vorlesung um acht",
    contents: [{ slug: "gruentee-zitrone", quantity: 6 }],
    price: 5.49,
  },
  {
    id: "lernnacht-kiste",
    name: "Lernnacht-Kiste",
    note: "Für die Prüfungsphase",
    contents: [{ slug: "mate-blutorange", quantity: 12 }],
    price: 10.49,
  },
  {
    id: "feierabend-kiste",
    name: "Feierabend-Kiste",
    note: "Für ruhige Abende",
    contents: [{ slug: "kamille-pfirsich", quantity: 12 }],
    price: 10.49,
  },
  {
    id: "grosser-kasten",
    name: "Großer Kasten",
    note: "Für die WG",
    contents: [
      { slug: "gruentee-zitrone", quantity: 8 },
      { slug: "kamille-pfirsich", quantity: 8 },
      { slug: "mate-blutorange", quantity: 8 },
    ],
    price: 19.99,
  },
];

export const BUNDLE_PREFIX = "paket-";
export const bundleKey = (id: string) => `${BUNDLE_PREFIX}${id}`;
export const getBundle = (key: string) =>
  key.startsWith(BUNDLE_PREFIX) ? bundles.find((b) => bundleKey(b.id) === key) : undefined;

/** Flaschen im Paket */
export const bottlesIn = (bundle: Bundle) =>
  bundle.contents.reduce((sum, item) => sum + item.quantity, 0);
/** Was die Flaschen einzeln kosten */
export const regularPrice = (bundle: Bundle) => round(bottlesIn(bundle) * pricing.shelf);
/** Ersparnis gegenüber einzeln */
export const bundleSaving = (bundle: Bundle) => round(regularPrice(bundle) - bundle.price);
/** Preis pro Flasche im Paket */
export const pricePerBottle = (bundle: Bundle) => round(bundle.price / bottlesIn(bundle));
