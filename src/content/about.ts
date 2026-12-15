// Textentwürfe für /ueber-uns. Inhalt aus docs/marke.md (Vision, Mission, Werte).
// Ton: Käufer-Bereich, locker und direkt. Das Team überarbeitet die Texte hier.

import { excludedExamplesText } from "./excluded";
import { images } from "./images";
import { site } from "./site";
import { storeStats } from "./stores";

export const about = {
  header: {
    photo: images.aboutHeader,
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
    photo: images.aboutMission,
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
        text: `Nur Marken, hinter denen wir stehen. Was unseren Werten widerspricht, bleibt draußen, zum Beispiel ${excludedExamplesText}`,
      },
      {
        title: "Chancengleichheit",
        text: "Nachhaltig trinken soll nicht davon abhängen, wie viel jemand verdient",
      },
    ],
  },
  // Firmeninfos: Standort und Gründung. Keine Namen (docs/entscheidungen/2026-11-16-wirkt-wie-echte-firma.md)
  company: {
    id: "heilbronn",
    heading: ["Gemacht in", "Heilbronn"],
    location: {
      photo: images.aboutHeadquarters,
      // Ein Satz, die markierten Teile tragen einen Marker in Sortenfarbe
      story: [
        { text: "Seit " },
        { mark: "2023" },
        { text: " in Heilbronn, heute in " },
        { mark: `${storeStats.cities}+ Städten` },
        { text: " und " },
        { mark: `${storeStats.stores}+ Läden` },
        { text: "." },
      ],
      facts: [
        { title: "Sitz", text: "Weipertstraße 47, 74076 Heilbronn (Bildungscampus)" },
        { title: "Kontakt", text: site.email, href: `mailto:${site.email}` },
      ],
    },
  },
} as const;
