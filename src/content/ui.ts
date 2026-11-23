// TODO: UI-Texte final abstimmen
export const ui = {
  placeholderNote: "TODO: Diese Seite ist noch ein Platzhalter.",
  backHome: "Zur Startseite",
  photoPlaceholder: "Foto folgt:",
  // KI-Kennzeichnung an Fotos (AiBadge). Erste Ebene immer sichtbar, zweite beim Hover
  ai: {
    badge: "Kein Foto. KI.",
    detail: "Dieses Bild hat eine KI erzeugt (ChatGPT)",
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
        text: "Bio-Tee unter 1 €",
        cta: { label: "Zum Shop", href: "/shop" },
      },
      {
        text: "Deine Marke auf unserer Flasche?",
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
    note: "Hochschulprojekt der HHN. Shop und Buchung sind Demos.",
    // Allgemeiner KI-Hinweis, Details im Impressum
    ai: {
      text: "Fast nichts hier ist fotografiert: Fotos, Flaschen und Etiketten sind mit KI entstanden.",
      link: { label: "Wie genau", href: "/impressum#ki" },
    },
  },
  bottle: {
    sequenceLabel: "Advertea-Flasche",
  },
} as const;
