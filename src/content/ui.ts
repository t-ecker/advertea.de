// TODO: UI-Texte final abstimmen
export const ui = {
  placeholderNote: "TODO: Diese Seite ist noch ein Platzhalter.",
  backHome: "Zur Startseite",
  photoPlaceholder: "Foto folgt:",
  // Foto-Slider (PhotoSlider)
  slider: {
    group: "Fotos",
    slide: (index: number, total: number) => `Foto ${index} von ${total}`,
    next: "Nächstes Foto",
  },
  videoPlaceholder: "Video folgt (Schwarz-Weiß, Hintergrund):",
  loader: "Flasche kommt",
  notFound: {
    title: "Seite nicht gefunden",
    heading: "Hier ist nichts",
    intro: "Diese Seite gibt es nicht. Der Tee steht woanders",
  },
  nav: {
    label: "Hauptnavigation",
    links: [
      { label: "Werben", href: "/werbekunden" },
      { label: "Über uns", href: "/ueber-uns" },
    ],
    shop: { label: "Shop", href: "/shop" },
    cart: { href: "/warenkorb", label: (count: number) => `Warenkorb, ${count} Artikel` },
    logoLabel: "Advertea, zur Startseite",
  },
  footer: {
    label: "Weitere Seiten",
    // Kleiner Hinweis für Werbekunden neben den Links
    brands: {
      text: "Deine Marke auf unserer Flasche?",
      cta: { label: "Als Marke werben", href: "/werbekunden" },
    },
    groups: [
      {
        title: "Entdecken",
        links: [
          { label: "Shop", href: "/shop" },
          { label: "Warum Werbung", href: "/warum-werbung" },
          { label: "Über uns", href: "/ueber-uns" },
        ],
      },
      {
        title: "Rechtliches",
        links: [
          { label: "Impressum", href: "/impressum" },
          { label: "Datenschutz", href: "/datenschutz" },
        ],
      },
    ],
    note: "Hochschulprojekt der HHN. Shop und Buchung sind Demos.",
  },
  bottle: {
    sequenceLabel: "Advertea-Flasche",
  },
} as const;
