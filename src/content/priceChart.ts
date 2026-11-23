/**
 * Preis-Diagramm in Sektion 2 („Fast die Hälfte zahlt die Werbung“). Alle Werte zentral hier.
 * Winkel in SVG-Konvention: 0° = 3 Uhr, im Uhrzeigersinn. Die Reihenfolge ist Absicht: Die gelbe
 * Werbefläche (symmetrisch um 3 Uhr) überdeckt fast den ganzen Handel und einen Teil der
 * Herstellung.
 * Geometrie in den Koordinaten des Mockups (1440 px breit); das SVG skaliert über --why-chart-width.
 */

export type PriceSegment = {
  key: "trade" | "tax" | "make";
  label: string;
  /** Anteil in Prozent (exakt) */
  share: number;
  /** Anzeige */
  display: string;
  /** Farbe als CSS-Variable */
  color: `--${string}`;
  /** Führungslinie zum Label (Pfad im Mockup-Koordinatensystem) */
  leader: string;
  /** Label-Box: Kante (x) und Oberkante (y) im Mockup, Ausrichtung */
  labelBox: { x: number; y: number; align: "left" | "right" };
};

export const priceChart = {
  /** Mittelpunkt und Radien */
  cx: 331,
  cy: 416,
  inner: 78,
  outer: 125,
  adOuter: 147,
  /** Ausschnitt des Mockups, den das Diagramm samt Labels belegt */
  view: { x: 40, y: 262, width: 440, height: 350 },
  /** Linke Textkante im Mockup (H2, Satz, Button) */
  contentX: 80,
  startDeg: -10,
  /** Fuge zwischen den Segmenten */
  gap: 3,
  segments: [
    {
      key: "trade",
      label: "Handel & Vertrieb",
      share: 29.4,
      display: "29 %",
      color: "--color-chart-trade",
      leader: "M337 545 V 579 H 353",
      labelBox: { x: 359, y: 569, align: "left" },
    },
    {
      key: "tax",
      label: "Mehrwertsteuer",
      share: 16.0,
      display: "16 %",
      color: "--color-chart-tax",
      leader: "M257 522 L239 540 H 223",
      labelBox: { x: 217, y: 530, align: "right" },
    },
    {
      key: "make",
      label: "Herstellung & Betrieb",
      share: 54.6,
      display: "55 %",
      color: "--color-chart-make",
      leader: "M228 337 L210 319 H 194",
      labelBox: { x: 188, y: 309, align: "right" },
    },
  ] satisfies PriceSegment[],
  /**
   * Werbeanteil am Preis ohne Werbung. leader/labelBox: nur mobil, Beschriftung der gelben Fläche
   * oben rechts (Linie von der Fläche bei ca. 45° nach rechts oben). Desktop: Spalte mit Klammer
   */
  ad: {
    share: 43.1,
    display: 43,
    unit: " %",
    leader: "M435 312 L452 295 V 284",
    labelBox: { x: 480, y: 204, align: "right" },
  },
  /** Preis an der Kasse */
  price: "0,99 €",
} as const;
