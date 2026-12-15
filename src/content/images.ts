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
  /** Mit KI erzeugt: Photo zeigt den Chip „KI-Bild“ und setzt „KI-generiert:“ vor den
   *  Alt-Text (EU AI Act Art. 50, docs/entscheidungen/2026-11-23-ki-kennzeichnung.md) */
  ai?: "generated";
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
  /** Angaben für Suchmaschinen (VideoObject im JSON-LD), auf der Seite unsichtbar */
  seo?: { name: string; description: string; uploadDate: string; durationSeconds: number };
};

export const videos = {
  homeSustainability: {
    src: "/videos/nachhaltigkeit.mp4",
    poster: "/videos/nachhaltigkeit.webp",
    // Drei Stock-Clips von Pexels (Pexels-Lizenz, frei nutzbar ohne Namensnennung), geschnitten am
    // 24.11.2026, je ca. 4 s, weich überblendet: Gras im Gegenlicht (Pexels 4625769),
    // Teepflückerin (16862755), Wald von oben (13674418)
    brief:
      "Querformat 16:9, Loop ca. 12 s. Gras im Gegenlicht, Teeernte von Hand, Wald von oben, weich überblendet.",
    seo: {
      name: "Advertea: Teeernte und Natur",
      description:
        "Gras im Gegenlicht, Teeernte von Hand und Wald von oben: das Video hinter dem Abschnitt Nachhaltigkeit auf der Advertea-Startseite.",
      uploadDate: "2026-11-24T00:00:00+01:00",
      durationSeconds: 12,
    },
  },
} as const satisfies Record<string, VideoSlot>;

// Alle Fotos hier sind mit ChatGPT erzeugt (ai: "generated"). Das Video oben ist Stock von Pexels, also echt
export const images = {
  // Mini-Game unter dem Footer: Gegner (zu süß oder zu teuer), freigestellt. Ohne Foto zeichnet das
  // Spiel sie
  gameSoda: {
    src: "/images/game/limo.webp",
    alt: "Limo in der PET-Flasche",
    brief:
      "Freigestellt (transparenter Hintergrund, PNG oder WebP mit Alpha), ca. 800 px hoch, frontal, Studiolicht von links. 0,5-l-PET-Flasche mit knallroter Limo und neutralem Etikett ohne Marke oder Logo.",
    ai: "generated",
    ratio: 230 / 800,
  },
  gameEnergy: {
    src: "/images/game/energy.webp",
    alt: "Energy-Drink-Dose",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Schlanke 250-ml-Dose in Neongrün mit dunklem Blitz-Muster, ohne Marke oder Logo.",
    ai: "generated",
    ratio: 299 / 800,
  },
  gameLatte: {
    src: "/images/game/latte.webp",
    alt: "Eis-Latte im Becher mit Sahnehaube",
    brief:
      "Freigestellt (transparenter Hintergrund), ca. 800 px hoch, frontal, Studiolicht von links. Durchsichtiger Kunststoffbecher mit Eis-Latte, hoher Sahnehaube und Strohhalm, ohne Marke oder Logo, wirkt teuer.",
    ai: "generated",
    ratio: 379 / 800,
  },
  communityBike: {
    src: "/images/community/fahrrad-2.webp",
    alt: "Junge Frau auf dem Fahrrad an einer Ampel hält lachend eine Advertea-Flasche in die Kamera",
    brief: "Hochformat 4:5, Handy-Look. Junge Frau auf dem Fahrrad in der Stadt, Abendsonne.",
    ai: "generated",
    ratio: 4 / 5,
  },
  communityPicnic: {
    src: "/images/community/picknick-2.webp",
    alt: "Vier Freunde auf einer Picknickdecke im Park stoßen mit Advertea-Flaschen an",
    brief: "Hochformat 4:5, Handy-Look von oben. Picknickdecke im Park, vier Flaschen stoßen an.",
    ai: "generated",
    ratio: 4 / 5,
  },
  communityDesk: {
    src: "/images/community/bibliothek-quer-2.webp",
    alt: "Student lacht am Tisch in der Uni-Bibliothek, vor ihm eine offene Advertea-Flasche und eine Brezel",
    brief: "Querformat 4:3, Handy-Look. Lernplatz in der Uni-Bibliothek, Flasche im Vordergrund.",
    // Ganzes Bild (Bibliothek und Laptop sichtbar), daher als einziger Post im Querformat
    ai: "generated",
    ratio: 4 / 3,
  },
  communityStop: {
    src: "/images/community/haltestelle.webp",
    alt: "Gruppenselfie an der Straßenbahnhaltestelle bei Nacht: fünf Freunde lachen in die Kamera und halten Advertea-Flaschen hoch",
    brief:
      "Hochformat 4:5, Selfie mit Frontkamera und Blitz. Freundesgruppe nachts an der Haltestelle, alle schauen lachend in die Kamera und zeigen ihre Flasche.",
    ai: "generated",
    ratio: 4 / 5,
  },
  // ---------- Unterseiten ----------
  // Produktseite: ein Foto pro Sorte, zeigt den Moment, für den die Sorte gemacht ist
  productZitrone: {
    src: "/images/product/zitrone-hoersaal.webp",
    alt: "Studentin im Hörsaal, vor ihr auf dem Klapptisch eine Flasche Advertea Grüntee Zitrone",
    brief:
      "Querformat 4:3, Handy-Look. Früher Morgen im Hörsaal, Studentin mit Laptop, auf dem Klapptisch eine offene Flasche Grüntee Zitrone (gelbes Etikett), Licht durchs Fenster, leicht unscharfer Hintergrund.",
    ai: "generated",
    ratio: 4 / 3,
  },
  productKamille: {
    src: "/images/product/kamille-sofa.webp",
    alt: "Junge Frau auf dem WG-Sofa mit Decke und Buch, daneben eine Flasche Advertea Kamille & Pfirsich",
    brief:
      "Querformat 4:3, Handy-Look. Abend im WG-Zimmer, warme Lampe, junge Frau mit Decke und Buch auf dem Sofa, auf dem Fensterbrett eine Flasche Kamille & Pfirsich (pfirsichfarbenes Etikett), eine Katze darf mit drauf.",
    ai: "generated",
    ratio: 4 / 3,
  },
  productMate: {
    src: "/images/product/mate-kuechentisch.webp",
    alt: "Zwei Studierende nachts am Küchentisch mit Laptops und Karteikarten, dazwischen Flaschen Advertea Mate & Blutorange",
    brief:
      "Querformat 4:3, Handy-Look mit Blitz. Nachts am WG-Küchentisch, zwei Studierende mit Laptops, Karteikarten und Textmarkern, dazwischen zwei Flaschen Mate & Blutorange (orangerotes Etikett), eine davon halb leer.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Produktseite, zweites Foto im Slider: die andere Hälfte des Satzes daneben
  productZitroneSport: {
    src: "/images/product/zitrone-bouldern.webp",
    alt: "Junge Frau lacht nach dem Bouldern in der Kletterhalle, Kreide an den Händen, in der Hand eine offene Flasche Advertea Grüntee Zitrone",
    brief:
      "Querformat 4:3, Handy-Look. Boulderhalle am Nachmittag, junge Frau mit Kreide an den Händen sitzt auf der blauen Matte, lacht und trinkt aus einer Flasche Grüntee Zitrone.",
    ai: "generated",
    ratio: 4 / 3,
  },
  productKamilleSonntag: {
    src: "/images/product/kamille-balkon.webp",
    alt: "Junge Frau sitzt am Sonntagvormittag im Pulli in der Sonne auf dem Balkon, auf dem Tisch eine Flasche Advertea Kamille & Pfirsich und ein angebissenes Croissant",
    brief:
      "Querformat 4:3, Handy-Look. Sonntagvormittag auf einem kleinen Stadtbalkon mit Kräutern, junge Frau im Klappstuhl mit geschlossenen Augen in der Sonne, auf dem Bistrotisch Kamille & Pfirsich, Croissant, Zeitung.",
    ai: "generated",
    ratio: 4 / 3,
  },
  productMateParty: {
    src: "/images/product/mate-party.webp",
    alt: "Vier Freunde feiern nachts in der WG die abgegebene Projektarbeit, eine springt jubelnd hoch, die anderen lachen und halten Advertea Mate & Blutorange in den Händen",
    brief:
      "Querformat 4:3, Handy-Look mit Blitz. Spontane WG-Party nach der Abgabe, Lichterkette, einer springt mit erhobenen Armen, mehrere Flaschen Mate & Blutorange.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Shop, „Auch im Laden“
  shopSupermarket: {
    src: "/images/community/spaeti.webp",
    alt: "Fünf Freunde im Späti halten lachend Advertea-Flaschen hoch",
    brief: "Hochformat 4:5, Handy-Look mit Blitz. Freundesgruppe im Späti, alle mit Flasche.",
    ai: "generated",
    ratio: 4 / 5,
  },
  // Warum Werbung: der Moment, in dem der Preis zählt
  whyAdsCheckout: {
    src: "/images/why-ads/kasse.webp",
    alt: "Hand legt an der Supermarktkasse eine Flasche Advertea aufs Band, daneben ein Kassenbon über 0,99 €",
    brief:
      "Hochformat 4:5, Handy-Look mit Blitz. Supermarktkasse von oben, eine Hand legt eine Flasche Grüntee Zitrone aufs Band, daneben ein zerknitterter Kassenbon, auf dem 0,99 € lesbar ist. Ein paar Münzen in der anderen Hand.",
    ai: "generated",
    ratio: 4 / 5,
  },
  // Werbekunden: die Rückseite im Alltag, Anzeige gut lesbar
  advertisersDesk: {
    src: "/images/advertisers/schreibtisch.webp",
    alt: "Advertea-Flasche mit der Werbefläche nach vorn auf einem Schreibtisch neben Laptop und Notizbuch",
    brief:
      "Querformat 4:3, Handy-Look. Schreibtisch im Co-Working oder in der Bibliothek, Flasche steht mit der Rückseite (zwei Anzeigen) zur Kamera neben Laptop und Notizbuch, eine Hand greift gerade danach. Die Anzeigen sind scharf und lesbar.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Werbekunden, „Jede Flasche ist ein Kontakt“: Collage, die Rückseite mit den Anzeigen ist
  // in jedem Bild gut zu sehen. Verschiedene Sorten
  // Straßenbahn und Café: Gesichter bewusst über den Augen abgeschnitten, die Flasche zählt
  adCollageTram: {
    src: "/images/advertisers/collage-strassenbahn.webp",
    alt: "Junger Mann am Fenster der Straßenbahn hält eine Flasche Advertea Mate & Blutorange, die Rückseite mit den Anzeigen zeigt zur Kamera",
    brief:
      "Querformat 4:3, Handy-Look. Straßenbahn, junger Mann trinkt Mate Blutorange, die Rückseite der Flasche (Anzeigen) zeigt zur Kamera, im Hintergrund unscharf Fahrgäste.",
    ai: "generated",
    ratio: 1448 / 756,
  },
  adCollageQr: {
    src: "/images/advertisers/collage-qr.webp",
    alt: "Nahaufnahme: Hand hält eine Flasche Advertea Grüntee Zitrone, ein Handy scannt den QR-Code der Anzeige von Restlos auf der Rückseite",
    brief:
      "Querformat 4:3, Handy-Look. Nahaufnahme, eine Hand hält die Flasche mit der Rückseite zur Kamera, die andere scannt mit dem Handy den QR-Code einer Anzeige.",
    ai: "generated",
    ratio: 4 / 3,
  },
  adCollageCafe: {
    src: "/images/advertisers/collage-cafe.webp",
    alt: "Zwei Flaschen Advertea Kamille Pfirsich auf einem Café-Tisch, die Anzeigen auf der Rückseite zur Kamera, dahinter zwei Freundinnen im Gespräch",
    brief:
      "Quadrat 1:1, Handy-Look. Café-Tisch, zwei Flaschen Kamille Pfirsich mit der Rückseite zur Kamera, dahinter unscharf zwei Freundinnen.",
    ai: "generated",
    ratio: 1254 / 994,
  },
  adCollageFestival: {
    src: "/images/advertisers/collage-festival.webp",
    alt: "Freunde auf einem Open-Air-Konzert in der Abenddämmerung halten drei Flaschen Advertea hoch, die Anzeigen auf der Rückseite zeigen nach vorn",
    brief:
      "Querformat 16:9, Handy-Look. Open-Air-Konzert in der Abenddämmerung, Freundesgruppe von hinten-seitlich in der Menge, Flaschen aller drei Sorten erhoben, Rückseiten mit den Anzeigen zur Kamera, Bühnenlicht im Hintergrund.",
    ai: "generated",
    ratio: 1672 / 941,
  },
  // Werben, Kopf: realistisch, aus Sicht der Marke (Jonas, docs/marke.md)
  advertisersHeader: {
    src: "/images/advertisers/kopf.webp",
    alt: "Marketingleiter eines nachhaltigen Mode-Labels hält im Büro eine Flasche Advertea Mate & Blutorange hoch, auf der Rückseite die Anzeige seines Labels faden & co.",
    brief:
      "Querformat 4:3 (wird im Kopf auf die Höhe des Textes zugeschnitten, Hauptmotiv mittig), natürliches Tageslicht, realistisch, kein Studio-Look. Mann Mitte 30, Marketingleiter eines nachhaltigen Mode-Labels, im hellen Altbau-Büro mit Kleiderstange und Moodboard im Hintergrund. Er hält eine Flasche Advertea Mate Blutorange mit der Rückseite zur Kamera, oben die Anzeige seines Labels (erfundenes Logo, kurzer Claim), gut lesbar. Auf dem Tisch Laptop mit Kampagnen-Entwürfen. Leichtes Lächeln, Blick auf die Flasche, Hintergrund leicht unscharf.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Werben, Beispielrechnung: aus der LinkedIn-Kampagne (Case nochmal.)
  advertisersExample: {
    src: "/images/advertisers/nochmal-scan.webp",
    alt: "Hand hält eine Flasche Advertea Grüntee Zitrone, ein Handy scannt den QR-Code der Anzeige von nochmal. auf der Rückseite",
    brief:
      "Querformat 4:3, Handy-Look. Küchentisch, eine Hand hält die Flasche mit der Rückseite zur Kamera, ein Handy scannt den QR-Code der Anzeige von nochmal.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Werben, Abschluss: die Lücke im Regal ist der Platz für die eigene Marke
  advertisersClosing: {
    src: "/images/advertisers/regal.webp",
    alt: "Kühlregal mit einer Reihe Advertea-Flaschen von hinten, jede mit einer anderen Anzeige, in der Mitte eine Lücke",
    brief:
      "Hochformat 4:5, realistisch, Handy-Look. Kühlregal in einem Bio-Supermarkt, leicht schräg fotografiert. Eine Reihe Advertea-Flaschen steht mit der Rückseite nach vorn, jede mit einer anderen Anzeige (erfundene Marken, farbige Motive, gut erkennbar). In der Mitte der Reihe fehlt eine Flasche: eine sichtbare Lücke. Kühles Licht des Regals, Rest der Regalreihe unscharf.",
    ai: "generated",
    ratio: 4 / 5,
  },
  // Warum Werbung, „Nicht jede Marke darf mitzahlen“: Prüfung vor dem Druck
  whyAdsReview: {
    src: "/images/why-ads/pruefung.webp",
    alt: "Zwei Probedrucke des Etiketts auf einem Schreibtisch: Nordgrat und Leselaut sind abgehakt, eine Vodka-Anzeige ist durchgestrichen, daneben ein Haftzettel „Passt nicht zu uns“",
    brief:
      "Querformat 4:3, von schräg oben. Zwei gedruckte Probedrucke des Etiketts auf einem Holztisch, links freigegebene Anzeigen mit Haken, rechts eine Anzeige aus einer ausgeschlossenen Branche durchgestrichen, Haftzettel „Passt nicht zu uns“.",
    ai: "generated",
    ratio: 4 / 3,
  },
  aboutHeader: {
    src: "/images/about/regal.webp",
    alt: "Hand nimmt im Supermarkt eine Flasche Advertea Grüntee Zitrone für 0,99 € aus dem Regal, ein Fach darüber stehen Säfte für 3,49 € und 4,29 €",
    brief:
      "Querformat 4:3, Handy-Look. Getränkeregal im Supermarkt, eine Hand nimmt eine Flasche Grüntee Zitrone aus dem unteren Fach. Ein Fach darüber teure Bio-Säfte und Smoothies ohne lesbare Marken, Preisschilder gut sichtbar.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Über uns, „Warum wir das machen“: der Moment, in dem Geld entscheidet
  aboutMission: {
    src: "/images/about/muenzen-regal.webp",
    alt: "Studentin steht mit ein paar Münzen in der Hand vor dem Saftregal und überlegt",
    brief:
      "Querformat 4:3, Handy-Look. Studentin im Supermarkt vor dem Getränkeregal, offener Geldbeutel mit ein paar Münzen in der Hand, schaut nachdenklich auf die Preisschilder. Leuchtstoffröhrenlicht, keine lesbaren Marken.",
    ai: "generated",
    ratio: 4 / 3,
  },
  // Über uns, „Aus Heilbronn“: der Firmensitz
  aboutHeadquarters: {
    src: "/images/about/firmensitz.webp",
    alt: "Firmensitz von Advertea: renovierte Backstein-Lagerhalle mit Gründach, großem Schriftzug über dem Eingang, Fahrrädern und Kisten mit Flaschen im Hof",
    brief:
      "Querformat 4:3, Handy-Look. Alte, modernisierte Lagerhalle aus Backstein mit Gründach und Efeu, Schriftzug ADVERTEA über dem Glaseingang, Hof mit Kies, Hochbeeten, Fahrrädern und Getränkekisten.",
    ai: "generated",
    ratio: 4 / 3,
  },
} as const satisfies Record<string, ImageSlot>;

/** Alt-Texte der Flaschen-Standbilder (BottleStill), wenn die Stelle keinen eigenen setzt */
export const bottleAlt = {
  front: (name: string) => `Flasche Advertea ${name}, Etikett von vorne`,
  flavor: (name: string) => `Flasche Advertea ${name}, Etikett von vorne`,
  back: (name: string) => `Flasche Advertea ${name}, Rückseite`,
  ad: (name: string) => `Flasche Advertea ${name}, Rückseite mit Werbeanzeigen`,
  /** Hero der Startseite: liegende Flasche (hero-liegend.png) */
  heroLying: "Liegende Flasche Advertea Grüntee Zitrone",
  /** Buchungstool: Vorschau mit dem hochgeladenen Motiv */
  motif: "Vorschau: Rückseite der Advertea-Flasche mit deinem Motiv auf der Werbefläche",
} as const;
