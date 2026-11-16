// Textentwürfe für Shop, Produktseite, Warenkorb und Checkout.
// Ton: docs/marke.md (Käufer: locker, frech, nie belehrend). Fakten nur aus docs/marke.md,
// flavors.ts, priceChart.ts und dem Etikett. Pfand nennen nur Warenkorb und Checkout.
// Das Team überarbeitet die Texte hier.

import { images } from "./images";
import { pricing } from "./pricing";
import { formatPrice } from "@/lib/format";

/** Größte Menge pro Sorte im Warenkorb (Demo) */
export const MAX_QUANTITY = 24;
/** Höchstens so viele gleiche Pakete im Warenkorb */
export const MAX_BUNDLES = 10;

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
    detailsLabel: (name: string) => `Zur Sorte ${name}`,
    bottleAlt: (name: string) => `Flasche Advertea ${name}`,
  },
  // Paket-Vorschläge im Warenkorb und im Pop-up nach „In den Warenkorb“ (Logik: lib/upsell.ts)
  upsell: {
    heading: "Lohnt sich",
    swap: (bottles: number, saving: string) =>
      `Deine ${bottles} Flaschen als Paket. Du sparst ${saving}`,
    upgrade: (missing: string, extra: string, perBottle: string) =>
      `Noch ${missing} dazu, nur ${extra} mehr. Das sind ${perBottle} pro Flasche`,
    missing: (items: readonly { name: string; quantity: number }[]) =>
      items.map((item) => `${item.quantity} × ${item.name}`).join(" und "),
    take: (name: string) => `${name} nehmen`,
    taken: "Paket im Warenkorb",
    sheet: {
      inCart: (quantity: number, name: string) => `${quantity} × ${name} im Warenkorb`,
      toCart: { label: "Zum Warenkorb", href: "/warenkorb" },
      later: "Weiter einkaufen",
      close: "Schließen",
    },
  },
  // Kombi-Pakete unter den Einzelflaschen (Pakete und Preise: bundles.ts)
  bundles: {
    id: "pakete",
    heading: ["Gleich", "auf Vorrat"],
    lead: "Mehr Flaschen, kleinerer Preis. Den Rabatt geben wir von unserer Marge, die Werbung auf der Flasche bleibt dieselbe",
    prev: "Vorheriges Paket",
    next: "Nächstes Paket",
    contents: (items: readonly { name: string; quantity: number }[]) => {
      const first = items[0]?.quantity;
      return items.length > 1 && items.every((item) => item.quantity === first)
        ? `Je ${first} × alle drei Sorten`
        : items.map((item) => `${item.quantity} × ${item.name}`).join(", ");
    },
    regular: (price: string) => `statt ${price}`,
    saving: (price: string) => `Du sparst ${price}`,
    perBottle: (price: string) => `${price} pro Flasche`,
    add: "In den Warenkorb",
    addLabel: (name: string) => `${name} in den Warenkorb`,
    // Liegt das Paket im Warenkorb, wird der Button dazu
    viewCart: { label: "Warenkorb ansehen", href: "/warenkorb" },
  },
  stores: {
    id: "laeden",
    heading: ["Auch im", "Laden"],
    lead: "Advertea steht dort, wo du sowieso einkaufst: im Supermarkt, im Bio-Markt, im Café und im Kiosk um die Ecke",
    search: {
      label: "Stadt oder PLZ",
      placeholder: "z. B. Stuttgart oder 74072",
    },
    count: (count: number) => (count === 1 ? "1 Laden" : `${count} Läden`),
    // Ohne Suche: Verbreitung wie auf Über uns (storeStats)
    total: (stores: number, cities: number) => `Mehr als ${stores} Läden in über ${cities} Städten`,
    // So viele Treffer stehen auf einmal da (auf Höhe des Fotos), der Rest über „Weitere anzeigen“
    pageSize: 11,
    more: "Weitere anzeigen",
    empty: "Hier gibt es uns noch nicht. Online liefern wir überallhin",
    emptyCta: { label: "Zu den Sorten", href: "#sorten" },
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
    meta: (volume: number) => `${volume} ml Mehrweg-Glas`,
    quantity: { group: "Menge", less: "Eine Flasche weniger", more: "Eine Flasche mehr" },
    add: "In den Warenkorb",
    added: "Liegt im Warenkorb",
    // Nach dem Hinzufügen wird der Button dazu, bis man die Menge ändert
    viewCart: { label: "Warenkorb ansehen", href: "/warenkorb" },
    saved: (amount: string) => `Dank der Werbung sparst du ${amount}`,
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
        text: "Zurück in den Laden, wir füllen sie neu",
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
    // Ein Satz mit den zwei anderen Sorten als Pillen: „Noch nicht deins? Probier [A] oder [B]“
    intro: "Noch nicht deins? Probier",
    joiner: "oder",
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
    quantity: (name: string, bundle = false) => ({
      group: `Menge ${name}`,
      less: bundle ? "Ein Paket weniger" : "Eine Flasche weniger",
      more: bundle ? "Ein Paket mehr" : "Eine Flasche mehr",
    }),
    remove: (name: string) => `${name} entfernen`,
    removeShort: "Entfernen",
    each: (price: string) => `${price} pro Flasche`,
    eachBundle: (price: string, bottles: number) => `${price} pro Paket, ${bottles} Flaschen`,
  },
  summary: {
    heading: "Summe",
    subtotal: "Zwischensumme",
    deposit: (count: number) => `Pfand (${count} × ${formatPrice(pricing.deposit)})`,
    shipping: "Versand",
    shippingValue: "kostenlos",
    total: "Gesamt",
    saved: (amount: string) => `Dank der Werbung auf deinen Flaschen sparst du ${amount}`,
    cta: { label: "Zur Kasse", href: "/checkout" },
    back: { label: "Weiter einkaufen", href: "/shop" },
  },
  bottleAlt: (name: string) => `Flasche Advertea ${name}`,
} as const;

export const checkout = {
  heading: ["Fast", "geschafft"],
  lead: "Drei kurze Schritte bis zu deinem Tee",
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
      price: "kostenlos",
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
