/**
 * Preisrechnung (ausführlich: docs/preisrechnung.md). Alles folgt aus src/content/priceChart.ts
 * (Anteile am Preis ohne Werbung: Herstellung 54,6 %, Handel 29,4 %, Mehrwertsteuer 16 %,
 * Werbeanteil 43,1 %), dem Verkaufspreis 0,99 € und dem Pfand vom Etikett.
 *
 * Rückwärts vom Verkaufspreis:
 *   0,99 € an der Kasse − Mehrwertsteuer − Handelsspanne = 0,54 €, die beim Hersteller ankommen.
 *   Herstellung und Betrieb kosten 0,95 € pro Flasche. Die Lücke von 0,41 € zahlt die Werbung.
 * Die Kundschaft spart trotzdem 0,75 € (ohne Werbung 1,74 €), weil auf den Werbebetrag weder
 * Handelsspanne noch Mehrwertsteuer kommen.
 *
 * Wer was sieht: Käufer-Seiten nennen die Ersparnis (saving, 0,75 €). Der Werbekunden-Bereich
 * nennt nur, was eine Marke zahlt (adCost, 0,41 €), nie die 0,75 €.
 * Ändern sich die Werte in priceChart.ts, rechnet sich hier alles neu.
 */
import { priceChart } from "./priceChart";

const round = (value: number) => Math.round(value * 100) / 100;
const share = (key: "make" | "trade" | "tax") =>
  (priceChart.segments.find((segment) => segment.key === key)?.share ?? 0) / 100;

// TODO: Preis bestätigen (wie in flavors.ts)
const shelf = 0.99;
/** Preis an der Kasse ohne Werbung (exakt) */
const withoutAdsExact = shelf / (1 - priceChart.ad.share / 100);
/** Herstellung und Betrieb pro Flasche (exakt) */
const productionExact = share("make") * withoutAdsExact;
/** Handelsspanne in Prozent vom Nettopreis: Anteil Handel / Anteil ohne Steuer */
const tradeMargin = share("trade") / (1 - share("tax"));
/** Vom Kassenpreis 0,99 € kommt nach Steuer und Handel beim Hersteller an (exakt) */
const fromSaleExact = shelf * (1 - share("tax")) * (1 - tradeMargin);

export const pricing = {
  /** Preis an der Kasse */
  shelf,
  /** Preis, den die Flasche ohne Werbung an der Kasse hätte */
  withoutAds: round(withoutAdsExact),
  /** Was die Kundschaft pro Flasche spart (nur auf Käufer-Seiten zeigen) */
  saving: round(withoutAdsExact - shelf),
  /** Herstellung und Betrieb pro Flasche */
  production: round(productionExact),
  /** Was vom Kassenpreis nach Steuer und Handel beim Hersteller ankommt */
  fromSale: round(fromSaleExact),
  /** Was eine Marke pro Flasche für beide Anzeigen zahlt (die Lücke) */
  adCost: round(productionExact - fromSaleExact),
  /** Handelsspanne in Prozent vom Nettopreis, gerundet */
  tradeMarginPercent: Math.round(tradeMargin * 100),
  /** Werbeanteil in Prozent, gerundet wie auf der Startseite (gilt am Preis und an den Kosten) */
  adShare: priceChart.ad.display,
  /** Werbeanteil in Prozent, exakt (für die Breite der Werbefläche im Balken) */
  adShareExact: priceChart.ad.share,
  /** Mehrweg-Pfand pro Flasche (Etikett) */
  deposit: 0.15,
  /** Kostenanteile am Preis ohne Werbung in Euro, Reihenfolge wie im Balken */
  parts: (["tax", "make", "trade"] as const).map((key) => {
    const segment = priceChart.segments.find((s) => s.key === key);
    return {
      key,
      label: segment?.label ?? "",
      share: segment?.share ?? 0,
      display: segment?.display ?? "",
      color: segment?.color ?? "--color-chart-make",
      amount: round(((segment?.share ?? 0) / 100) * withoutAdsExact),
    };
  }),
  /** Herstellkosten pro Flasche als Balken: was der Verkauf trägt, Rest trägt die Werbung */
  costParts: [
    {
      key: "sale",
      share: (fromSaleExact / productionExact) * 100,
      color: "--color-chart-make",
    },
  ] as const,
} as const;
