// Textentwürfe für die Startseite. Ton: docs/marke.md (Käufer: locker, frech, nie belehrend).
// Fakten nur aus docs/marke.md und dem Etikett-Entwurf (Zutaten, Nährwerte, Pfand).
// Das Team überarbeitet die Texte hier, nicht im JSX.

import { images } from "./images";

export const home = {
  hero: {
    headline: ["Werbung zahlt mit.", "Du trinkst."],
    adLabel: "Anzeige",
    adNote: "Diese Fläche bucht eine Marke. Ihr Geld macht deinen Tee billiger.",
    lead: "Bio-Cold-Brew-Tee in der Glasflasche. Den Preis drücken Marken, die auf der Flasche werben. Die suchen wir uns genau aus.",
    price: "unter 1 €",
    priceNote: "pro Flasche",
    primary: { label: "Zum Shop", href: "/shop" },
    secondary: { label: "Wie geht das?", href: "#warum-werbung" },
    adImage: images.homeHeroAd,
  },
  whyAds: {
    id: "warum-werbung",
    heading: "Die Werbung zahlt. Nicht du.",
    body: "Auf jeder Flasche gibt es eine Fläche für Anzeigen. Marken buchen sie, und genau dieses Geld fehlt dann auf deinem Kassenzettel. Wie viel die Werbung spart, steht auf jeder Flasche.",
    steps: ["Marke bucht die Fläche", "ihr Geld senkt den Preis", "du zahlst unter 1 €"],
    links: [
      { label: "So funktioniert das Modell", href: "/warum-werbung" },
      { label: "Selbst auf die Flasche", href: "/werbekunden" },
    ],
    image: images.homeWhyAds,
  },
  flavors: {
    id: "sorten",
    heading: "Such dir eine aus.",
    linkLabel: "Zur Sorte",
  },
  coldBrew: {
    id: "cold-brew",
    heading: "Kalt aufgegossen. Offen beschriftet.",
    body: "Statt heiß aufzubrühen, lassen wir den Tee lange in kaltem Wasser ziehen. So wird er mild statt bitter und braucht nur wenig Süße.",
    points: [
      {
        title: "Kurze Zutatenliste",
        text: "Tee, Wasser, Frucht, ein bisschen Agave. Was genau drin ist, steht auf jeder Flasche.",
      },
      {
        title: "Nährwerte je Sorte",
        text: "Jede Sorte hat ihre eigenen Werte. Du findest sie auf der Rückseite und auf der Produktseite.",
      },
      {
        title: "Ersparnis inklusive",
        text: "Auf jeder Flasche steht, wie viel die Werbung den Preis senkt.",
      },
    ],
    link: { label: "Nährwerte im Shop ansehen", href: "/shop" },
    image: images.homeColdBrew,
  },
  sustainability: {
    id: "nachhaltigkeit",
    heading: "Gutes Gewissen. Kleiner Preis.",
    body: "Nachhaltig trinken soll nicht am Geldbeutel scheitern. Deshalb sparen wir am Preis, nicht an der Qualität.",
    points: [
      { title: "Bio", text: "Tee und Zitronen aus kontrolliert biologischem Anbau." },
      {
        title: "Fairtrade",
        text: "Fair gehandelter Grüntee. Wer pflückt, soll davon leben können.",
      },
      { title: "Glas, Mehrweg", text: "Die Flasche geht zurück in den Laden. 0,15 € Pfand." },
      {
        title: "Klimaneutral bis 2030",
        text: "Das ist unser Ziel. Wir zeigen offen, wie weit wir sind.",
      },
    ],
    image: images.homeSustainability,
  },
  faq: {
    id: "faq",
    heading: "Noch Fragen?",
    items: [
      {
        question: "Warum ist Advertea so günstig?",
        answer:
          "Weil Marken auf der Flasche werben. Ihr Geld deckt den Unterschied zwischen einem fairen Preis für Bio-Tee und dem, was du an der Kasse zahlst. So kostet die Flasche unter 1 €.",
      },
      {
        question: "Wer darf auf der Flasche werben?",
        answer:
          "Nur Marken, die zu uns passen. Fast Fashion, Alkohol und Tabak sind ausgeschlossen. Jede Anzeige ist klar als Anzeige markiert.",
      },
      {
        question: "Schmeckt man die Werbung?",
        answer:
          "Nein. Das Rezept bleibt gleich, egal wer gerade auf der Flasche wirbt. Nur das Etikett auf der Rückseite wechselt.",
      },
      {
        question: "Ist Advertea wirklich bio?",
        answer: "Ja. Tee und Zitronen sind bio, der Grüntee ist zusätzlich Fairtrade.",
      },
      {
        question: "Was mache ich mit der leeren Flasche?",
        answer:
          "Zurückbringen. Die Glasflasche ist Mehrweg, du bekommst 0,15 € Pfand zurück, wo du Pfand abgibst.",
      },
      {
        question: "Wie viel Koffein steckt drin?",
        answer:
          "50 mg pro Flasche, alles aus dem Grüntee. Das ist etwas weniger als in einem Espresso.",
      },
      {
        question: "Wo bekomme ich Advertea?",
        answer: "Online bei uns, im Supermarkt, im Bio-Markt und in vielen Cafés.",
      },
      {
        question: "Kann meine Marke auf die Flasche?",
        answer:
          "Gern, wenn sie zu unseren Werten passt. Formate, Reichweite und Preise findest du im Bereich für Werbekunden.",
      },
    ],
  },
} as const;
