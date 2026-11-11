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
  /**
   * Charakter der flüssigen Form hinter der Flasche (Startseite, Sektion 3):
   * sat = Radien der acht Satelliten (0 = aus), speed = Tempo der Bahnen,
   * sink = wie weit die Satelliten nach unten absacken (0–1)
   */
  shape: { sat: readonly number[]; speed: number; sink: number };
  /** Nährwerte pro Flasche: Energie in kcal, Zucker in g, Koffein in mg */
  nutrition: { kcal: number; sugar: number; caffeine: number };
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
    shape: { sat: [62, 54, 0, 48, 0, 40, 0, 0], speed: 1, sink: 0 },
    // TODO: kcal und Zucker vom Etikett bestätigen; Koffein 50 mg laut FAQ
    nutrition: { kcal: 66, sugar: 15, caffeine: 50 },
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
    // Platzhalter: ruhig verteilt, schneller (aus dem Prototyp „Pfirsich“)
    shape: { sat: [38, 34, 30, 36, 28, 32, 30, 26], speed: 1.5, sink: 0 },
    nutrition: { kcal: 0, sugar: 0, caffeine: 0 }, // TODO: Nährwerte Sorte 2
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
    // Platzhalter: wenige große Tropfen, langsam, sackt ab (aus dem Prototyp „Minze“)
    shape: { sat: [70, 0, 58, 0, 52, 0, 46, 0], speed: 0.55, sink: 1 },
    nutrition: { kcal: 0, sugar: 0, caffeine: 0 }, // TODO: Nährwerte Sorte 3
  },
];

export function getFlavor(slug: string): Flavor | undefined {
  return flavors.find((flavor) => flavor.slug === slug);
}
