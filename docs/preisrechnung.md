# Preisrechnung

Wie aus 0,99 € an der Kasse der Preis für Werbekunden wird. Code: `src/content/pricing.ts`, Ausgangswerte: `src/content/priceChart.ts` (Diagramm der Startseite). Ändert sich dort ein Wert, rechnet sich alles neu.

Ursprüngliche Rechnung des Teams: `flasche Render/_sektion2/preisrechnung.md` (Annahmen: Herstellkosten 0,95 €, Handelsspanne 35 % vom Netto-VK, MwSt 19 %). Diese Datei rechnet dasselbe aus den Diagramm-Anteilen nach und kommt auf dieselben Zahlen.

## Ausgangswerte

| Wert                                               | Betrag | Quelle                                    |
| -------------------------------------------------- | ------ | ----------------------------------------- |
| Verkaufspreis an der Kasse                         | 0,99 € | fest gesetzt (TODO: bestätigen)           |
| Anteil Herstellung & Betrieb am Preis ohne Werbung | 54,6 % | `priceChart.ts`                           |
| Anteil Handel & Vertrieb                           | 29,4 % | `priceChart.ts`                           |
| Anteil Mehrwertsteuer                              | 16,0 % | `priceChart.ts` (19 % auf den Nettopreis) |
| Werbeanteil                                        | 43,1 % | `priceChart.ts`                           |

## Rückwärts vom Verkaufspreis

| Schritt                                                 | Betrag     |
| ------------------------------------------------------- | ---------- |
| Kassenpreis                                             | 0,99 €     |
| − Mehrwertsteuer (16 % vom Bruttopreis)                 | − 0,16 €   |
| = Nettopreis                                            | 0,83 €     |
| − Handelsspanne (35 % vom Nettopreis = 29,4 / 84)       | − 0,29 €   |
| = kommt beim Hersteller an                              | **0,54 €** |
| Herstellung und Betrieb pro Flasche (54,6 % von 1,74 €) | 0,95 €     |
| **Lücke = Preis der ganzen Werbefläche**                | **0,41 €** |

Die halbe Fläche (eine von zwei Anzeigen) kostet die Hälfte, aufgerundet: **0,21 €**.

## Warum die Kundschaft trotzdem 0,75 € spart

Ohne Werbung müsste der Hersteller 0,95 € bekommen. Darauf kämen Handelsspanne und Mehrwertsteuer: 0,95 € ÷ 0,65 ÷ 0,84 ≈ **1,74 €** an der Kasse. Mit Werbung sind es 0,99 €, also **0,75 € weniger**.

Die 0,41 € der Werbekunden wirken an der Kasse fast doppelt (Faktor ≈ 1,83), weil auf sie weder Handelsspanne noch Steuer aufgeschlagen werden. Die 43 % gelten in beiden Sichten: Die Werbung trägt 43 % der Herstellkosten, und die Flasche ist 43 % günstiger als ohne Werbung.

## Wer welche Zahl sieht

| Bereich                                          | Zeigt                                                         | Feld in `pricing.ts`               |
| ------------------------------------------------ | ------------------------------------------------------------- | ---------------------------------- |
| Käufer (Shop, Produkt, Warenkorb, Warum Werbung) | 1,74 € ohne Werbung, **du sparst 0,75 €**                     | `withoutAds`, `saving`             |
| Werbekunden (Infos, Buchung)                     | 0,95 € Kosten, 0,54 € aus dem Verkauf, **0,41 € pro Flasche** | `production`, `fromSale`, `adCost` |

Im Werbekunden-Bereich steht die Ersparnis von 0,75 € nicht. Die beiden Kassenpreise (0,99 € statt 1,74 €) dürfen dort stehen, wie auf LinkedIn. Auf Käufer-Seiten heißt es „du sparst“, nicht „die Werbung übernimmt 0,75 €“, denn die Marken zahlen 0,41 €.

## Offen

- Verkaufspreis 0,99 € und die Anteile aus dem Diagramm sind Annahmen des Teams für das Hochschulprojekt.
- Alle Etiketten (Zitrone, Kamille & Pfirsich, Mate & Blutorange) und alle Renders der Website sagen hinten „Dadurch ist deine Flasche 43 % günstiger“. Das passt zu dieser Rechnung.
- Überholt: Die Entscheidung vom 11.11. (`entscheidungen/2026-11-11-warum-werbung-rechnung-und-klammer.md`) nennt noch 2,19 € − 1,20 € = 0,99 €, passend zu einem frühen Render der Werbeseite (`flasche Render/_sektion2/flasche-werbeseite.png`, Anzeigen NABE und Kletterhalle Kante, „1,20 € weniger“). Dieses Render nutzt die Website nicht mehr. Es gilt diese Rechnung.
