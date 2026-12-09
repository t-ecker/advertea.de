# A/B-Test: Prozent-Rabatt oder Gratis-Flaschen bei den Paketen

- Datum: 2026-11-23
- Branch: feat/abgabe-polish
- Betrifft: `src/content/bundles.ts`, `src/content/shop.ts`, `src/sections/shop/Bundles.tsx`, `src/app/shop/page.tsx`, `src/sections/shop/UpsellOffer.tsx`

## Entscheidung

- **Hypothese:** Bei gleichem Wert wirkt „1 Flasche gratis“ stärker als „17 % Rabatt“. Die Pille fällt mehr auf, und mehr Leute wählen ein Pack.
- **Eine veränderte Komponente:** die farbige Pille auf den Flaschen der Packs (Sixpack, Kiste, Großer Kasten). A (Standard, `/shop`) zeigt „17 % Rabatt“. B (`/shop?v=b`) zeigt „1 / 2 / 4 Flaschen gratis“. Alles andere ist gleich, auch Preise und Preis pro Flasche. Beim Probierpaket zeigen beide Varianten die Flaschenzahl.
- **Gleiche Preise, damit der Test sauber ist:** Die Packs kosten jetzt genau 6 für 5 (4,95 €), 12 für 10 (9,90 €) und 24 für 20 (19,80 €). Vorher kosteten sie 5,49 €, 10,49 € und 19,99 €. Damit gingen weder die Prozente noch die Gratis-Flaschen glatt auf.
- **Kein Tracking:** Der Query-Parameter ändert nur die Anzeige. Ausgewertet wird mit GazeRecorder (Heatmaps A und B nebeneinander), nicht über Klickzahlen. Die Datenschutzerklärung bleibt richtig.
- Upsell: Fehlt nur eine Flasche bis zum 6er (5 Flaschen kosten so viel wie ein 6er), heißt es jetzt „die kostet dich nichts“ statt „0,00 € weniger“.
- `/shop` wird dadurch dynamisch gerendert (liest `searchParams`).

## Grund

Das Folienbeispiel Rabatt vs. Coupon (Folie 130) überträgt sich direkt auf unser Produkt. Nur eine Komponente ändert sich, und der Wert bleibt gleich. So kann ein Unterschied in der Aufmerksamkeit nur von der Darstellung kommen.

## Nachtrag 09.12.2026: B deutlicher abgesetzt

A und B sahen fast gleich aus, nur der Text in der Pille war anders. B zeigt die Ersparnis jetzt als großen, gedrehten runden Stempel oben rechts am Flaschenbild: „6 für 5“, groß „+1“, darunter „gratis“ (Farbe wie die Pille). A bleibt die kleine Pille unten mit „17 % Rabatt“. Weiterhin ändert sich nur die eine Komponente (Anzeige der Ersparnis); Preise, Bild und Texte sonst sind gleich. Tokens: `--bundle-stamp-*` in `tokens.css`.

Nach dem Test: Die Gewinner-Variante zum Standard machen und `?v=b` entfernen (oder bewusst behalten und hier begründen).
