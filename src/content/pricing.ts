/**
 * Preisrechnung für Unterseiten. Nichts Neues: alles folgt aus src/content/priceChart.ts
 * (Werbeanteil 43,1 % am Preis ohne Werbung, 0,99 € an der Kasse) und dem Pfand vom Etikett.
 * Preis ohne Werbung = 0,99 € / (1 − 0,431) = 1,74 €. Ändern sich die Werte dort, rechnet sich
 * hier alles neu.
 */
import { priceChart } from "./priceChart";

const round = (value: number) => Math.round(value * 100) / 100;

// TODO: Preis bestätigen (wie in flavors.ts)
const shelf = 0.99;
const withoutAds = round(shelf / (1 - priceChart.ad.share / 100));

export const pricing = {
  /** Preis an der Kasse */
  shelf,
  /** Preis, den die Flasche ohne Werbung hätte */
  withoutAds,
  /** Betrag, den die Werbung pro Flasche übernimmt */
  adPays: round(withoutAds - shelf),
  /** Werbeanteil in Prozent, gerundet wie auf der Startseite */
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
      amount: round(((segment?.share ?? 0) / 100) * withoutAds),
    };
  }),
} as const;
