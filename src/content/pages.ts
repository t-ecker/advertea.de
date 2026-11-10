// TODO: Alle Texte sind Platzhalter (siehe docs/aufbau.md → Offene Punkte).
// title/description sind die SEO-Angaben pro Route, heading ist die Platzhalter-Überschrift.

export type PageContent = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
};

export const pages = {
  home: {
    path: "/",
    title: "Advertea – Werbung zahlt mit. Du trinkst.",
    description:
      "Bio-Cold-Brew-Tee in der Glasflasche für unter 1 €. Möglich machen das Marken, die auf der Flasche werben.",
    heading: "Werbung zahlt mit. Du trinkst.",
    intro: "TODO: Nutzenversprechen",
  },
  shop: {
    path: "/shop",
    title: "Shop",
    description: "TODO: Beschreibung Shop",
    heading: "Shop",
    intro: "TODO: Alle Sorten und Partner-Stores",
  },
  product: {
    path: "/shop/[sorte]",
    title: "Produkt",
    description: "TODO: Beschreibung Produktseite",
    heading: "Produkt",
    intro: "TODO: Kauf-Card und Partner-Stores",
  },
  cart: {
    path: "/warenkorb",
    title: "Warenkorb",
    description: "TODO: Beschreibung Warenkorb",
    heading: "Warenkorb",
    intro: "TODO: Inhalt prüfen, Menge ändern",
  },
  checkout: {
    path: "/checkout",
    title: "Checkout",
    description: "TODO: Beschreibung Checkout",
    heading: "Checkout",
    intro: "TODO: Bestellablauf als Demo",
  },
  whyAds: {
    path: "/warum-werbung",
    title: "Warum Werbung",
    description: "TODO: Beschreibung Warum Werbung",
    heading: "Warum Werbung",
    intro: "TODO: Wie die Werbung den Preis senkt",
  },
  advertisers: {
    path: "/werbekunden",
    title: "Für Werbekunden",
    description: "TODO: Beschreibung Werbekunden",
    heading: "Für Werbekunden",
    intro: "TODO: Werbeformate, Reichweite, Preise",
  },
  booking: {
    path: "/werbekunden/buchen",
    title: "Kampagne buchen",
    description: "TODO: Beschreibung Buchungstool",
    heading: "Kampagne buchen",
    intro: "TODO: Buchungstool als Demo",
  },
  guide: {
    path: "/werbekunden/leitfaden",
    title: "Design-Leitfaden",
    description: "TODO: Beschreibung Design-Leitfaden",
    heading: "Design-Leitfaden",
    intro: "TODO: Anleitung für Werbemotive (optional)",
  },
  references: {
    path: "/werbekunden/referenzen",
    title: "Referenzen",
    description: "TODO: Beschreibung Referenzen",
    heading: "Referenzen",
    intro: "TODO: Bisherige Kampagnen und Partner (optional)",
  },
  about: {
    path: "/ueber-uns",
    title: "Über uns",
    description: "TODO: Beschreibung Über uns",
    heading: "Über uns",
    intro: "TODO: Team, Mission, Werte",
  },
  imprint: {
    path: "/impressum",
    title: "Impressum",
    description: "TODO: Beschreibung Impressum",
    heading: "Impressum",
    intro: "TODO: Pflichtangaben und Disclaimer aus Folie 139 im Wortlaut",
  },
  privacy: {
    path: "/datenschutz",
    title: "Datenschutz",
    description: "TODO: Beschreibung Datenschutz",
    heading: "Datenschutz",
    intro: "TODO: Datenschutzerklärung",
  },
} as const satisfies Record<string, PageContent>;
