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

/**
 * Hintergrundvideos: laufen stumm, in Schwarz-Weiß und stark abgeblendet hinter den Inhalten.
 * Solange `src` fehlt, zeigt die Seite einen Platzhalter mit `brief`.
 * Fertige Videos als MP4 (H.264, ohne Ton, max. ca. 2 MB) nach public/videos/, Standbild als
 * `poster` (WebP/AVIF) daneben.
 */
export type VideoSlot = {
  src?: string;
  poster?: string;
  brief: string;
};

export const videos = {} as const satisfies Record<string, VideoSlot>;

export const images = {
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
  communityBike: {
    alt: "Junge Frau auf dem Fahrrad, eine Advertea-Flasche im Getränkehalter am Lenker",
    brief:
      "Hochformat 4:5, Handy-Look. Junge Frau (Anfang 20) radelt durch eine Stadtstraße im Sommer, Advertea-Flasche im Halter am Lenker, Etikett sichtbar. Warmes Abendlicht, leicht verwackelt, wie selbst fotografiert.",
    ratio: 4 / 5,
  },
  communityPicnic: {
    alt: "Picknickdecke im Park mit mehreren Advertea-Flaschen und Freunden, die anstoßen",
    brief:
      "Hochformat 4:5, Handy-Look von oben. Picknickdecke im Park, Snacks, drei bis vier Hände stoßen mit Advertea-Flaschen an. Sonnig, Schatten von Blättern, entspannte Stimmung.",
    ratio: 4 / 5,
  },
  communityDesk: {
    alt: "Schreibtisch in der Uni-Bibliothek mit Laptop, Notizen und einer Advertea-Flasche",
    brief:
      "Hochformat 4:5, Handy-Look. Schreibtisch in einer Uni-Bibliothek: aufgeklappter Laptop, Karteikarten, Textmarker, eine halb volle Advertea-Flasche im Vordergrund. Tageslicht vom Fenster, etwas chaotisch.",
    ratio: 4 / 5,
  },
  communityFridge: {
    alt: "Hand greift eine Advertea-Flasche aus dem Kühlregal eines Supermarkts, die Werbefläche zeigt nach vorne",
    brief:
      "Hochformat 4:5, Handy-Look. Hand greift eine Advertea-Flasche aus einem Supermarkt-Kühlregal, daneben weitere Flaschen mit Werbeflächen nach vorne. Kaltes Kühlschranklicht, Kondenswasser an der Flasche.",
    ratio: 4 / 5,
  },
} as const satisfies Record<string, ImageSlot>;
