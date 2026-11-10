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
  /** Kurzer Geschmack in zwei, drei Worten */
  taste: string;
  /** Sortenfarbe als Token aus tokens.css */
  colorToken: `--color-flavor-${string}`;
  isPlaceholder: boolean;
};

export const flavors: readonly Flavor[] = [
  {
    slug: "gruentee-zitrone",
    name: "Grüntee Zitrone",
    price: 0.99, // TODO: Preis bestätigen
    volume: 330,
    description: "Kalt aufgegossener Grüntee mit Zitronensaft, leicht gesüßt mit Agave.",
    taste: "Frisch, herb, sauer",
    colorToken: "--color-flavor-zitrone",
    isPlaceholder: false,
  },
  {
    slug: "sorte-2",
    name: "Sorte 2",
    price: 0.99,
    volume: 330,
    description: "TODO: Beschreibung Sorte 2",
    taste: "TODO: Geschmack",
    colorToken: "--color-flavor-2",
    isPlaceholder: true,
  },
  {
    slug: "sorte-3",
    name: "Sorte 3",
    price: 0.99,
    volume: 330,
    description: "TODO: Beschreibung Sorte 3",
    taste: "TODO: Geschmack",
    colorToken: "--color-flavor-3",
    isPlaceholder: true,
  },
];

export function getFlavor(slug: string): Flavor | undefined {
  return flavors.find((flavor) => flavor.slug === slug);
}
