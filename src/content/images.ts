/**
 * Bildplätze der Website. Solange `src` fehlt, zeigt die Seite einen Platzhalter mit `brief`.
 * `brief` beschreibt das Foto für das Shooting oder die Bildsuche.
 * Fertige Bilder als AVIF/WebP nach public/images/ und `src` eintragen.
 */
export type ImageSlot = {
  src?: string;
  alt: string;
  brief: string;
  /** Seitenverhältnis Breite / Höhe */
  ratio: number;
};

export const images = {
  homeHero: {
    alt: "Straßencafé in der Abendsonne, Menschen unscharf im Hintergrund",
    brief:
      "Querformat, Vollbild. Warmes Abendlicht, Straßencafé oder WG-Balkon in Stuttgart, Menschen unscharf. Die untere linke Hälfte ist ruhig und eher dunkel, dort steht die Headline in Hell. Keine Flasche im Bild, die Flasche kommt als Render davor.",
    ratio: 16 / 9,
  },
  homeWhyAds: {
    alt: "Kühlschrank in einem Café mit einer Reihe Advertea-Flaschen, die Werbeflächen zeigen nach vorne",
    brief:
      "Hochformat. Gläserner Kühlschrank in einem Café, eine Reihe Advertea-Flaschen mit der Werbefläche nach vorne. Verschiedene Anzeigen nebeneinander, Tageslicht, leicht von unten.",
    ratio: 4 / 5,
  },
  homeIngredients: {
    alt: "Aufgeschnittene Zitrone, lose Grünteeblätter und ein Glas Tee mit Eis auf hellem Papier",
    brief:
      "Draufsicht, Querformat. Aufgeschnittene Zitrone, eine Handvoll loser Grünteeblätter, ein Glas Cold Brew mit Eis. Heller Papieruntergrund, weiches Tageslicht, harte kleine Schatten.",
    ratio: 3 / 2,
  },
  homeSustainability: {
    alt: "Mehrweg-Kiste mit leeren Advertea-Glasflaschen auf einem Holzboden",
    brief:
      "Querformat. Mehrweg-Kiste mit leeren Glasflaschen ohne Etikett auf Holzboden, Tageslicht von der Seite. Ruhig, viel Luft, keine grünen Blätter-Klischees.",
    ratio: 3 / 2,
  },
} as const satisfies Record<string, ImageSlot>;
