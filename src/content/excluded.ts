// Branchen, die nicht auf der Flasche werben dürfen (docs/marke.md → Werte → Glaubwürdige Werbung).
// Eine Liste für die ganze Website: Texte nennen Beispiele daraus und sagen, dass es mehr sind,
// „Warum Werbung“ zeigt die ganze Liste. Ändert sich die Liste, nur hier ändern.
// TODO: Liste mit dem Team bestätigen (erweitert am 16.11.2026, vorher nur die ersten drei)
export const excludedIndustries = [
  "Fast Fashion",
  "Alkohol",
  "Tabak",
  "E-Zigaretten",
  "Glücksspiel",
  "Sportwetten",
  "Fossile Energie",
  "Waffen",
  "Sofortkredite",
] as const;

/** Kurzform für Fließtext: die ersten vier als Beispiele, danach „und mehr“ */
export const excludedExamples = `${excludedIndustries.slice(0, 4).join(", ")} und ${excludedIndustries[4]}`;
