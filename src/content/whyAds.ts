// Textentwürfe für /warum-werbung (vertieft Sektion 2 der Startseite). Ton: Käufer, locker und
// direkt, nie entschuldigend (docs/marke.md). Zahlen nur aus priceChart.ts über pricing.ts.

import { pricing } from "./pricing";
import { formatPrice } from "@/lib/format";

export const whyAdsPage = {
  header: {
    // Headline aus dem Mockup (docs/marke.md), als zwei Zeilen ohne Schlusspunkte
    heading: ["Werbung zahlt mit", "Du trinkst"],
    lead: `Bio-Tee im Mehrweg-Glas für ${formatPrice(pricing.shelf)} geht nur, wenn jemand den Rest übernimmt. Bei uns sind das die Marken auf der Rückseite. Hier ist die ganze Rechnung`,
  },
  story: {
    id: "rechnung",
    heading: ["Die Rechnung", "einer Flasche"],
    barLabel: `Preis einer Flasche ohne Werbung: ${formatPrice(pricing.withoutAds)}. Dank der Werbung sparst du ${formatPrice(pricing.saving)} und zahlst ${formatPrice(pricing.shelf)}.`,
    steps: [
      {
        key: "without",
        value: formatPrice(pricing.withoutAds),
        label: "würde die Flasche ohne Werbung kosten",
      },
      {
        key: "ad",
        value: `− ${formatPrice(pricing.saving)}`,
        label: `sparst du, weil die Marken auf der Rückseite mitzahlen. Das sind ${pricing.adShare} %`,
      },
      {
        key: "shelf",
        value: formatPrice(pricing.shelf),
        label: "zahlst du an der Kasse",
      },
    ],
  },
  back: {
    id: "rueckseite",
    heading: ["Dreh die Flasche", "einfach um"],
    lead: "Vorne steht, was drin ist. Hinten steht, wer mitzahlt. Mehr Werbung gibt es nicht: keine Banner, keine Pop-ups, keine Daten von dir",
    bottleAlt:
      "Rückseite der Advertea-Flasche mit zwei Anzeigen und dem Hinweis, dass die Werbung den Preis senkt",
    items: [
      {
        title: "Du siehst, wer zahlt",
        text: "Jede Anzeige ist als Werbung gekennzeichnet. Auf dem Etikett steht, wie viel sie dir spart",
      },
      {
        title: "Das Rezept bleibt gleich",
        text: "Egal wer gerade wirbt: Im Glas ändert sich nichts. Nur das Etikett auf der Rückseite wechselt",
      },
      {
        title: "Kein Kleingedrucktes",
        text: "Du kaufst eine Flasche Tee. Kein Abo, kein Konto, keine App",
      },
      {
        title: "Bio bleibt bio",
        text: "Die Werbung senkt den Preis, nicht den Anspruch: Bio, Fairtrade, Mehrweg-Glas",
      },
    ],
  },
  excluded: {
    heading: ["Nicht jede Marke", "darf mitzahlen"],
    lead: "Wir prüfen, wer auf die Flasche kommt. Drei Branchen bleiben draußen, egal was sie bieten",
    // docs/marke.md → Werte → Glaubwürdige Werbung
    items: ["Fast Fashion", "Alkohol", "Tabak"],
    label: "Ausgeschlossen:",
  },
  closing: {
    heading: ["Schmeckt nach Tee", "nicht nach Werbung"],
    cta: { label: "Zum Shop", href: "/shop" },
    brands: {
      text: "Du willst mitzahlen?",
      link: { label: "Infos für Marken", href: "/werbekunden" },
    },
  },
} as const;
