// TODO: UI-Texte final abstimmen
export const ui = {
  placeholderNote: "TODO: Diese Seite ist noch ein Platzhalter.",
  backHome: "Zur Startseite",
  photoPlaceholder: "Foto folgt:",
  loader: "Flasche kommt",
  notFound: {
    title: "Seite nicht gefunden",
    heading: "Hier ist nichts.",
    intro: "TODO: Text für die 404-Seite",
  },
  nav: {
    label: "Hauptnavigation",
    links: [
      { label: "Shop", href: "/shop" },
      { label: "Werben", href: "/werbekunden" },
    ],
    menu: "Menü",
    cart: { href: "/warenkorb", label: (count: number) => `Warenkorb, ${count} Artikel` },
  },
  bottle: {
    sequenceLabel: "Advertea-Flasche",
  },
} as const;
