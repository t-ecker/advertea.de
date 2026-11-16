# Partner-Läden als großer erzeugter Datensatz

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `scripts/generate-stores.mjs`, `src/content/stores.json`, `src/content/stores.ts`, `src/sections/shop/StoreFinder.tsx`, `src/content/shop.ts`, `src/content/about.ts`

## Entscheidung

- Advertea soll wie ein verbreitetes Produkt wirken, das auch im Kiosk und im Café um die Ecke steht. Neben den 11 von Hand gepflegten Läden stehen rund 680 erzeugte Läden in den größeren Städten Deutschlands (alle Großstädte bis etwa 120.000 Einwohner, dazu Heilbronn und Unistädte).
- Städte und PLZ sind echt, Namen und Adressen erfunden. Ladenarten: Kiosk, Café, Supermarkt, Bio-Markt. Anzahl pro Stadt nach Größe.
- `scripts/generate-stores.mjs` erzeugt `stores.json` mit fester Zufallsquelle (gleiche Liste bei jedem Lauf). Die Datei ist von Prettier ausgenommen.
- Alle Zahlen kommen aus den Daten: `storeStats` rundet ab („über 60 Städte“, „mehr als 600 Läden“). Über uns und die Ladensuche ohne Eingabe zeigen dieselben Werte.
- Die Ladensuche zeigt 11 Treffer auf einmal (auf Höhe des Fotos), „Weitere anzeigen“ holt die nächsten 11.

## Grund

„10 Läden“ passte nicht zu „mehr als 600 Partnerläden“ auf Über uns. Die Suche soll in jeder größeren Stadt etwas finden.
