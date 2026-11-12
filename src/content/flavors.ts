// Drei Sorten auf der Startseite (Stand 12.11.2026), alle gerendert.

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
  /**
   * Standbild der Flasche in Sektion 3: "flavor" = Render mit der Sortenfarbe im Glas
   * (stills/flavor-<slug>.webp), "pending" = noch kein Render, Platzhalter
   * stills/front-<slug>.webp (npm run frames:placeholder)
   */
  stageStill: "flavor" | "pending";
};

export const flavors: readonly Flavor[] = [
  {
    slug: "gruentee-zitrone",
    name: "Grüntee Zitrone",
    price: 0.99, // TODO: Preis bestätigen
    volume: 330,
    description:
      "Kalt gezogener Grüntee trifft auf spritzigen Zitronensaft. Ein Hauch Agave nimmt der Säure die Spitze.",
    taste: "Frisch, herb, sauer",
    colorToken: "--color-flavor-zitrone",
    isPlaceholder: false,
    shape: { sat: [62, 54, 0, 48, 0, 40, 0, 0], speed: 1, sink: 0 },
    // Pro Flasche laut Etikett (flasche Render/label_final.png)
    nutrition: { kcal: 46, sugar: 12, caffeine: 50 },
    stageStill: "flavor",
  },
  {
    slug: "kamille-pfirsich",
    name: "Kamille & Pfirsich",
    price: 0.99, // TODO: Preis bestätigen
    volume: 330,
    description:
      "Sanfte Kamillenblüten und saftiger Pfirsich, kalt aufgegossen. Weich, blumig und ganz ohne Koffein.",
    taste: "Mild, blumig, fruchtig",
    colorToken: "--color-flavor-kamille",
    isPlaceholder: false,
    // Weich und rund: viele kleine Satelliten, ruhig
    shape: { sat: [38, 34, 30, 36, 28, 32, 30, 26], speed: 0.8, sink: 0 },
    // Pro Flasche laut Etikett
    nutrition: { kcal: 15, sugar: 3.3, caffeine: 0 },
    stageStill: "flavor",
  },
  {
    slug: "mate-blutorange",
    name: "Mate & Blutorange",
    price: 0.99, // TODO: Preis bestätigen
    volume: 330,
    description:
      "Herber Mate macht wach, Blutorange bringt die Frucht und ein Spritzer Zitrone das Prickeln im Kopf.",
    taste: "Herb, fruchtig, wach",
    colorToken: "--color-flavor-mate",
    isPlaceholder: false,
    // Energisch: viele Tropfen, schnell
    shape: { sat: [44, 36, 40, 30, 42, 34, 38, 28], speed: 1.8, sink: 0 },
    // Pro Flasche laut Etikett
    nutrition: { kcal: 13, sugar: 3, caffeine: 43 },
    stageStill: "flavor",
  },
];

export function getFlavor(slug: string): Flavor | undefined {
  return flavors.find((flavor) => flavor.slug === slug);
}
