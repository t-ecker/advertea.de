// title/description sind die SEO-Angaben pro Route. heading und intro nutzen nur noch die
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
    title: "Advertea – Werbung zahlt mit. Du trinkst.",
    description:
      "Bio-Cold-Brew-Tee in der Glasflasche für unter 1 €. Möglich machen das Marken, die auf der Flasche werben.",
    heading: "Werbung zahlt mit. Du trinkst.",
    intro: "TODO: Nutzenversprechen",
  },
  shop: {
    path: "/shop",
    title: "Shop",
    description:
      "Drei Sorten Bio-Cold-Brew-Tee im Mehrweg-Glas, jede für 0,99 €. Online bestellen oder im Laden in deiner Nähe finden.",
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
    description:
      "Dein Warenkorb bei Advertea. Demo eines Hochschulprojekts, er liegt nur in deinem Browser.",
    heading: "Warenkorb",
    intro: "TODO: Inhalt prüfen, Menge ändern",
  },
  checkout: {
    path: "/checkout",
    title: "Kasse",
    description:
      "Bestellablauf als Demo. Er endet vor der Zahlung, es wird nichts gesendet oder gespeichert.",
    heading: "Checkout",
    intro: "TODO: Bestellablauf als Demo",
  },
  whyAds: {
    path: "/warum-werbung",
    title: "Warum Werbung",
    description:
      "Warum eine Bio-Flasche bei Advertea 0,99 € kostet: Marken werben auf der Rückseite und übernehmen 43 % des Preises.",
    heading: "Warum Werbung",
    intro: "TODO: Wie die Werbung den Preis senkt",
  },
  advertisers: {
    path: "/werbekunden",
    title: "Für Werbekunden",
    description:
      "Werbung, die man in der Hand hält: Formate, Reichweite und Preise für Marken auf der Advertea-Flasche.",
    heading: "Für Werbekunden",
    intro: "TODO: Werbeformate, Reichweite, Preise",
  },
  booking: {
    path: "/werbekunden/buchen",
    title: "Kampagne buchen",
    description:
      "Kampagne auf der Advertea-Flasche zusammenstellen: Format, Sorten, Auflage, Zeitraum und Motiv. Demo ohne Abschluss.",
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
    description:
      "Wer hinter Advertea steckt und warum wir wollen, dass niemand zwischen Preis und Nachhaltigkeit wählen muss.",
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
} as const satisfies Record<string, PageContent>;
