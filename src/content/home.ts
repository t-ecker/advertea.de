// Textentwürfe für die Startseite. Ton: docs/marke.md (Käufer: locker, frech, nie belehrend).
// Fakten nur aus docs/marke.md und dem Etikett-Entwurf (Zutaten, Nährwerte, Pfand).
// Das Team überarbeitet die Texte hier, nicht im JSX.

import { images } from "./images";

export const home = {
  hero: {
    // Zeile 1 steht über der Flasche, Zeile 2 darunter. Zusammen die h1.
    headline: ["Bio unter 1 €.", "Möglich dank Werbung."],
    // Die ganze Flasche ist der Link in den Shop
    bottle: { label: "Zum Shop", href: "/shop" },
  },
  whyAds: {
    id: "warum-werbung",
    heading: ["Die Werbung", "zahlt mit."],
    // Preise in Cent. Rechnung: full − ad = Preis an der Kasse (0,99 €).
    // ad muss zum Etikett im Render passen („1,20 € weniger“)
    price: { full: 219, ad: 120, currency: "€" },
    priceLabels: {
      full: "ohne Werbung",
      ad: "zahlt die Marke, die auf deiner Flasche wirbt",
      you: "zahlst du",
      // Für Screenreader; {full}, {ad}, {you} werden ersetzt
      summary:
        "Ohne Werbung kostet die Flasche {full}. Die Marke, die auf deiner Flasche wirbt, zahlt {ad}. Du zahlst {you}.",
    },
    text: {
      link: { label: "Wie das genau funktioniert", href: "/warum-werbung" },
      afterLink: ", zeigen wir dir hier.",
      lines: ["Und auch deine Marke kann auf die Flasche.", "Jeden Tag in vielen Händen."],
    },
    cta: { label: "Als Marke werben", href: "/werbekunden" },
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
  community: {
    id: "community",
    headline: ["Euer Alltag,", "unsere Flasche."],
    posts: [
      {
        user: "lena.martens",
        likes: "1.284",
        image: images.communityBike,
      },
      {
        user: "jonas.reidt",
        likes: "862",
        image: images.communityPicnic,
      },
      {
        user: "mia_kessler",
        likes: "2.037",
        image: images.communityDesk,
      },
      {
        user: "paul.winkler",
        likes: "541",
        image: images.communityFridge,
      },
    ],
    likesLabel: "Likes",
    platform: "Instagram",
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
