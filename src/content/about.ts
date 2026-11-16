// Textentwürfe für /ueber-uns. Inhalt aus docs/marke.md (Vision, Mission, Werte).
// Ton: Käufer-Bereich, locker und direkt. Das Team überarbeitet die Texte hier.

import { images } from "./images";

export const about = {
  header: {
    heading: ["Gutes Trinken", "für jeden Geldbeutel"],
    lead: "Advertea ist Bio-Cold-Brew-Tee, den sich alle leisten können. Nicht weil wir sparen, sondern weil die Werbung auf der Flasche mitzahlt",
  },
  // Vision aus docs/marke.md als Leitsatz. Die Wörter füllen sich beim Scrollen
  statement: {
    label: "Unsere Vision",
    lines: ["Niemand soll", "zwischen Preis und", "Nachhaltigkeit", "wählen müssen"],
  },
  mission: {
    id: "mission",
    heading: ["Warum wir das", "machen"],
    paragraphs: [
      "Bio ist oft das, was im Regal eine Reihe höher steht und einen Euro mehr kostet. Wer wenig Geld hat, greift daneben. Nicht aus Überzeugung, sondern weil der Monat lang ist",
      "Wir finden: Das muss nicht so sein.\nHochwertige, nachhaltige Getränke sollen dort stehen, wo man sowieso einkauft, und so viel kosten wie alles andere auch. Den Unterschied zahlt die Werbung auf der Rückseite",
    ],
    link: { label: "So rechnet sich das", href: "/warum-werbung" },
    photo: images.aboutGroup,
  },
  values: {
    id: "werte",
    heading: ["Fünf Dinge", "die für uns gelten"],
    // docs/marke.md → Werte
    items: [
      {
        title: "Zugänglichkeit",
        text: "Advertea gibt es dort, wo du ohnehin einkaufst: online, im Supermarkt, im Bio-Markt, im Café",
      },
      {
        title: "Nachhaltigkeit",
        text: "Bio, Fairtrade, Mehrweg-Glas. Klimaneutral wollen wir bis 2030 sein",
      },
      {
        title: "Transparenz",
        text: "Auf jeder Flasche steht, wie viel die Werbung den Preis senkt",
      },
      {
        title: "Glaubwürdige Werbung",
        text: "Nur Marken, die zu uns passen. Fast Fashion, Alkohol und Tabak bleiben draußen",
      },
      {
        title: "Chancengleichheit",
        text: "Nachhaltig trinken soll nicht davon abhängen, wie viel jemand verdient",
      },
    ],
  },
  closing: {
    heading: ["Genug gelesen", "jetzt probieren"],
    cta: { label: "Zu den Sorten", href: "/shop" },
    bottlesAlt: (names: readonly string[]) => `Die drei Sorten von Advertea: ${names.join(", ")}`,
    brands: {
      text: "Du vertrittst eine Marke?",
      link: { label: "Infos für Werbekunden", href: "/werbekunden" },
    },
  },
} as const;
