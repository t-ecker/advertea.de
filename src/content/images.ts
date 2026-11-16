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
  // Mini-Game unter dem Footer: Gegner (zu süß oder zu teuer), freigestellt. Ohne Foto zeichnet das
  // Spiel sie
  gameSoda: {
    src: "/images/game/limo.webp",
    alt: "Limo in der PET-Flasche",
    brief:
      "Freigestellt (transparenter Hintergrund, PNG oder WebP mit Alpha), ca. 800 px hoch, frontal, Studiolicht von links. 0,5-l-PET-Flasche mit knallroter Limo und neutralem Etikett ohne Marke oder Logo.",
    ratio: 230 / 800,
  },
  gameEnergy: {
    src: "/images/game/energy.webp",
    alt: "Energy-Drink-Dose",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Schlanke 250-ml-Dose in Neongrün mit dunklem Blitz-Muster, ohne Marke oder Logo.",
    ratio: 299 / 800,
  },
  gameLatte: {
    src: "/images/game/latte.webp",
    alt: "Eis-Latte im Becher mit Sahnehaube",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Durchsichtiger Kunststoffbecher mit Eis-Latte, hoher Sahnehaube und Strohhalm, ohne Marke oder Logo, wirkt teuer.",
    ratio: 379 / 800,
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
  // ---------- Unterseiten ----------
  // Produktseite: ein Foto pro Sorte, zeigt den Moment, für den die Sorte gemacht ist
  productZitrone: {
    src: "/images/product/zitrone-hoersaal.webp",
    alt: "Studentin im Hörsaal, vor ihr auf dem Klapptisch eine Flasche Advertea Grüntee Zitrone",
    brief:
      "Querformat 4:3, Handy-Look. Früher Morgen im Hörsaal, Studentin mit Laptop, auf dem Klapptisch eine offene Flasche Grüntee Zitrone (gelbes Etikett), Licht durchs Fenster, leicht unscharfer Hintergrund.",
    ratio: 4 / 3,
  },
  productKamille: {
    src: "/images/product/kamille-sofa.webp",
    alt: "Junge Frau auf dem WG-Sofa mit Decke und Buch, daneben eine Flasche Advertea Kamille & Pfirsich",
    brief:
      "Querformat 4:3, Handy-Look. Abend im WG-Zimmer, warme Lampe, junge Frau mit Decke und Buch auf dem Sofa, auf dem Fensterbrett eine Flasche Kamille & Pfirsich (pfirsichfarbenes Etikett), eine Katze darf mit drauf.",
    ratio: 4 / 3,
  },
  productMate: {
    src: "/images/product/mate-kuechentisch.webp",
    alt: "Zwei Studierende nachts am Küchentisch mit Laptops und Karteikarten, dazwischen Flaschen Advertea Mate & Blutorange",
    brief:
      "Querformat 4:3, Handy-Look mit Blitz. Nachts am WG-Küchentisch, zwei Studierende mit Laptops, Karteikarten und Textmarkern, dazwischen zwei Flaschen Mate & Blutorange (orangerotes Etikett), eine davon halb leer.",
    ratio: 4 / 3,
  },
  // Shop, „Auch im Laden“
  shopSupermarket: {
    src: "/images/shop/supermarkt.webp",
    alt: "Junger Mann greift im Supermarkt lachend nach einer Flasche Advertea im Kühlregal",
    brief:
      "Hochformat 3:4, Handy-Look. Supermarkt, Kühlregal offen, junger Mann greift nach einer Flasche Grüntee Zitrone und lacht in die Kamera.",
    ratio: 3 / 4,
  },
  // Warum Werbung: der Moment, in dem der Preis zählt
  whyAdsCheckout: {
    src: "/images/why-ads/kasse.webp",
    alt: "Hand legt an der Supermarktkasse eine Flasche Advertea aufs Band, daneben ein Kassenbon über 0,99 €",
    brief:
      "Hochformat 4:5, Handy-Look mit Blitz. Supermarktkasse von oben, eine Hand legt eine Flasche Grüntee Zitrone aufs Band, daneben ein zerknitterter Kassenbon, auf dem 0,99 € lesbar ist. Ein paar Münzen in der anderen Hand.",
    ratio: 4 / 5,
  },
  // Werbekunden: die Rückseite im Alltag, Anzeige gut lesbar
  advertisersDesk: {
    src: "/images/advertisers/schreibtisch.webp",
    alt: "Advertea-Flasche mit der Werbefläche nach vorn auf einem Schreibtisch neben Laptop und Notizbuch",
    brief:
      "Querformat 4:3, Handy-Look. Schreibtisch im Co-Working oder in der Bibliothek, Flasche steht mit der Rückseite (zwei Anzeigen) zur Kamera neben Laptop und Notizbuch, eine Hand greift gerade danach. Die Anzeigen sind scharf und lesbar.",
    ratio: 4 / 3,
  },
  // Über uns, Seitenkopf: Preis oder Nachhaltigkeit in einem Bild
  aboutHeader: {
    src: "/images/about/regal.webp",
    alt: "Hand nimmt im Supermarkt eine Flasche Advertea Grüntee Zitrone für 0,99 € aus dem Regal, ein Fach darüber stehen Säfte für 3,49 € und 4,29 €",
    brief:
      "Querformat 4:3, Handy-Look. Getränkeregal im Supermarkt, eine Hand nimmt eine Flasche Grüntee Zitrone aus dem unteren Fach. Ein Fach darüber teure Bio-Säfte und Smoothies ohne lesbare Marken, Preisschilder gut sichtbar.",
    ratio: 4 / 3,
  },
  // Über uns, „Warum wir das machen“: der Moment, in dem Geld entscheidet
  aboutMission: {
    src: "/images/about/preise-vergleichen.webp",
    alt: "Studentin steht mit offenem Geldbeutel und ein paar Münzen in der Hand vor dem Saftregal und überlegt",
    brief:
      "Querformat 4:3, Handy-Look. Studentin im Supermarkt vor dem Getränkeregal, offener Geldbeutel mit ein paar Münzen in der Hand, schaut nachdenklich auf die Preisschilder. Leuchtstoffröhrenlicht, keine lesbaren Marken.",
    ratio: 4 / 3,
  },
  // Über uns, „Aus Heilbronn“: der Firmensitz
  aboutHeadquarters: {
    src: "/images/about/firmensitz.webp",
    alt: "Firmensitz von Advertea: renovierte Backstein-Lagerhalle mit Gründach, großem Schriftzug über dem Eingang, Fahrrädern und Kisten mit Flaschen im Hof",
    brief:
      "Querformat 4:3, Handy-Look. Alte, modernisierte Lagerhalle aus Backstein mit Gründach und Efeu, Schriftzug ADVERTEA über dem Glaseingang, Hof mit Kies, Hochbeeten, Fahrrädern und Getränkekisten.",
    ratio: 4 / 3,
  },
  // Über uns, „Aus Heilbronn“: Arbeit an den Etiketten (kein Gruppenfoto, keine Gesichter)
  aboutWorkbench: {
    src: "/images/about/etiketten-tisch.webp",
    alt: "Hände an einem Tisch voller Etiketten-Entwürfe mit Notizen, dazu Flaschen aller drei Sorten, Laptops und eine To-do-Liste",
    brief:
      "Querformat 4:3, Handy-Look von leicht oben. Projekttisch mit ausgedruckten Etiketten-Entwürfen und handschriftlichen Notizen, Flaschen aller drei Sorten, Laptops, Kaffeetassen. Nur Hände, keine Gesichter.",
    ratio: 4 / 3,
  },
} as const satisfies Record<string, ImageSlot>;
