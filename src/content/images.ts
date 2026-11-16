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
  // ---------- Unterseiten (Nachtschicht 15.11.2026). Alle ohne `src`: Fotos fehlen noch ----------
  // Produktseite: ein Foto pro Sorte, zeigt den Moment, für den die Sorte gemacht ist
  productZitrone: {
    alt: "Studentin im Hörsaal, vor ihr auf dem Klapptisch eine Flasche Advertea Grüntee Zitrone",
    brief:
      "Querformat 4:3, Handy-Look. Früher Morgen im Hörsaal, Studentin mit Laptop, auf dem Klapptisch eine offene Flasche Grüntee Zitrone (gelbes Etikett), Licht durchs Fenster, leicht unscharfer Hintergrund.",
    ratio: 4 / 3,
  },
  productKamille: {
    alt: "Junge Frau auf dem WG-Sofa mit Decke und Buch, daneben eine Flasche Advertea Kamille & Pfirsich",
    brief:
      "Querformat 4:3, Handy-Look. Abend im WG-Zimmer, warme Lampe, junge Frau mit Decke und Buch auf dem Sofa, auf dem Fensterbrett eine Flasche Kamille & Pfirsich (pfirsichfarbenes Etikett), eine Katze darf mit drauf.",
    ratio: 4 / 3,
  },
  productMate: {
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
    alt: "Hand legt an der Supermarktkasse eine Flasche Advertea aufs Band, daneben ein Kassenbon über 0,99 €",
    brief:
      "Hochformat 4:5, Handy-Look mit Blitz. Supermarktkasse von oben, eine Hand legt eine Flasche Grüntee Zitrone aufs Band, daneben ein zerknitterter Kassenbon, auf dem 0,99 € lesbar ist. Ein paar Münzen in der anderen Hand.",
    ratio: 4 / 5,
  },
  // Werbekunden: die Rückseite im Alltag, Anzeige gut lesbar
  advertisersDesk: {
    alt: "Advertea-Flasche mit der Werbefläche nach vorn auf einem Schreibtisch neben Laptop und Notizbuch",
    brief:
      "Querformat 4:3, Handy-Look. Schreibtisch im Co-Working oder in der Bibliothek, Flasche steht mit der Rückseite (zwei Anzeigen) zur Kamera neben Laptop und Notizbuch, eine Hand greift gerade danach. Die Anzeigen sind scharf und lesbar.",
    ratio: 4 / 3,
  },
  // Über uns: Gruppenfoto und vier Porträts (echte Fotos des Teams)
  aboutGroup: {
    alt: "Das Advertea-Team sitzt zu viert an einem Tisch voller Flaschen, Etiketten-Entwürfe und Laptops",
    brief:
      "Querformat 4:3, Handy-Look. Alle vier Teammitglieder an einem Tisch in der Hochschule, darauf Flaschen aller drei Sorten, ausgedruckte Etiketten-Entwürfe, Laptops. Jemand hält eine Flasche in die Kamera, die anderen lachen. Echtes Foto, kein KI-Bild.",
    ratio: 4 / 3,
  },
  aboutMember1: {
    alt: "Porträt eines Teammitglieds von Advertea",
    brief:
      "Hochformat 4:5, Handy-Look, Tageslicht. Teammitglied 1 am Hochschul-Campus vor einer Backsteinwand, lacht in die Kamera, Flasche Grüntee Zitrone in der Hand. Echtes Foto der Person, kein KI-Bild.",
    ratio: 4 / 5,
  },
  aboutMember2: {
    alt: "Porträt eines Teammitglieds von Advertea",
    brief:
      "Hochformat 4:5, Handy-Look, Tageslicht. Teammitglied 2 in der Mensa am Tisch, Flasche Kamille & Pfirsich neben dem Tablett, schaut zur Seite und lacht. Echtes Foto der Person, kein KI-Bild.",
    ratio: 4 / 5,
  },
  aboutMember3: {
    alt: "Porträt eines Teammitglieds von Advertea",
    brief:
      "Hochformat 4:5, Handy-Look, Tageslicht. Teammitglied 3 auf einer Treppe vor dem Hochschulgebäude, Rucksack daneben, Flasche Mate & Blutorange in der Hand. Echtes Foto der Person, kein KI-Bild.",
    ratio: 4 / 5,
  },
  aboutMember4: {
    alt: "Porträt eines Teammitglieds von Advertea",
    brief:
      "Hochformat 4:5, Handy-Look, Tageslicht. Teammitglied 4 im Seminarraum vor einem Whiteboard mit Skizzen der Flasche, Laptop unterm Arm. Echtes Foto der Person, kein KI-Bild.",
    ratio: 4 / 5,
  },
} as const satisfies Record<string, ImageSlot>;
