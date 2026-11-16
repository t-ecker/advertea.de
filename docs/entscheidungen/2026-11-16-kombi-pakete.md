# Kombi-Pakete im Shop

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/content/bundles.ts`, `src/sections/shop/Bundles.tsx`, `src/lib/useCartLines.ts`, `src/sections/cart/CartView.tsx`, `src/sections/checkout/CheckoutFlow.tsx`, `src/content/shop.ts`

## Entscheidung

- Unter den Einzelflaschen steht eine horizontale Reihe mit fünf Paketen: Probierpaket (3 Sorten, 2,79 €), Sixpack Zitrone (5,49 €), Lernnacht-Kiste (12 × Mate, 10,49 €), Feierabend-Kiste (12 × Kamille, 10,49 €), Großer Kasten (24 gemischt, 19,99 €). Pfand kommt pro Flasche dazu.
- Der Rabatt geht von unserer Marge ab, wie bei anderen Marken. Die Rechnung „0,99 € pro Flasche, Werbung zahlt 0,41 €“ bleibt unverändert.
- Bedienung: Pfeil-Buttons schieben die Reihe um ein Paket (scroll-snap). Das Mausrad scrollt die Seite weiter, Touch und Trackpad können zusätzlich wischen. Ab 640 px Pfeile, darunter nur wischen.
- Im Warenkorb ist ein Paket ein eigener Posten (`paket-<id>`, höchstens 10 gleiche). Pfand, Ersparnis und „ohne Werbung“ rechnen mit der Zahl der Flaschen. „Du sparst“ enthält bei Paketen den Paketrabatt.

## Grund

Mehr Anlass zum Kauf und glaubwürdiger Shop. Pakete zeigen, dass Advertea ein Alltagsgetränk ist, das man kistenweise kauft.
