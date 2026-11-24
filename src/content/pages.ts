// title/description sind die SEO-Angaben pro Route (Suchergebnis und Browser-Tab). Titel ohne
// „ | Advertea“, das hängt das Layout an. heading und intro nutzen nur noch die
// optionalen Platzhalter-Seiten (Leitfaden, Referenzen); die Texte der gebauten Seiten stehen in
// shop.ts, advertisers.ts, whyAds.ts, about.ts und legal.ts.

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
    title: "Advertea: Bio-Cold-Brew-Tee für 0,99 €. Möglich durch Werbung.",
    description:
      "Bio-Cold-Brew-Tee in der Glasflasche für 0,99 €. Möglich machen Marken, die auf der Rückseite werben. Drei Sorten, Bio und Fairtrade.",
    heading: "Werbung zahlt mit. Du trinkst.",
    intro: "TODO: Nutzenversprechen",
  },
  shop: {
    path: "/shop",
    title: "Bio-Eistee in der Glasflasche: 3 Sorten für 0,99 €",
    description:
      "Drei Sorten Bio-Cold-Brew-Tee im Mehrweg-Glas, jede für 0,99 €. Ab 6 Flaschen versandkostenfrei, mit Probierpaket und Mengenrabatt.",
    heading: "Shop",
    intro: "TODO: Alle Sorten und Partner-Stores",
  },
  product: {
    path: "/shop/[sorte]",
    title: "Produkt",
    description:
      "Bio-Cold-Brew-Tee im Mehrweg-Glas für 0,99 €. Die Werbung auf der Flasche zahlt mit.",
    heading: "Produkt",
    intro: "TODO: Kauf-Card und Partner-Stores",
  },
  cart: {
    path: "/warenkorb",
    title: "Warenkorb",
    description: "Dein Warenkorb bei Advertea: Sorten prüfen, Menge ändern, zur Kasse.",
    heading: "Warenkorb",
    intro: "TODO: Inhalt prüfen, Menge ändern",
  },
  checkout: {
    path: "/checkout",
    title: "Kasse",
    description: "In drei Schritten zu deinem Bio-Tee: Adresse, Versand, Zahlung.",
    heading: "Checkout",
    intro: "TODO: Bestellablauf als Demo",
  },
  whyAds: {
    path: "/warum-werbung",
    title: "Warum Bio-Tee nur 0,99 € kostet: Werbung zahlt mit",
    description:
      "Warum eine Bio-Flasche bei Advertea 0,99 € kostet: Marken werben auf der Rückseite und senken den Preis um 43 %. Die Rechnung im Detail.",
    heading: "Warum Werbung",
    intro: "TODO: Wie die Werbung den Preis senkt",
  },
  advertisers: {
    path: "/werbekunden",
    title: "Werbung auf Getränke-Flaschen für nachhaltige Marken",
    description:
      "Werbung, die niemand überspringt: auf der Rückseite der Advertea-Flasche, bei einer jungen, nachhaltigen Zielgruppe. Zwei Formate zur Wahl.",
    heading: "Für Werbekunden",
    intro: "TODO: Werbeformate, Reichweite, Preise",
  },
  booking: {
    path: "/werbekunden/buchen",
    title: "Flaschenwerbung buchen: Kampagne zusammenstellen",
    description:
      "Stell deine Kampagne auf der Advertea-Flasche zusammen: Format, Sorten, Auflage, Zeitraum und dein Motiv. Für Marken mit nachhaltigen Werten.",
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
  about: {
    path: "/ueber-uns",
    title: "Über uns: Bio-Getränke für jeden Geldbeutel",
    description:
      "Wer hinter Advertea steckt und warum niemand zwischen Preis und Nachhaltigkeit wählen soll: Bio-Cold-Brew-Tee für 0,99 €, finanziert durch Werbung.",
    heading: "Über uns",
    intro: "TODO: Team, Mission, Werte",
  },
  imprint: {
    path: "/impressum",
    title: "Impressum",
    description: "Impressum und Hinweise zum Hochschulprojekt Advertea.",
    heading: "Impressum",
    intro: "TODO: Pflichtangaben und Disclaimer aus Folie 139 im Wortlaut",
  },
  privacy: {
    path: "/datenschutz",
    title: "Datenschutz",
    description:
      "Welche Daten diese Website verarbeitet: Hosting bei Vercel, keine Cookies, kein Tracking, Warenkorb nur in deinem Browser.",
    heading: "Datenschutz",
    intro: "TODO: Datenschutzerklärung",
  },
  terms: {
    path: "/agb",
    title: "AGB",
    description: "Allgemeine Geschäftsbedingungen des Hochschulprojekts Advertea, fiktiv.",
    heading: "AGB",
    intro: "Fiktive AGB: Bestellung, Pfand, Versand, Widerruf",
  },
} as const satisfies Record<string, PageContent>;

/** SEO-Angaben der Sortenseiten (/shop/[sorte]), aus Name, Geschmack, Füllmenge und Preis */
export const productMeta = {
  title: (name: string, price: string) => `${name}: Bio-Cold-Brew-Tee für ${price}`,
  description: (name: string, taste: string, volume: number, price: string) =>
    `${name}, ${taste.toLowerCase()}: Bio-Cold-Brew-Tee in der ${volume}-ml-Glasflasche für ${price}, weil Marken auf der Rückseite werben.`,
};
