// Textentwürfe für Shop, Produktseite, Warenkorb und Checkout.
// Ton: docs/marke.md (Käufer: locker, frech, nie belehrend). Fakten nur aus docs/marke.md,
// flavors.ts, priceChart.ts und dem Etikett. Pfand nennen nur Warenkorb und Checkout.
// Das Team überarbeitet die Texte hier.

import { images, type ImageSlot } from "./images";
import { pricing } from "./pricing";
import { formatPrice } from "@/lib/format";

/** Größte Menge pro Sorte im Warenkorb (Demo) */
export const MAX_QUANTITY = 24;
/** Höchstens so viele gleiche Pakete im Warenkorb */
export const MAX_BUNDLES = 10;

/** „sechste“, „zwölfte“ …: die Flasche, die im vollen Pack gratis ist. Über 24 als Zahl („30.“) */
const ORDINALS: Record<number, string> = {
  6: "sechste",
  12: "zwölfte",
  18: "achtzehnte",
  24: "vierundzwanzigste",
};
const freeBottle = (bottles: number) => ORDINALS[bottles] ?? `${bottles}.`;
const bottlesText = (missing: number) => (missing === 1 ? "eine Flasche" : `${missing} Flaschen`);

export const shop = {
  header: {
    // Kleine Zeile über dem Riesenpreis (h1): Der Preis ist die eigentliche Überschrift
    heading: "Drei Sorten Bio-Eistee, ein Preis",
  },
  shelf: {
    id: "sorten",
    heading: "Alle Sorten",
    // Riesenzeile hinter dem Regal
    price: formatPrice(pricing.shelf),
    priceLabel: (price: string) => `Jede Flasche kostet ${price}`,
    details: "Zur Sorte",
    detailsLabel: (name: string) => `Zur Sorte ${name}`,
    bottleAlt: (name: string) => `Flasche Advertea ${name}`,
    // Zeile unter den Sorten
    why: {
      text: "Warum so günstig? Die Rückseite jeder Flasche ist Werbefläche.",
      link: { label: "So funktioniert’s", href: "/warum-werbung" },
    },
  },
  // Paket-Vorschläge beim Klick auf „Zur Kasse“ (Logik: lib/upsell.ts)
  upsell: {
    // Bis zum nächsten vollen Pack fehlen 1–2 Flaschen
    fill: {
      title: (bottles: number, freeShipping: boolean) =>
        freeShipping ? "Versand kostenlos" : `Die ${freeBottle(bottles)} Flasche gratis`,
      more: (missing: number, bottles: number, extra: string) =>
        `Noch ${bottlesText(missing)} dazu, dann ist die ${freeBottle(bottles)} gratis. Zusammen nur ${extra} mehr`,
      less: (missing: number, amount: string, freeShipping: boolean) =>
        `Noch ${missing === 1 ? "eine Flasche" : `${missing} Flaschen`} dazu, und du zahlst sogar ${amount} weniger als jetzt${freeShipping ? ", weil der Versand wegfällt" : ""}`,
      // Die fehlende Flasche ist im Pack gratis (5 Flaschen kosten so viel wie ein 6er)
      free: (missing: number) =>
        `Noch ${missing === 1 ? "eine Flasche" : `${missing} Flaschen`} dazu, ${missing === 1 ? "die kostet" : "die kosten"} dich nichts`,
      legend: "Welche Sorte?",
      // Sorte steht schon neben der Auswahl, der Button bleibt kurz (eine Zeile)
      take: (missing: number) => (missing === 1 ? "Flasche dazu" : `${missing} Flaschen dazu`),
      // Für Screenreader mit Sorte
      takeLabel: (missing: number, name: string) => `${missing} × ${name} dazu`,
    },
    // Einzelflaschen werden zum Probierpaket
    trial: {
      swap: (saving: string) => `Je eine Flasche jeder Sorte als Paket. Du sparst ${saving}`,
      upgrade: (name: string, extra: string) =>
        `Noch ${name} dazu, nur ${extra} mehr. Dann hast du alle drei Sorten als Paket`,
      // Durch die fehlende Sorte fällt der Versand weg: am Ende günstiger oder gleich teuer
      upgradeLess: (name: string, amount: string) =>
        `Noch ${name} dazu, und du zahlst sogar ${amount} weniger, weil der Versand wegfällt. Dann hast du alle drei Sorten als Paket`,
      upgradeFree: (name: string) =>
        `Noch ${name} dazu, die kostet dich nichts. Dann hast du alle drei Sorten als Paket`,
      take: (name: string) => `${name} nehmen`,
    },
    taken: "Liegt im Warenkorb",
    // Pop-up beim Klick auf „Zur Kasse“, wenn ein Paket sich lohnt
    checkout: {
      title: "Kurz bevor du zahlst",
      lead: "So wird deine Bestellung günstiger:",
      continue: "Weiter zur Kasse",
      // Solange kein Vorschlag angenommen ist: ablehnen als Nebenaktion
      skip: "Nein danke, zur Kasse",
      close: "Schließen",
    },
  },
  // Kombi-Pakete unter den Einzelflaschen (Pakete und Preise: bundles.ts)
  bundles: {
    id: "pakete",
    heading: ["Gleich", "auf Vorrat"],
    lead: "Mehr Flaschen, kleinerer Preis",
    prev: "Vorheriges Paket",
    next: "Nächstes Paket",
    contents: (items: readonly { name: string; quantity: number }[]) => {
      const first = items[0]?.quantity;
      return items.length > 1 && items.every((item) => item.quantity === first)
        ? `Je ${first} × alle drei Sorten`
        : items.map((item) => `${item.quantity} × ${item.name}`).join(", ");
    },
    // Bildfläche: Preis pro Flasche groß, darunter der Einzelpreis zum Vergleich
    perBottle: "pro Flasche",
    instead: "statt",
    // Kleine Pille mit der Flaschenzahl auf den Flaschen (Probierpaket)
    sticker: (count: number) => `${count} Flaschen`,
    // A/B-Test (/shop?v=b): Dieselbe Ersparnis als Pille mit Prozent (A) oder als großer Stempel
    // mit Gratis-Flaschen (B) (docs/entscheidungen/2026-11-23-ab-test-pakete.md)
    stickerA: (percent: number) => `${percent} % Rabatt`,
    stampB: {
      deal: (size: number, paid: number) => `${size} für ${paid}`,
      free: (free: number) => `+${free}`,
      label: "gratis",
      aria: (size: number, paid: number, free: number) =>
        `${size} für ${paid}: ${free === 1 ? "1 Flasche" : `${free} Flaschen`} gratis`,
    },
    forBottles: (count: number) => `für ${count} Flaschen`,
    // Grundpreis pro Liter (Preisangabenverordnung). Pfand erst im Warenkorb
    meta: (perLiter: string) => `${perLiter}/l`,
    add: "In den Warenkorb",
    addLabel: (name: string) => `${name} in den Warenkorb`,
    added: "Liegt im Warenkorb",
    // Sortenwahl bei Sixpack, Kiste und Kasten
    flavorLegend: (name: string) => `Sorte für ${name}`,
    mixed: "Gemischt",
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
    // So viele Treffer stehen auf einer Seite, die Pfeile blättern (die Liste wird ersetzt)
    pageSize: 6,
    page: (page: number, pages: number) => `Seite ${page} von ${pages}`,
    prev: "Vorherige Läden",
    next: "Nächste Läden",
    empty: "Hier gibt es uns noch nicht. Online liefern wir überallhin",
    emptyCta: { label: "Zu den Sorten", href: "#sorten" },
    carries: "Führt",
  },
} as const;

// Landing Page /probieren (Instagram-Kampagne): Paket aus bundles.ts, der Klick legt es in den
// Warenkorb und löst den Versand-Code gleich mit ein. Wortlaut wie im Reel „Probierpaket“
export const trial = {
  heading: ["Alle 3 Sorten", "einmal probieren"],
  lead: "Je eine Flasche Grüntee Zitrone, Kamille & Pfirsich und Mate & Blutorange. Der Versand ist gratis, gesponsert von nochmal.",
  meta: (bottles: number, perLiter: string) => `für ${bottles} Flaschen · ${perLiter}/l`,
  cta: "Probierpaket bestellen",
  code: "Den Code für den Versand lösen wir für dich ein",
} as const;

export const product = {
  // Zusatz pro Sorte: wofür sie gemacht ist (Text, kein Fakt)
  moments: {
    "gruentee-zitrone": "Für die Vorlesung um acht und alles danach",
    "kamille-pfirsich": "Für ruhige Abende und lange Sonntage",
    "mate-blutorange": "Für die Lernnacht vor der Abgabe und die Party danach",
  } as Record<string, string>,
  card: {
    // Produktart unter dem Sortennamen
    kind: "Bio-Cold-Brew-Tee",
    price: {
      // „statt 1,74 € ohne Werbung“
      instead: "statt",
      withoutAds: formatPrice(pricing.withoutAds),
      suffix: "ohne Werbung",
      label: (price: string, without: string) =>
        `${price} statt ${without}, die die Flasche ohne Werbung kosten würde`,
    },
    // Füllmenge und Grundpreis pro Liter (Preisangabenverordnung), nur hier, wo man kaufen kann
    meta: (volume: number, perLiter: string) => `${volume} ml Mehrweg-Glas · ${perLiter}/l`,
    quantity: { group: "Menge", less: "Eine Flasche weniger", more: "Eine Flasche mehr" },
    add: "In den Warenkorb",
    added: "Liegt im Warenkorb",
    // Nach dem Hinzufügen wird der Button dazu, bis man die Menge ändert
    viewCart: { label: "Warenkorb ansehen", href: "/warenkorb" },
    saved: (amount: string) => `Dank der Werbung sparst du ${amount}`,
  },
  nutrition: {
    heading: (volume: number) => `Pro Flasche · ${volume} ml`,
    kcal: "kcal",
    gram: "g",
    milligram: "mg",
    sugar: "Zucker",
    caffeine: "Koffein",
  },
  others: {
    // Ein Satz mit den zwei anderen Sorten als Pillen: „Noch nicht deins? Probier [A] oder [B]“
    intro: "Noch nicht deins? Probier",
    joiner: "oder",
  },
  bottleAlt: (name: string) => `Flasche Advertea ${name}, Etikett von vorne`,
  // Zwei Fotos pro Sorte im Slider, je eine Hälfte des Satzes (moments)
  photos: {
    "gruentee-zitrone": [images.productZitrone, images.productZitroneSport],
    "kamille-pfirsich": [images.productKamille, images.productKamilleSonntag],
    "mate-blutorange": [images.productMate, images.productMateParty],
  } as Record<string, readonly ImageSlot[]>,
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
    // Volle Packs aus allen Einzelflaschen, z. B. „Mengenrabatt (12er + 6er)“ (content/bundles.ts)
    discount: (packs: string) => `Mengenrabatt (${packs})`,
    discountValue: (amount: string) => `−${amount}`,
    deposit: (count: number) => `Pfand (${count} × ${formatPrice(pricing.deposit)})`,
    shipping: "Versand",
    shippingFree: "kostenlos",
    // Rabattcode unter der Summe (Demo, Code und Regel: content/bundles.ts). Den Code gibt es
    // auf unserem Instagram
    promo: {
      label: "Rabattcode",
      placeholder: "Code von Instagram",
      apply: "Einlösen",
      invalid: "Den Code kennen wir nicht. Den richtigen findest du auf unserem Instagram",
      // Eingelöst: steht statt des Felds unter der Summe
      applied: (code: string) => `${code}: Versand gratis`,
      remove: "Code entfernen",
    },
    // Fortschritt über der Summe (CartProgress): erst bis zum kostenlosen Versand, dann bis zum
    // nächsten vollen Pack. Ehrlich: nur Hinweis, kein Countdown
    progress: {
      shipping: (missing: number, alsoPack: boolean) =>
        `Noch ${bottlesText(missing)}, dann ist der Versand kostenlos${alsoPack ? ` und die ${freeBottle(6)} gratis` : ""}`,
      pack: (missing: number, bottles: number) =>
        `Versand kostenlos. Noch ${bottlesText(missing)}, dann ist die ${freeBottle(bottles)} gratis`,
      done: "Versand kostenlos, jede sechste Flasche gratis",
      doneShipping: "Versand kostenlos",
      label: (count: number, goal: number) => `${count} von ${goal} Flaschen`,
    },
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
      free: "kostenlos",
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
