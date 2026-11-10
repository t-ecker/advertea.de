// TODO: Sortenliste offen (docs/aufbau.md → Offene Punkte). Bekannt ist nur „Grüntee Zitrone“.
// Sorte 2 und 3 sind Platzhalter zum Testen von Shop und Produktseite.

export type Flavor = {
  slug: string;
  name: string;
  /** Preis in Euro */
  price: number;
  /** Füllmenge in ml */
  volume: number;
  description: string;
  isPlaceholder: boolean;
};

export const flavors: readonly Flavor[] = [
  {
    slug: "gruentee-zitrone",
    name: "Grüntee Zitrone",
    price: 0.99, // TODO: Preis bestätigen
    volume: 330,
    description: "TODO: Beschreibung Grüntee Zitrone",
    isPlaceholder: false,
  },
  {
    slug: "sorte-2",
    name: "TODO: Sorte 2",
    price: 0.99,
    volume: 330,
    description: "TODO: Beschreibung Sorte 2",
    isPlaceholder: true,
  },
  {
    slug: "sorte-3",
    name: "TODO: Sorte 3",
    price: 0.99,
    volume: 330,
    description: "TODO: Beschreibung Sorte 3",
    isPlaceholder: true,
  },
];

export function getFlavor(slug: string): Flavor | undefined {
  return flavors.find((flavor) => flavor.slug === slug);
}
