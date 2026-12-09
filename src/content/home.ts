// Textentwürfe für die Startseite. Ton: docs/marke.md (Käufer: locker, frech, nie belehrend).
// Fakten nur aus docs/marke.md und dem Etikett-Entwurf (Zutaten, Nährwerte, Pfand).
// Pfand: Betrag nur hier in der FAQ und im Warenkorb (docs/aufbau.md).
// Das Team überarbeitet die Texte hier, nicht im JSX.

import { excludedExamplesText } from "./excluded";
import { images, videos } from "./images";
import { site } from "./site";
import { pricing } from "./pricing";
import { formatPrice } from "@/lib/format";

export const home = {
  hero: {
    // Zeile 1 steht über der Flasche, Zeile 2 darunter. Zusammen die h1.
    headline: ["Bio unter 1 €", "Möglich dank Werbung."],
    // Die ganze Flasche ist der Link in den Shop
    bottle: { label: "Zum Shop", href: "/shop" },
  },
  whyAds: {
    id: "warum-werbung",
    heading: ["Fast die Hälfte", "zahlt die Werbung"],
    // Werte und Winkel des Diagramms: src/content/priceChart.ts
    chart: {
      center: ["Preis ohne", "Werbung"],
      ad: "übernehmen die Marken auf deiner Flasche",
      // Mobil: Beschriftung der gelben Fläche im Diagramm
      adLabel: "Zahlen die Marken",
      you: "zahlst du für den Rest",
      // Für Screenreader (role="img")
      label:
        "So setzt sich der Preis ohne Werbung zusammen: Herstellung und Betrieb 55 Prozent, Handel und Vertrieb 29 Prozent, Mehrwertsteuer 16 Prozent. Davon übernehmen die Marken auf der Flasche 43 Prozent, du zahlst 0,99 Euro.",
    },
    text: {
      lead: "Klingt zu gut?",
      link: { label: "So funktioniert Advertea", href: "/warum-werbung" },
    },
    cta: { label: "Als Marke werben", href: "/werbekunden" },
  },
  flavors: {
    id: "sorten",
    heading: "Such dir einen Geschmack aus",
    linkLabel: "Zur Sorte",
    // Nährwerte pro Flasche, über dem Button
    nutrition: { kcal: "kcal", sugar: "Zucker", caffeine: "Koffein" },
    // Mobil: Slider durch die Sorten
    slider: {
      label: "Sorten",
      slide: (index: number, total: number) => `${index} von ${total}`,
      prev: "Vorherige Sorte",
      next: "Nächste Sorte",
      goTo: (name: string) => `Zu ${name}`,
    },
  },
  sustainability: {
    id: "nachhaltigkeit",
    heading: ["Bio. Fair.", "Mehrweg."],
    points: [
      { title: "Bio", text: "Alle Zutaten aus kontrolliert biologischem Anbau" },
      { title: "Fairtrade", text: "Fair gehandelter Tee" },
      { title: "Mehrweg-Glas", text: "Zurück in den Laden, wir füllen sie neu" },
      { title: "Klimaneutral bis 2030", text: "Unser Ziel, offen dokumentiert" },
    ],
    video: videos.homeSustainability,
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
        user: "noah_kessler",
        likes: "2.037",
        image: images.communityDesk,
      },
      {
        user: "paul.winkler",
        likes: "541",
        image: images.communityStop,
      },
    ],
    likesLabel: "Likes",
    platform: "Instagram",
    // Aktion unter der Collage (Demo: kein echter Gutschein)
    offer:
      "Poste unsere Flasche auf Instagram, verlink uns und hol dir 25 % auf deine nächste Bestellung.",
    // Adresse aus site.ts
    cta: { label: "Folg uns auf Instagram", href: site.social[0].href },
  },
  faq: {
    id: "faq",
    heading: "Noch Fragen?",
    items: [
      {
        question: "Warum ist Advertea so günstig?",
        answer:
          "Weil Marken auf der Flasche werben. Ihr Geld deckt den Unterschied zwischen einem fairen Preis für Bio-Cold-Brew-Tee und dem, was du an der Kasse zahlst. So kostet die Flasche unter 1 €.",
      },
      {
        question: "Wer darf auf der Flasche werben?",
        answer: `Nur Marken, die zu uns passen. Ausgeschlossen ist zum Beispiel Werbung für ${excludedExamplesText}. Jede Anzeige ist klar als Anzeige markiert.`,
      },
      {
        question: "Schmeckt man die Werbung?",
        answer:
          "Nein. Das Rezept bleibt gleich, egal wer gerade auf der Flasche wirbt. Nur das Etikett auf der Rückseite wechselt.",
      },
      {
        question: "Ist Advertea wirklich bio?",
        answer:
          "Ja. Advertea ist Cold-Brew-Tee: kalt aufgegossen, aus Bio-Zutaten. Tee und Zitronen sind bio, der Grüntee ist zusätzlich Fairtrade.",
      },
      {
        question: "Was mache ich mit der leeren Flasche?",
        answer: `Zurückbringen. Die Glasflasche ist Mehrweg: Gib sie im Laden beim Leergut ab, wir füllen sie neu. Beim Kauf kommen ${formatPrice(pricing.deposit)} Pfand dazu, an der Kasse zahlst du also ${formatPrice(pricing.shelf + pricing.deposit)}. Das Pfand bekommst du beim Zurückgeben wieder, der Tee selbst kostet ${formatPrice(pricing.shelf)}.`,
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
