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
  // Mini-Game unter dem Footer: Gegner (zu süß oder zu teuer). Ohne Foto zeichnet das Spiel sie
  gameSoda: {
    alt: "Limo in der PET-Flasche",
    brief:
      "Freigestellt (transparenter Hintergrund, PNG oder WebP mit Alpha), ca. 800 px hoch, frontal, Studiolicht von links. 0,5-l-PET-Flasche mit knallroter Limo und neutralem Etikett ohne Marke oder Logo.",
    ratio: 9.5 / 25,
  },
  gameEnergy: {
    alt: "Energy-Drink-Dose",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Schlanke 250-ml-Dose in Neongrün mit dunklem Blitz-Muster, ohne Marke oder Logo.",
    ratio: 7.5 / 19,
  },
  gameLatte: {
    alt: "Eis-Latte im Becher mit Sahnehaube",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Durchsichtiger Kunststoffbecher mit Eis-Latte, hoher Sahnehaube und Strohhalm, ohne Marke oder Logo, wirkt teuer.",
    ratio: 10 / 18,
  },
  communityBike: {
    src: "/images/community/fahrrad-2.webp",
    alt: "Junge Frau auf dem Fahrrad an einer Ampel hält lachend eine Advertea-Flasche in die Kamera",
    brief: "Hochformat 4:5, Handy-Look. Junge Frau auf dem Fahrrad in der Stadt, Abendsonne.",
    ratio: 4 / 5,
  },
  communityPicnic: {
    src: "/images/community/picknick-2.webp",
    alt: "Vier Freunde auf einer Picknickdecke im Park stoßen mit Advertea-Flaschen an",
    brief: "Hochformat 4:5, Handy-Look von oben. Picknickdecke im Park, vier Flaschen stoßen an.",
    ratio: 4 / 5,
  },
  communityDesk: {
    src: "/images/community/bibliothek-quer-2.webp",
    alt: "Student lacht am Tisch in der Uni-Bibliothek, vor ihm eine offene Advertea-Flasche und eine Brezel",
    brief: "Querformat 4:3, Handy-Look. Lernplatz in der Uni-Bibliothek, Flasche im Vordergrund.",
    // Ganzes Bild (Bibliothek und Laptop sichtbar), daher als einziger Post im Querformat
    ratio: 4 / 3,
  },
  communityKiosk: {
    src: "/images/community/spaeti.webp",
    alt: "Fünf Freunde im Späti halten lachend Advertea-Flaschen hoch",
    brief: "Hochformat 4:5, Handy-Look mit Blitz. Freundesgruppe im Späti, alle mit Flasche.",
    ratio: 4 / 5,
  },
} as const satisfies Record<string, ImageSlot>;
