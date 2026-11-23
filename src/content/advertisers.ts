// Textentwürfe für den Werbekunden-Bereich. Ton: docs/marke.md (Jonas: sachlich, knapp,
// selbstbewusst, Fakten statt Witz). Ansprache: Du (wie im Mockup, docs/marke.md).
//
// Was belegt ist: Werbeanteil und Preise aus priceChart.ts/pricing.ts, Ausschlüsse und
// Verkaufsorte aus docs/marke.md, zwei Anzeigen pro Flasche und QR-Codes aus dem Render ad-*.
// Was NICHT belegt ist und deshalb als Beispiel gekennzeichnet bleibt (TODO, siehe
// docs/aufbau.md → Offene Punkte „Werbeformate, Reichweite, Preise“): Namen der Formate,
// Preise pro Flasche, Mindestauflage, Laufzeiten, Auswertung per QR-Code.

import { excludedExamplesText } from "./excluded";
import { images } from "./images";
import { site } from "./site";
import { pricing } from "./pricing";
import { storeStats } from "./stores";
import { formatNumber, formatPrice } from "@/lib/format";

export type AdFormat = {
  id: "half" | "full";
  title: string;
  text: string;
  /** TODO: Beispielpreis pro Flasche in Euro */
  price: number;
  /** Druckmaß der Fläche (Annahme, Etikettmaße offen) */
  mm: string;
  /** Mindestgröße des Motivs in Pixeln (300 dpi), legt auch das Seitenverhältnis fest */
  px: { width: number; height: number };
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
    mm: "60 × 55 mm",
    px: { width: 710, height: 650 },
  },
  {
    id: "full",
    title: "Ganze Fläche",
    text: "Beide Anzeigen gehören dir: ein großes Motiv oder zwei, die zusammen erzählen",
    price: pricing.adCost,
    mm: "60 × 115 mm",
    px: { width: 710, height: 1360 },
  },
];

// TODO: Beispielwerte für die Auflage (Flaschen)
export const circulation = { min: 5000, max: 100000, step: 1000, initial: 10000 } as const;

// TODO: Beispielwerte für die Laufzeit in Wochen
export const durations = [4, 8, 12] as const;

export const advertisers = {
  header: {
    photo: images.advertisersHeader,
    heading: ["Werbung, die man", "in der Hand hält"],
    lead: `Deine Marke steht auf der Rückseite der Flasche und trägt ${pricing.adShare} % ihrer Kosten. Dafür trinkt eine junge, nachhaltige Zielgruppe Bio-Tee für ${formatPrice(pricing.shelf)} und weiß, wem sie das verdankt`,
    cta: { label: "Kampagne zusammenstellen", href: "/werbekunden/buchen" },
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
    bottleAlt:
      "Rückseite der Advertea-Flasche mit zwei Anzeigen übereinander, darunter der Hinweis, dass die Werbung den Preis senkt",
    included: {
      heading: "In jedem Format",
      // Kurz als Pillen (Werben-Seite)
      pills: [
        "Eigener QR-Code, offline messbar",
        "Werte-Check vor dem Druck",
        "Preis-Hinweis unter der Anzeige",
        "Online, Supermarkt, Bio-Markt, Café",
      ],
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
    lead: "Kein Feed, kein Überspringen, kein Adblocker. Die Anzeige steht so lange auf dem Schreibtisch, bis die Flasche leer ist, und ist überall sichtbar, wo getrunken wird",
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
        text: `Nur geprüfte Marken. Was unseren Werten widerspricht, kommt nicht auf die Flasche, zum Beispiel ${excludedExamplesText}`,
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
        // Flaschen gehen bundesweit raus: Marken, die man überall kaufen oder online nutzen kann
        title: "Bundesweit, nicht um die Ecke",
        text: `Online und in über ${storeStats.cities} Städten im Handel. Darum passen digitale und überregionale Marken am besten, ein einzelner Laden erreicht seine Kundschaft woanders besser`,
      },
    ],
    // Collage: die Rückseite in verschiedenen Alltagsmomenten (images.ts → adCollage*)
    collage: [
      images.advertisersDesk,
      images.adCollageTram,
      images.adCollageQr,
      images.adCollageCafe,
      images.adCollageFestival,
    ],
  },
  process: {
    heading: ["In vier Schritten", "auf die Flasche"],
    // Wie das Buchungstool (docs/aufbau.md): Anfrage → Prüfung und Angebot → Druck → Verkauf
    steps: [
      {
        title: "Kampagne zusammenstellen",
        text: "Im Buchungstool wählst du Format, Sorten, Auflage und Zeitraum und lädst dein Motiv hoch",
      },
      {
        title: "Prüfung und Angebot",
        text: "Wir prüfen, ob Marke und Motiv zu uns passen, und schicken dir ein Angebot mit Preis",
      },
      {
        title: "Druck und Abfüllung",
        text: "Sagt dir das Angebot zu, drucken wir die Etiketten. Deine Anzeige kommt auf die nächste Abfüllung",
      },
      {
        title: "Im Regal und online",
        text: "Die Flaschen werden im gebuchten Zeitraum bundesweit verkauft, im Handel und in unserem Shop",
      },
    ],
  },
  faq: {
    heading: "Kurz gefragt",
    items: [
      {
        question: "Wer darf auf der Flasche werben?",
        answer: `Marken, die zu unseren Werten passen. Wir prüfen jede Anfrage einzeln. Ausgeschlossen ist zum Beispiel Werbung für ${excludedExamplesText}. Jede Anzeige ist auf der Flasche klar als Werbung gekennzeichnet.`,
      },
      {
        question: "Lohnt sich das für ein lokales Geschäft?",
        answer:
          "Eher nicht. Eine Flasche aus deiner Auflage kann in Hamburg genauso landen wie in München, du kannst nicht steuern, in welcher Stadt sie verkauft wird. Am meisten bringt die Anzeige Marken, die man überall kaufen oder online nutzen kann: Apps, Online-Shops, Streaming, überregionale Labels.",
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
    ],
  },
  // Laufband unter dem Kopf: Marken, die schon auf der Flasche werben. Alle erfunden (Hinweis nur
  // im Impressum, wie bei den Partner-Läden).
  // mark: kleines Zeichen vor dem Namen, look: Schriftbild der Wortmarke (References.tsx)
  references: {
    heading: ["Diese Marken", "zahlen schon mit"],
    brands: [
      { name: "faden & co", mark: "none", look: "lower" },
      { name: "Nordgrat", mark: "peak", look: "caps" },
      { name: "Speiche", mark: "ring", look: "bold" },
      { name: "mild.", mark: "none", look: "lower" },
      { name: "Leselaut", mark: "wave", look: "italic" },
      { name: "Zweitstück", mark: "none", look: "bold" },
      { name: "Hellwerk", mark: "sun", look: "caps" },
      { name: "flimmer", mark: "ring", look: "lower" },
      { name: "Laufwerk", mark: "none", look: "italic" },
      { name: "anders mobil", mark: "peak", look: "bold" },
    ],
  },
  closing: {
    heading: ["Stell deine Kampagne", "zusammen"],
    photo: images.advertisersClosing,
    cta: { label: "Zum Buchungstool", href: "/werbekunden/buchen" },
    // Kontakt für Marken, die erst sprechen wollen
    contact: { text: "Lieber erst sprechen? Schreib uns an", email: site.email },
  },
} as const;

export const booking = {
  header: {
    heading: ["Kampagne", "zusammenstellen"],
    lead: "Fünf Angaben, dann ist deine Anfrage fertig. Den Preis für deine Kampagne schicken wir dir als Angebot",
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
      text: "Nur PNG. Die Datei bleibt in deinem Browser und wird nirgends hochgeladen",
      specHeading: "So groß ist deine Fläche",
      spec: (mm: string, width: number, height: number) =>
        `${mm} · mindestens ${width} × ${height} px`,
      choose: "Motiv auswählen",
      replace: "Anderes Motiv",
      remove: "Entfernen",
      later: "Kein Motiv zur Hand? Du kannst es nachreichen",
      ok: (width: number, height: number) => `Passt: ${width} × ${height} px`,
      ratio: (got: string, need: string) =>
        `Das Seitenverhältnis passt nicht: Dein Motiv ist ${got}, die Fläche braucht ${need}. Erst nach dem Zuschneiden kommt es auf die Flasche`,
      crop: "Mittig zuschneiden und ansehen",
      small: (width: number, height: number, minWidth: number, minHeight: number) =>
        `Für den Druck etwas klein: ${width} × ${height} px, empfohlen ab ${minWidth} × ${minHeight} px`,
      cropped: "Zugeschnitten",
      notPng: (name: string) => `${name} ist kein PNG. Bitte wähl eine PNG-Datei`,
      unreadable: "Die Datei ließ sich nicht öffnen. Bitte wähl eine andere PNG-Datei",
    },
  },
  summary: {
    heading: "Deine Kampagne",
    previewEmpty: "Dein Motiv",
    previewAlt: (name: string) => `Vorschau deines Motivs ${name}`,
    // Annahme: Etikettmaße offen (docs/aufbau.md). Vorschau auf dem Render der Rückseite (Zitrone)
    previewNote: "Vorschau auf der Rückseite. Die Rundung der Flasche ist angenähert",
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
    // Vor „Anfrage senden“: nimmt die Angst, sich festzulegen
    disclaimer:
      "Deine Anfrage ist der Startpunkt: Wir melden uns mit einem Angebot und gehen Format, Sorten, Auflage, Zeitraum und Motiv gemeinsam durch. Bis zur Zusage lässt sich alles anpassen",
    cta: "Anfrage senden",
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
