// TODO: UI-Texte final abstimmen
export const ui = {
  placeholderNote: "TODO: Diese Seite ist noch ein Platzhalter.",
  backHome: "Zur Startseite",
  photoPlaceholder: "Foto folgt:",
  videoPlaceholder: "Video folgt (Schwarz-Weiß, Hintergrund):",
  loader: "Flasche kommt",
  notFound: {
    title: "Seite nicht gefunden",
    heading: "Hier ist nichts.",
    intro: "TODO: Text für die 404-Seite",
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
    links: [
      { label: "Warum Werbung", href: "/warum-werbung" },
      { label: "Über uns", href: "/ueber-uns" },
      { label: "Für Werbekunden", href: "/werbekunden" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
    note: "Hochschulprojekt der HHN. Shop und Buchung sind Demos.",
  },
  bottle: {
    sequenceLabel: "Advertea-Flasche",
  },
} as const;
