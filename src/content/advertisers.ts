// Textentwürfe für den Werbekunden-Bereich. Ton: docs/marke.md (Jonas: sachlich, knapp,
// selbstbewusst, Fakten statt Witz). Ansprache: Ihr, wie auf LinkedIn (docs/marke.md).
// Vergleichsmaßstab ist analoge Werbung (Plakat, Flyer), nicht Social Ads
// (docs/entscheidungen/2026-12-15-kampagnen-sprache.md).
//
// Was belegt ist: Werbeanteil und Preise aus priceChart.ts/pricing.ts, Ausschlüsse und
// Verkaufsorte aus docs/marke.md, zwei Anzeigen pro Flasche und QR-Codes aus dem Render ad-*.
// Beispielwerte (fiktive Firma, nicht durch echte Daten belegt): Namen der Formate, Preise pro
// Flasche, Mindestauflage, Laufzeiten, Auswertung per QR-Code.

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
  /** Beispielpreis pro Flasche in Euro */
  price: number;
  /** Druckmaß der Fläche (Annahme, Etikettmaße offen) */
  mm: string;
  /** Mindestgröße des Motivs in Pixeln (300 dpi), legt auch das Seitenverhältnis fest */
  px: { width: number; height: number };
};

// Preise aus der Rückwärtsrechnung (docs/preisrechnung.md): Die ganze Fläche deckt die Lücke
// zwischen Herstellkosten und dem, was vom Kassenpreis ankommt (pricing.adCost, 0,41 €). Die halbe
// Fläche kostet die Hälfte, aufgerundet. Im Werbekunden-Bereich nie die Ersparnis (0,75 €) nennen.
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
    text: "Beide Anzeigen gehören euch: ein großes Motiv oder zwei, die zusammen erzählen",
    price: pricing.adCost,
    mm: "60 × 115 mm",
    px: { width: 710, height: 1360 },
  },
];

// Beispielwerte für die Auflage (Flaschen)
export const circulation = { min: 5000, max: 100000, step: 1000, initial: 10000 } as const;

// Beispielwerte für die Laufzeit in Wochen
export const durations = [4, 8, 12] as const;

const euro = (value: number) => `${formatNumber(value)} €`;
const halfPrice = adFormats[0]?.price ?? 0;
/** Kleinste Kampagne: halbe Fläche auf der Mindestauflage */
const entryBudget = Math.round(circulation.min * halfPrice);

// Vergleich mit analoger Werbung zum selben Budget. Marktpreise, Stand Dezember 2026:
// Flyer: Deutsche Post, Postaktuell an alle Haushalte bis 20 g, rund 0,15 € pro Stück.
// Plakat: Großfläche 8 bis 55 € pro Tag (crossvertise), gerechnet mit 35 € und 10 Tagen.
const FLYER_PRICE = 0.15;
const POSTER_PRICE_PER_DAY = 35;
const POSTER_DAYS = 10;

// Case nochmal.: erfunden, auf der Seite so gekennzeichnet (example.note). Nur die Auflage, Scans,
// Bestellungen und der Warenkorb sind gesetzt, der Rest rechnet sich daraus.
const example = { bottles: 8000, scans: 320, orders: 20, basket: 280 } as const;
const exampleBudget = Math.round(example.bottles * halfPrice);
const exampleRevenue = example.orders * example.basket;
const exampleReturn = exampleRevenue / exampleBudget;
const decimal = (value: number, digits: number) =>
  value.toLocaleString("de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const advertisers = {
  header: {
    photo: images.advertisersHeader,
    heading: ["Werbung, die man", "in der Hand hält"],
    lead: `Werbung auf Getränkeflaschen heißt bei uns: Eure Marke steht auf der Rückseite und trägt ${pricing.adShare} % der Kosten. Dafür trinkt eine junge, nachhaltige Zielgruppe Bio-Tee für ${formatPrice(pricing.shelf)} und weiß, wem sie das verdankt`,
    cta: { label: "Kampagne zusammenstellen", href: "/werbekunden/buchen" },
  },
  model: {
    id: "modell",
    heading: ["Werbung, für die man", "dankbar ist"],
    text: `Werbung ist überall, aber kaum jemand nimmt sie noch wahr. Hier merkt man sie an der Kasse: Die Flasche kostet ${formatPrice(pricing.shelf)} statt ${formatPrice(pricing.withoutAds)}. Und man weiß, wem man das verdankt`,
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
    // Tipps für gute Anzeigen (Empfehlungen, keine Pflicht)
    tips: {
      heading: "Tipps für eure Anzeige",
      items: [
        {
          title: "QR-Code",
          text: "Mit einem eigenen Code seht ihr, wie oft eure Anzeige gescannt wird. So wird Offline messbar",
        },
        {
          title: "Ein Anreiz",
          text: "Ein Rabattcode oder ein Gratis-Test gibt einen Grund, jetzt zu scannen statt irgendwann",
        },
        {
          title: "Kurz und klar",
          text: "Eure Anzeige wird nebenbei gesehen, beim Trinken. Ein klarer Satz und ein Bild wirken mehr als viel Text",
        },
      ],
    },
  },
  comparison: {
    id: "vergleich",
    heading: [`Was ihr für ${euro(entryBudget)}`, "bekommt"],
    lead: "Die Flasche ist die Alternative zu Plakat und Flyer: Sie kostet so viel wie Print und bleibt länger sichtbar",
    items: [
      {
        key: "flyer",
        title: "Flyer an alle Haushalte",
        value: formatNumber(Math.round(entryBudget / FLYER_PRICE)),
        unit: "Flyer, ohne Druck",
        period: "Einmal im Briefkasten",
        text: "Kommt ungefragt und landet oft direkt im Altpapier",
      },
      {
        key: "poster",
        title: "Plakat, Großfläche",
        value: formatNumber(Math.round(entryBudget / (POSTER_PRICE_PER_DAY * POSTER_DAYS))),
        unit: "Flächen, ohne Druck",
        period: `${POSTER_DAYS} Tage am Straßenrand`,
        text: "Wird nur kurz gesehen, im Vorbeifahren",
      },
      {
        key: "bottle",
        title: "Advertea, halbe Fläche",
        value: formatNumber(circulation.min),
        unit: "Flaschen, mit Druck",
        period: `${durations[0]} bis ${durations[durations.length - 1]} Wochen im Verkauf`,
        text: "Wird freiwillig mitgenommen und begleitet die Leute durch ihren Alltag",
      },
    ],
    source: `Gerundet, Stand Dezember 2026. Flyer: Deutsche Post, rund ${formatPrice(FLYER_PRICE)} pro Stück bis 20 g. Plakat: 8 bis 55 € pro Tag und Fläche laut crossvertise, gerechnet mit ${POSTER_PRICE_PER_DAY} €`,
  },
  reach: {
    id: "reichweite",
    heading: ["Jede Flasche", "ist ein Kontakt"],
    lead: "Plakate ziehen vorbei, Flyer landen im Altpapier. Unsere Flasche wird freiwillig mitgenommen. Eure Anzeige steht so lange auf dem Schreibtisch, bis die Flasche leer ist, und ist überall sichtbar, wo getrunken wird",
    items: [
      {
        title: "Zielgruppe",
        text: "Jung, urban, in Ausbildung oder Studium. Kauft bewusst ein und achtet trotzdem auf den Preis",
      },
      {
        title: "Umfeld",
        text: "Bio, Fairtrade, Mehrweg-Glas. Eure Marke steht neben Werten, nicht neben irgendwas",
      },
      {
        title: "Kuratiert",
        text: `Nur Marken, hinter denen wir stehen. Was unseren Werten widerspricht, kommt nicht auf die Flasche, zum Beispiel ${excludedExamplesText}`,
      },
      {
        title: "Kein Streuverlust",
        text: "Ihr bucht Flaschen, keine Briefkästen. Jede gebuchte Flasche wird gekauft und getrunken",
      },
      {
        title: "Positiv besetzt",
        text: "Eure Anzeige ist der Grund für den Preis. Das steht auf jedem Etikett",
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
        text: "Im Buchungstool wählt ihr Format, Sorten, Auflage und Zeitraum und ladet euer Motiv hoch",
      },
      {
        title: "Prüfung und Angebot",
        text: "Wir prüfen, ob Marke und Motiv zu uns passen, und schicken euch ein Angebot mit Preis",
      },
      {
        title: "Druck und Abfüllung",
        text: "Sagt euch das Angebot zu, drucken wir die Etiketten. Eure Anzeige kommt auf die nächste Abfüllung",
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
        answer: `Nur Marken, hinter denen wir stehen. Wir prüfen jede Anfrage einzeln. Ausgeschlossen ist zum Beispiel Werbung für ${excludedExamplesText}. Jede Anzeige ist auf der Flasche klar als Werbung gekennzeichnet.`,
      },
      {
        question: "Warum nicht einfach Instagram-Ads?",
        answer:
          "Das eine ersetzt das andere nicht. Mit Social Ads wollen wir uns gar nicht messen, wir sind die Alternative zu analoger Werbung wie Plakat, Flyer oder Werbebrief. Viele Marken wollen auch offline stattfinden, finden dafür aber keinen Kanal, der ihre Zielgruppe trifft. Unsere Flasche kaufen junge Leute, die bewusst einkaufen, und sie nehmen eure Anzeige mit in ihren Alltag.",
      },
      {
        question: "Wie messen wir den Erfolg?",
        answer:
          "Mit einem QR-Code oder einem Rabattcode auf eurer Anzeige. So seht ihr, wie viele Leute scannen und wie viele bei euch bestellen. Wir empfehlen das jeder Marke.",
      },
      {
        question: "Können wir erst mal klein testen?",
        answer: `Ja. Los geht es ab ${formatNumber(circulation.min)} Flaschen, auf der halben Fläche kostet das ${euro(entryBudget)}. Der Druck der Etiketten ist dabei.`,
      },
      {
        question: "Lohnt sich das für ein lokales Geschäft?",
        answer:
          "Eher nicht. Eine Flasche aus eurer Auflage kann in Hamburg genauso landen wie in München, ihr könnt nicht steuern, in welcher Stadt sie verkauft wird. Am meisten bringt die Anzeige Marken, die man überall kaufen oder online nutzen kann: Apps, Online-Shops, Streaming, überregionale Labels.",
      },
      {
        question: "Wie wird abgerechnet?",
        answer:
          "Pro Flasche der gebuchten Auflage. Ihr zahlt nur für Flaschen, die wirklich abgefüllt werden.",
      },
      {
        question: "Können wir unser Motiv selbst gestalten?",
        answer:
          "Ja. Ihr ladet euer Motiv im Buchungstool hoch und seht es sofort in der Vorschau. Wir prüfen es vor dem Druck.",
      },
    ],
  },
  // Laufband unter dem Kopf: Marken, die schon auf der Flasche werben. Alle erfunden (Hinweis nur
  // im Impressum, wie bei den Partner-Läden).
  // mark: kleines Zeichen vor dem Namen, look: Schriftbild der Wortmarke (References.tsx)
  references: {
    heading: ["Diese Marken", "werben schon"],
    brands: [
      // Diese beiden stehen auf den Flaschen der Website und der Kampagnen
      { name: "nochmal.", mark: "none", look: "bold" },
      { name: "Restlos", mark: "ring", look: "italic" },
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
    // Case aus der LinkedIn-Kampagne. Erfunden, deshalb mit Hinweis am Info-Icon (note) und ohne Zitat
    example: {
      label: "Case: nochmal.",
      heading: `Aus 1 € Werbung wurden ${formatPrice(Math.floor(exampleReturn * 10) / 10)} Umsatz`,
      text: `nochmal. verkauft generalüberholte Technik und wollte Studierende erreichen. Dafür hat die Marke die halbe Rückseite einer Abfüllung gebucht, mit QR-Code und Rabattcode. Am Ende standen ${example.orders} Bestellungen zu je ${euro(example.basket)}`,
      note: {
        label: "Hinweis zum Case",
        text: "Fiktiver Case im Rahmen eines Hochschulprojekts",
      },
      photo: images.advertisersExample,
      stats: [
        { value: formatNumber(example.bottles), label: "Flaschen im Umlauf" },
        { value: euro(exampleBudget), label: "Budget" },
        {
          value: formatNumber(example.scans),
          label: `QR-Scans, ${decimal((example.scans / example.bottles) * 100, 0)} % der Flaschen`,
        },
        { value: euro(exampleRevenue), label: "Umsatz über den Rabattcode" },
      ],
    },
  },
  closing: {
    heading: ["Stellt eure Kampagne", "zusammen"],
    photo: images.advertisersClosing,
    cta: { label: "Zum Buchungstool", href: "/werbekunden/buchen" },
    // Kontakt für Marken, die erst sprechen wollen
    contact: { text: "Lieber erst sprechen? Schreibt uns an", email: site.email },
  },
} as const;

export const booking = {
  header: {
    heading: ["Kampagne", "zusammenstellen"],
    lead: "Fünf Angaben, dann ist eure Anfrage für die Flaschenwerbung fertig. Den Preis für eure Kampagne schicken wir euch als Angebot",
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
      none: "Wählt mindestens eine Sorte",
    },
    period: {
      title: "Zeitraum",
      startLabel: "Start",
      durationLegend: "Laufzeit",
      weeks: (weeks: number) => `${weeks} Wochen`,
    },
    motif: {
      title: "Motiv",
      text: "Nur PNG. Die Datei bleibt in eurem Browser und wird nirgends hochgeladen",
      specHeading: "So groß ist eure Fläche",
      spec: (mm: string, width: number, height: number) =>
        `${mm} · mindestens ${width} × ${height} px`,
      choose: "Motiv auswählen",
      replace: "Anderes Motiv",
      remove: "Entfernen",
      later: "Kein Motiv zur Hand? Ihr könnt es nachreichen",
      ok: (width: number, height: number) => `Passt: ${width} × ${height} px`,
      ratio: (got: string, need: string) =>
        `Das Seitenverhältnis passt nicht: Euer Motiv ist ${got}, die Fläche braucht ${need}. Erst nach dem Zuschneiden kommt es auf die Flasche`,
      crop: "Mittig zuschneiden und ansehen",
      small: (width: number, height: number, minWidth: number, minHeight: number) =>
        `Für den Druck etwas klein: ${width} × ${height} px, empfohlen ab ${minWidth} × ${minHeight} px`,
      cropped: "Zugeschnitten",
      notPng: (name: string) => `${name} ist kein PNG. Bitte wählt eine PNG-Datei`,
      unreadable: "Die Datei ließ sich nicht öffnen. Bitte wählt eine andere PNG-Datei",
    },
  },
  summary: {
    heading: "Eure Kampagne",
    previewEmpty: "Euer Motiv",
    previewAlt: (name: string) => `Vorschau eures Motivs ${name}`,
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
      "Eure Anfrage ist der Startpunkt: Wir melden uns mit einem Angebot und gehen Format, Sorten, Auflage, Zeitraum und Motiv gemeinsam durch. Bis zur Zusage lässt sich alles anpassen",
    cta: "Anfrage senden",
  },
  stop: {
    heading: ["Hier endet", "die Demo"],
    text: "Advertea ist ein Hochschulprojekt der Hochschule Heilbronn. Es gibt noch keine Flaschen, auf die wir euer Motiv drucken könnten",
    points: [
      "Es wurde keine Anfrage gesendet",
      "Euer Motiv hat euren Browser nie verlassen",
      "Eure Auswahl liegt nur in eurem Browser und lässt sich löschen",
    ],
    cta: { label: "Zurück zur Übersicht", href: "/werbekunden" },
    reset: "Auswahl löschen",
    resetDone: "Auswahl gelöscht",
  },
} as const;
