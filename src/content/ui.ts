// TODO: UI-Texte final abstimmen
export const ui = {
  placeholderNote: "TODO: Diese Seite ist noch ein Platzhalter.",
  backHome: "Zur Startseite",
  photoPlaceholder: "Foto folgt:",
  // KI-Kennzeichnung an Fotos (AiBadge). Erste Ebene immer sichtbar, zweite beim Hover
  ai: {
    badge: "KI-Bild",
    detail: "Unsere Idee, mit KI umgesetzt (ChatGPT)",
    altPrefix: "KI-generiert:",
  },
  // Foto-Slider (PhotoSlider)
  slider: {
    group: "Fotos",
    slide: (index: number, total: number) => `Foto ${index} von ${total}`,
    next: "Nächstes Foto",
  },
  videoPlaceholder: "Video folgt (Schwarz-Weiß, Hintergrund):",
  loader: "Flasche kommt",
  // Fehlerseiten (app/error.tsx, app/global-error.tsx)
  error: {
    title: "Fehler",
    heading: "Da ist was verschüttet",
    intro: "Beim Laden dieser Seite ist etwas schiefgegangen. Versuch es einfach noch mal",
    retry: "Nochmal versuchen",
  },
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
    // Zwei gleich starke Wege: Kaufen und Werben
    paths: [
      {
        lines: ["Bio-Tee", "unter 1 €"],
        cta: { label: "Zum Shop", href: "/shop" },
      },
      {
        lines: ["Deine Marke auf", "unserer Flasche?"],
        cta: { label: "Als Marke werben", href: "/werbekunden" },
      },
    ],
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
        title: "Für Marken",
        links: [
          { label: "Werben", href: "/werbekunden" },
          { label: "Kampagne buchen", href: "/werbekunden/buchen" },
        ],
      },
      {
        title: "Rechtliches",
        links: [
          { label: "Impressum", href: "/impressum" },
          { label: "Datenschutz", href: "/datenschutz" },
          { label: "AGB", href: "/agb" },
        ],
      },
    ],
    contact: {
      title: "Kontakt",
      socialLabel: (name: string) => `Advertea auf ${name}`,
    },
    note: "Hochschulprojekt der HHN.",
    // Allgemeiner KI-Hinweis, Details im Impressum
    ai: {
      text: "Unsere Ideen, mit KI umgesetzt: Fotos, Flaschen und Etiketten sind KI-generiert.",
      link: { label: "Wie genau", href: "/impressum#ki" },
    },
  },
  bottle: {
    sequenceLabel: "Advertea-Flasche",
  },
} as const;
