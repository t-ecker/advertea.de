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
  homeWhyAds: {
    alt: "Kühlschrank in einem Café mit einer Reihe Advertea-Flaschen, die Werbeflächen zeigen nach vorne",
    brief:
      "Hochformat. Gläserner Kühlschrank in einem Café, eine Reihe Advertea-Flaschen mit der Werbefläche nach vorne. Verschiedene Anzeigen nebeneinander, Tageslicht, leicht von unten.",
    ratio: 4 / 5,
  },
  homeColdBrew: {
    alt: "Glaskaraffe mit Grünteeblättern, die in kaltem Wasser ziehen, daneben eine aufgeschnittene Zitrone",
    brief:
      "Querformat. Glaskaraffe, in der lose Grünteeblätter in kaltem Wasser ziehen, Kondenswasser am Glas, daneben eine aufgeschnittene Zitrone. Heller Papieruntergrund, weiches Tageslicht.",
    ratio: 3 / 2,
  },
  homeSustainability: {
    alt: "Mehrweg-Kiste mit leeren Advertea-Glasflaschen auf einem Holzboden",
    brief:
      "Querformat. Mehrweg-Kiste mit leeren Glasflaschen ohne Etikett auf Holzboden, Tageslicht von der Seite. Ruhig, viel Luft, keine grünen Blätter-Klischees.",
    ratio: 3 / 2,
  },
} as const satisfies Record<string, ImageSlot>;
