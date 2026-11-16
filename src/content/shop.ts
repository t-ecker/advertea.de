// Textentwürfe für Shop, Produktseite, Warenkorb und Checkout.
// Ton: docs/marke.md (Käufer: locker, frech, nie belehrend). Fakten nur aus docs/marke.md,
// flavors.ts, priceChart.ts und dem Etikett (Pfand). Das Team überarbeitet die Texte hier.

import { images } from "./images";
import { pricing } from "./pricing";
import { formatPrice } from "@/lib/format";

/** Größte Menge pro Sorte im Warenkorb (Demo) */
export const MAX_QUANTITY = 24;

export const shop = {
  header: {
    heading: ["Drei Sorten", "ein Preis"],
    lead: "Jede Flasche ist bio, fair gehandelt und kommt im Mehrweg-Glas. Den Rest der Rechnung übernimmt die Werbung auf der Rückseite",
  },
  shelf: {
    id: "sorten",
    heading: "Alle Sorten",
    // Riesenzeile hinter dem Regal
    price: formatPrice(pricing.shelf),
    priceLabel: (price: string) => `Jede Flasche kostet ${price}`,
    perBottle: (volume: number) => `${volume} ml`,
    details: "Zur Sorte",
    add: "In den Warenkorb",
    added: "Im Warenkorb",
    addLabel: (name: string) => `${name} in den Warenkorb`,
    bottleAlt: (name: string) => `Flasche Advertea ${name}`,
  },
  stores: {
    id: "laeden",
    heading: ["Auch im", "Laden"],
    lead: "Advertea steht dort, wo du sowieso einkaufst: im Supermarkt, im Bio-Markt und im Café",
    search: {
      label: "Stadt oder PLZ",
      placeholder: "z. B. Stuttgart oder 74072",
    },
    count: (count: number) => (count === 1 ? "1 Laden" : `${count} Läden`),
    empty: "Hier gibt es uns noch nicht. Online liefern wir überallhin",
    emptyCta: { label: "Zu den Sorten", href: "#sorten" },
    exampleBadge: "Beispiel",
    // TODO: echte Partner-Stores eintragen, dann entfällt der Hinweis
    exampleNote:
      "Die Läden sind Beispiele für dieses Hochschulprojekt. Namen und Adressen sind erfunden",
    carries: "Führt",
  },
} as const;

export const product = {
  // Zusatz pro Sorte: wofür sie gemacht ist (Text, kein Fakt)
  moments: {
    "gruentee-zitrone": "Für die Vorlesung um acht und alles danach",
    "kamille-pfirsich": "Für den Abend, an dem du noch schlafen willst",
    "mate-blutorange": "Für die Lernnacht vor der Abgabe",
  } as Record<string, string>,
  card: {
    price: {
      // „statt 1,74 € ohne Werbung“
      instead: "statt",
      withoutAds: formatPrice(pricing.withoutAds),
      suffix: "ohne Werbung",
      label: (price: string, without: string) =>
        `${price} statt ${without}, die die Flasche ohne Werbung kosten würde`,
    },
    meta: (volume: number) =>
      `${volume} ml Mehrweg-Glas, zzgl. ${formatPrice(pricing.deposit)} Pfand`,
    quantity: { group: "Menge", less: "Eine Flasche weniger", more: "Eine Flasche mehr" },
    add: "In den Warenkorb",
    added: "Liegt im Warenkorb",
    toCart: { label: "Zum Warenkorb", href: "/warenkorb" },
    saved: (amount: string) => `Dank der Werbung sparst du ${amount}`,
    demo: "Demo-Shop: Dein Warenkorb bleibt in deinem Browser",
  },
  nutrition: {
    heading: "Pro Flasche",
    kcal: "kcal",
    sugar: "Zucker",
    caffeine: "Koffein",
  },
  facts: {
    heading: ["Was drin ist", "und was nicht"],
    items: [
      { title: "Bio", text: "Alle Zutaten aus kontrolliert biologischem Anbau" },
      { title: "Fairtrade", text: "Fair gehandelter Tee" },
      { title: "Cold Brew", text: "Kalt aufgegossen statt heiß gekocht" },
      {
        title: "Mehrweg-Glas",
        text: `Zurück in den Laden. ${formatPrice(pricing.deposit)} Pfand`,
      },
    ],
    why: {
      text: "Und der Preis?",
      link: { label: "So zahlt die Werbung mit", href: "/warum-werbung" },
    },
  },
  stores: {
    heading: "In diesen Läden erhältlich",
    all: { label: "Alle Läden", href: "/shop#laeden" },
    more: (count: number) => `und ${count} weitere`,
    /** So viele Läden zeigt die Produktseite */
    limit: 4,
  },
  others: {
    heading: ["Noch nicht", "deins?"],
  },
  bottleAlt: (name: string) => `Flasche Advertea ${name}, Etikett von vorne`,
  // Ein Foto pro Sorte (Slots in images.ts)
  photos: {
    "gruentee-zitrone": images.productZitrone,
    "kamille-pfirsich": images.productKamille,
    "mate-blutorange": images.productMate,
  } as Record<string, (typeof images)[keyof typeof images]>,
} as const;

export const cart = {
  heading: ["Dein", "Warenkorb"],
  empty: {
    heading: ["Noch nichts", "drin"],
    lead: "Drei Sorten warten im Shop. Jede kostet weniger als ein Brötchen beim Bäcker",
    cta: { label: "Zum Shop", href: "/shop" },
  },
  line: {
    quantity: (name: string) => ({
      group: `Menge ${name}`,
      less: "Eine Flasche weniger",
      more: "Eine Flasche mehr",
    }),
    remove: (name: string) => `${name} entfernen`,
    removeShort: "Entfernen",
    each: (price: string) => `${price} pro Flasche`,
  },
  summary: {
    heading: "Summe",
    subtotal: "Zwischensumme",
    deposit: (count: number) => `Pfand (${count} × ${formatPrice(pricing.deposit)})`,
    shipping: "Versand",
    // Kein echter Versand, also auch kein erfundener Preis
    shippingValue: "entfällt in der Demo",
    total: "Gesamt",
    saved: (amount: string) => `Dank der Werbung auf deinen Flaschen sparst du ${amount}`,
    cta: { label: "Zur Kasse", href: "/checkout" },
    back: { label: "Weiter einkaufen", href: "/shop" },
  },
  bottleAlt: (name: string) => `Flasche Advertea ${name}`,
} as const;

export const checkout = {
  heading: ["Fast", "geschafft"],
  lead: "Drei kurze Schritte. Bezahlt wird am Ende nichts, das hier ist eine Demo",
  stepLabel: (index: number, total: number) => `Schritt ${index} von ${total}`,
  edit: "Ändern",
  next: "Weiter",
  steps: {
    address: {
      title: "Wohin damit?",
      fields: {
        firstName: "Vorname",
        lastName: "Nachname",
        email: "E-Mail",
        street: "Straße und Hausnummer",
        zip: "PLZ",
        city: "Stadt",
      },
      hint: "Deine Angaben bleiben auf dieser Seite. Sie werden weder gesendet noch gespeichert",
    },
    shipping: {
      title: "Wie schnell?",
      options: [
        {
          value: "standard",
          title: "Standard",
          text: "Im Mehrweg-Karton, in zwei bis drei Werktagen",
        },
        {
          value: "pickup",
          title: "Abholen im Laden",
          text: "Im Partner-Laden deiner Wahl, ohne Karton",
        },
      ],
      // Kein erfundener Versandpreis
      price: "Demo",
    },
    payment: {
      title: "Wie zahlst du?",
      options: [
        { value: "paypal", title: "PayPal" },
        { value: "card", title: "Kreditkarte" },
        { value: "sepa", title: "Lastschrift" },
        { value: "invoice", title: "Rechnung" },
      ],
      submit: "Weiter zur Zahlung",
    },
  },
  summary: {
    heading: "Deine Bestellung",
    total: "Gesamt inkl. Pfand",
    edit: { label: "Warenkorb ändern", href: "/warenkorb" },
  },
  empty: {
    heading: ["Dein Warenkorb", "ist leer"],
    lead: "Ohne Flaschen gibt es nichts zu bestellen",
    cta: { label: "Zum Shop", href: "/shop" },
  },
  stop: {
    heading: ["Hier ist", "Schluss"],
    text: "Advertea ist ein Hochschulprojekt der Hochschule Heilbronn. Den Tee gibt es noch nicht zu kaufen, also bezahlst du auch nichts",
    points: [
      "Es wurde keine Bestellung ausgelöst",
      "Es wurde keine Zahlung gestartet",
      "Deine Angaben wurden nicht gesendet und nicht gespeichert",
    ],
    cta: { label: "Zurück zur Startseite", href: "/" },
    clear: "Warenkorb leeren",
  },
} as const;
