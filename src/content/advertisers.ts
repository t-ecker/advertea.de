// Textentwürfe für den Werbekunden-Bereich. Ton: docs/marke.md (Jonas: sachlich, knapp,
// selbstbewusst, Fakten statt Witz). Ansprache: Du (wie im Mockup, docs/marke.md).
//
// Was belegt ist: Werbeanteil und Preise aus priceChart.ts/pricing.ts, Ausschlüsse und
// Verkaufsorte aus docs/marke.md, zwei Anzeigen pro Flasche und QR-Codes aus dem Render ad-*.
// Was NICHT belegt ist und deshalb als Beispiel gekennzeichnet bleibt (TODO, siehe
// docs/aufbau.md → Offene Punkte „Werbeformate, Reichweite, Preise“): Namen der Formate,
// Preise pro Flasche, Mindestauflage, Laufzeiten, Auswertung per QR-Code.

import { images } from "./images";
import { pricing } from "./pricing";
import { formatNumber, formatPrice } from "@/lib/format";

export type AdFormat = {
  id: "half" | "full";
  title: string;
  text: string;
  /** TODO: Beispielpreis pro Flasche in Euro */
  price: number;
};

// Preise aus der Rückwärtsrechnung (docs/preisrechnung.md): Die ganze Fläche deckt die Lücke
// zwischen Herstellkosten und dem, was vom Kassenpreis ankommt (pricing.adCost, 0,41 €). Die halbe
// Fläche kostet die Hälfte, aufgerundet. Im Werbekunden-Bereich nie die Ersparnis (0,75 €) nennen.
// TODO: Formate mit dem Team bestätigen
export const adFormats: readonly AdFormat[] = [
  {
    id: "half",
    title: "Halbe Fläche",
    text: "Eine von zwei Anzeigen auf der Rückseite. Die zweite gehört einer anderen geprüften Marke",
    price: Math.ceil((pricing.adCost / 2) * 100) / 100,
  },
  {
    id: "full",
    title: "Ganze Fläche",
    text: "Beide Anzeigen gehören dir: ein großes Motiv oder zwei, die zusammen erzählen",
    price: pricing.adCost,
  },
];

// TODO: Beispielwerte für die Auflage (Flaschen)
export const circulation = { min: 5000, max: 100000, step: 1000, initial: 10000 } as const;

// TODO: Beispielwerte für die Laufzeit in Wochen
export const durations = [4, 8, 12] as const;

const exampleRun = circulation.initial;
const exampleFormat = adFormats[0];

export const advertisers = {
  header: {
    heading: ["Werbung, die man", "in der Hand hält"],
    lead: `Deine Marke steht auf der Rückseite der Flasche und trägt ${pricing.adShare} % ihrer Kosten. Dafür trinkt eine junge, nachhaltige Zielgruppe Bio-Tee für ${formatPrice(pricing.shelf)} und weiß, wem sie das verdankt`,
    cta: { label: "Kampagne zusammenstellen", href: "/werbekunden/buchen" },
  },
  figures: {
    heading: "Das Modell in vier Zahlen",
    items: [
      { value: formatPrice(pricing.adCost), label: "pro Flasche für die ganze Werbefläche" },
      {
        value: `${pricing.adShare} %`,
        label: "der Herstellkosten trägt die Werbefläche",
      },
      // Aus dem Render ad-*: zwei Anzeigen im Werbeblock. TODO: bestätigen
      { value: "2", label: "Anzeigen pro Flasche, mehr Platz verkaufen wir nicht" },
      { value: "3", label: "Branchen bleiben draußen: Fast Fashion, Alkohol, Tabak" },
    ],
  },
  model: {
    id: "modell",
    heading: ["Dein Budget landet", "im Preis"],
    text: "Klassische Werbung kauft Aufmerksamkeit. Hier kauft sie etwas, das die Zielgruppe sofort merkt: Die Flasche wird günstiger. Auf jedem Etikett steht, wie viel die Werbung spart",
    barLabel: `Herstellung und Betrieb einer Flasche: ${formatPrice(pricing.production)}. Der Verkauf für ${formatPrice(pricing.shelf)} trägt nach Steuer und Handel ${formatPrice(pricing.fromSale)}, die Werbefläche ${formatPrice(pricing.adCost)}.`,
    rows: [
      {
        key: "make",
        label: "kostet eine Flasche in Herstellung und Betrieb",
        value: formatPrice(pricing.production),
      },
      {
        key: "sale",
        label: `trägt der Verkauf für ${formatPrice(pricing.shelf)} nach Steuer und Handel`,
        value: `− ${formatPrice(pricing.fromSale)}`,
      },
      { key: "ad", label: "trägt die Werbefläche", value: formatPrice(pricing.adCost) },
    ],
    link: { label: "Die ganze Rechnung", href: "/warum-werbung" },
  },
  formats: {
    id: "formate",
    heading: ["Zwei Formate", "eine Rückseite"],
    lead: "Die Werbefläche sitzt auf der Rückseite, direkt über den Nährwerten. Dort schaut hin, wer die Flasche dreht",
    priceUnit: "pro Flasche",
    minimum: `ab ${formatNumber(circulation.min)} Flaschen`,
    // Sichtbarer Hinweis, solange Formate und Preise nicht festgelegt sind
    exampleNote: "Formate und Preise sind Beispielwerte für dieses Hochschulprojekt",
    bottleAlt:
      "Rückseite der Advertea-Flasche mit zwei Anzeigen übereinander, darunter der Hinweis, dass die Werbung den Preis senkt",
    included: {
      heading: "In jedem Format",
      // TODO: Leistungen bestätigen (QR-Code steht im Render, Auswertung ist Annahme)
      items: [
        {
          title: "QR-Code",
          text: "Jede Anzeige trägt einen eigenen Code. So wird Offline messbar",
        },
        {
          title: "Werte-Check",
          text: "Wir prüfen jede Marke und jedes Motiv, bevor es auf die Flasche kommt",
        },
        {
          title: "Preis-Hinweis",
          text: "Unter den Anzeigen steht, dass die Werbung den Preis senkt",
        },
        { title: "Alle Kanäle", text: "Online-Shop, Supermarkt, Bio-Markt und Café" },
      ],
    },
  },
  reach: {
    id: "reichweite",
    heading: ["Jede Flasche", "ist ein Kontakt"],
    lead: "Kein Feed, kein Überspringen, kein Adblocker. Die Anzeige steht so lange auf dem Schreibtisch, bis die Flasche leer ist",
    items: [
      {
        title: "Zielgruppe",
        text: "Jung, urban, in Ausbildung oder Studium. Kauft bewusst ein und achtet trotzdem auf den Preis",
      },
      {
        title: "Umfeld",
        text: "Bio, Fairtrade, Mehrweg-Glas. Deine Marke steht neben Werten, nicht neben irgendwas",
      },
      {
        title: "Kuratiert",
        text: "Nur geprüfte Marken. Fast Fashion, Alkohol und Tabak sind ausgeschlossen",
      },
      {
        title: "Kein Streuverlust",
        text: "Du buchst Flaschen, nicht Einblendungen. Jede gebuchte Flasche wird gekauft und getrunken",
      },
      {
        title: "Positiv besetzt",
        text: "Deine Anzeige ist der Grund für den Preis. Das steht auf jedem Etikett",
      },
      {
        title: "Dort, wo eingekauft wird",
        text: "Online, im Supermarkt, im Bio-Markt und im Café",
      },
    ],
    example: {
      // Rechenbeispiel aus den Beispielpreisen oben
      heading: "Rechenbeispiel",
      rows: [
        { label: "Auflage", value: `${formatNumber(exampleRun)} Flaschen` },
        {
          label: exampleFormat?.title ?? "",
          value: `${formatPrice(exampleFormat?.price ?? 0)} pro Flasche`,
        },
        { label: "Kontakte, mindestens", value: formatNumber(exampleRun) },
      ],
      total: { label: "Kampagne", value: formatPrice(exampleRun * (exampleFormat?.price ?? 0)) },
      note: "Beispielwerte. Mindestens ein Kontakt pro Flasche: die Person, die sie kauft",
    },
    photo: images.advertisersDesk,
  },
  process: {
    heading: ["In vier Schritten", "auf die Flasche"],
    steps: [
      {
        title: "Format und Auflage wählen",
        text: "Halbe oder ganze Fläche, Sorten, Stückzahl, Zeitraum",
      },
      {
        title: "Motiv hochladen",
        text: "Du gestaltest selbst. Die Maße bekommst du mit der Buchung",
      },
      {
        title: "Werte-Check",
        text: "Wir prüfen Marke und Motiv. Passt es nicht zu uns, sagen wir ab",
      },
      {
        title: "Abfüllen und ausliefern",
        text: "Deine Anzeige geht mit der nächsten Abfüllung in den Handel",
      },
    ],
  },
  faq: {
    heading: "Kurz gefragt",
    items: [
      {
        question: "Wer darf auf der Flasche werben?",
        answer:
          "Marken, die zu unseren Werten passen. Fast Fashion, Alkohol und Tabak sind ausgeschlossen. Jede Anzeige ist auf der Flasche klar als Werbung gekennzeichnet.",
      },
      {
        question: "Wie wird abgerechnet?",
        answer:
          "Pro Flasche der gebuchten Auflage. Du zahlst für Flaschen, die abgefüllt werden, nicht für Einblendungen oder Klicks.",
      },
      {
        question: "Kann ich mein Motiv selbst gestalten?",
        answer:
          "Ja. Du lädst dein Motiv im Buchungstool hoch und siehst es sofort in der Vorschau. Wir prüfen es vor dem Druck.",
      },
      {
        question: "Kann ich wirklich buchen?",
        answer:
          "Noch nicht. Advertea ist ein Hochschulprojekt der Hochschule Heilbronn. Das Buchungstool ist eine Demo, die vor dem Abschluss endet. Es wird nichts gesendet.",
      },
    ],
  },
  closing: {
    heading: ["Stell deine Kampagne", "zusammen"],
    text: "Format, Sorten, Auflage, Motiv. Der Preis rechnet sich mit",
    cta: { label: "Zum Buchungstool", href: "/werbekunden/buchen" },
  },
} as const;

export const booking = {
  header: {
    heading: ["Kampagne", "zusammenstellen"],
    lead: "Fünf Angaben, ein Preis. Das Tool ist eine Demo: Am Ende wird nichts gesendet",
  },
  steps: {
    format: {
      title: "Format",
      priceUnit: "pro Flasche",
    },
    flavors: {
      title: "Sorten und Auflage",
      flavorsLegend: "Auf welchen Sorten?",
      quantityLabel: "Auflage in Flaschen",
      quantity: {
        group: "Auflage",
        less: `${formatNumber(circulation.step)} Flaschen weniger`,
        more: `${formatNumber(circulation.step)} Flaschen mehr`,
      },
      perFlavor: (count: string) => `ca. ${count} pro Sorte`,
      none: "Wähl mindestens eine Sorte",
    },
    period: {
      title: "Zeitraum",
      startLabel: "Start",
      durationLegend: "Laufzeit",
      weeks: (weeks: number) => `${weeks} Wochen`,
    },
    motif: {
      title: "Motiv",
      text: "PNG, JPG oder WebP. Die Datei bleibt in deinem Browser und wird nirgends hochgeladen",
      choose: "Motiv auswählen",
      replace: "Anderes Motiv",
      remove: "Entfernen",
      later: "Kein Motiv zur Hand? Du kannst es nachreichen",
    },
  },
  summary: {
    heading: "Deine Kampagne",
    previewEmpty: "Dein Motiv",
    previewAlt: (name: string) => `Vorschau deines Motivs ${name}`,
    // TODO: Maße der Werbefläche offen (docs/aufbau.md), Vorschau zeigt nur das Seitenverhältnis
    previewNote: "Vorschau im Seitenverhältnis der Werbefläche",
    rows: {
      format: "Format",
      flavors: "Sorten",
      quantity: "Auflage",
      period: "Zeitraum",
      motif: "Motiv",
    },
    motifMissing: "wird nachgereicht",
    flavorsMissing: "keine gewählt",
    bottles: (count: string) => `${count} Flaschen`,
    period: (start: string, weeks: number) => `ab ${start}, ${weeks} Wochen`,
    total: "Kampagnenpreis",
    totalNote: "Beispielpreis, zzgl. MwSt.",
    cta: "Kampagne anfragen",
  },
  stop: {
    heading: ["Hier endet", "die Demo"],
    text: "Advertea ist ein Hochschulprojekt der Hochschule Heilbronn. Es gibt noch keine Flaschen, auf die wir dein Motiv drucken könnten",
    points: [
      "Es wurde keine Anfrage gesendet",
      "Dein Motiv hat deinen Browser nie verlassen",
      "Deine Auswahl liegt nur in deinem Browser und lässt sich löschen",
    ],
    cta: { label: "Zurück zur Übersicht", href: "/werbekunden" },
    reset: "Auswahl löschen",
    resetDone: "Auswahl gelöscht",
  },
} as const;
