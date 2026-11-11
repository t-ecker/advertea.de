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

export const videos = {
  homeSustainability: {
    src: "/videos/nachhaltigkeit.mp4",
    poster: "/videos/nachhaltigkeit.webp",
    brief:
      "Querformat 16:9, Loop ca. 10 s. Landwirt geht durch ein grünes Feld, Kamera auf Höhe der Pflanzen, Morgenlicht.",
  },
} as const satisfies Record<string, VideoSlot>;

export const images = {
  communityBike: {
    src: "/images/community/fahrrad.webp",
    alt: "Junge Frau auf dem Fahrrad an einer Ampel hält lachend eine Advertea-Flasche in die Kamera",
    brief: "Hochformat 4:5, Handy-Look. Junge Frau auf dem Fahrrad in der Stadt, Abendsonne.",
    ratio: 4 / 5,
  },
  communityPicnic: {
    src: "/images/community/picknick.webp",
    alt: "Vier Freunde auf einer Picknickdecke im Park stoßen mit Advertea-Flaschen an",
    brief: "Hochformat 4:5, Handy-Look von oben. Picknickdecke im Park, vier Flaschen stoßen an.",
    ratio: 4 / 5,
  },
  communityDesk: {
    src: "/images/community/bibliothek-quer.webp",
    alt: "Student lacht am Tisch in der Uni-Bibliothek, vor ihm eine offene Advertea-Flasche und eine Brezel",
    brief: "Querformat 4:3, Handy-Look. Lernplatz in der Uni-Bibliothek, Flasche im Vordergrund.",
    // Ganzes Bild (Bibliothek und Laptop sichtbar), daher als einziger Post im Querformat
    ratio: 4 / 3,
  },
  communityKiosk: {
    src: "/images/community/kiosk.webp",
    alt: "Fünf Freunde im Späti halten lachend Advertea-Flaschen hoch",
    brief: "Hochformat 4:5, Handy-Look mit Blitz. Freundesgruppe im Späti, alle mit Flasche.",
    ratio: 4 / 5,
  },
} as const satisfies Record<string, ImageSlot>;
