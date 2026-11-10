// Textentwürfe für die Startseite. Ton: docs/marke.md (Käufer: locker, frech, nie belehrend).
// Fakten nur aus docs/marke.md und dem Etikett-Entwurf (Zutaten, Nährwerte, Pfand).
// Das Team überarbeitet die Texte hier, nicht im JSX.

import { images } from "./images";

export const home = {
  hero: {
    headline: ["Werbung zahlt mit.", "Du trinkst."],
    lead: "Bio-Cold-Brew-Tee in der Glasflasche. Den Preis drücken Marken, die auf der Flasche werben. Die suchen wir uns genau aus.",
    price: "unter 1 €",
    priceNote: "pro Flasche",
    primary: { label: "Zum Shop", href: "/shop" },
    secondary: { label: "Wie geht das?", href: "#warum-werbung" },
    image: images.homeHero,
  },
  whyAds: {
    id: "warum-werbung",
    heading: "Die Werbung zahlt. Nicht du.",
    body: "Auf jeder Flasche gibt es eine Fläche für Anzeigen. Marken buchen sie, und genau dieses Geld fehlt dann auf deinem Kassenzettel. Wie viel die Werbung spart, steht auf jeder Flasche.",
    steps: ["Eine Marke bucht die Fläche", "Ihr Geld senkt den Preis", "Du zahlst unter 1 €"],
    links: [
      { label: "So funktioniert das Modell", href: "/warum-werbung" },
      { label: "Selbst auf die Flasche", href: "/werbekunden" },
    ],
    image: images.homeWhyAds,
  },
  flavors: {
    id: "sorten",
    heading: "Such dir eine aus.",
    intro: "Kalt aufgegossen, ehrlich gesüßt, jede Sorte mit eigener Farbe.",
    linkLabel: "Ansehen",
    allLabel: "Alle Sorten im Shop",
  },
  ingredients: {
    id: "zutaten",
    heading: "Vier Zutaten. Keine Ausreden.",
    body: "Grüntee, kalt aufgegossen, Zitronensaft und ein bisschen Agave. Mehr kommt nicht in die Flasche.",
    ingredientsLabel: "Zutaten",
    ingredients: ["Wasser", "Zitronensaft (4 %)", "Agavendicksaft", "Grüntee (0,6 %)"],
    perBottleLabel: "Pro Flasche (330 ml)",
    perBottle: [
      { label: "Energie", value: "46 kcal" },
      { label: "Koffein", value: "50 mg" },
      { label: "Zucker", value: "12 g" },
    ],
    tableLabel: "Nährwerte pro 100 ml",
    table: [
      { label: "Energie", value: "61 kJ / 14 kcal" },
      { label: "Fett", value: "0 g" },
      { label: "davon gesättigte Fettsäuren", value: "0 g", indent: true },
      { label: "Kohlenhydrate", value: "3,6 g" },
      { label: "davon Zucker", value: "3,5 g", indent: true },
      { label: "Eiweiß", value: "0 g" },
      { label: "Salz", value: "0 g" },
    ],
    image: images.homeIngredients,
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
