# Versand kostenlos erst ab 6 Flaschen, Fortschrittsbalken im Warenkorb

- Datum: 2026-11-17
- Branch: feat/warenkorb-button
- Betrifft: `src/content/bundles.ts` (`shippingRule`, `shippingFor`, `orderPrice`), `src/lib/useCartLines.ts`, `src/lib/upsell.ts`, `src/sections/cart/CartProgress.tsx`, `src/sections/cart/CartView.tsx`, `src/sections/checkout/CheckoutFlow.tsx`, `src/sections/shop/UpsellOffer.tsx`, `src/content/shop.ts`

## Entscheidung

- Versand Standard kostet 3,90 € unter 6 Flaschen (Einzelflaschen und Sonderpakete zusammen), ab 6 kostenlos. Abholen im Laden ist immer kostenlos.
- Warenkorb: Über der Summe ein Fortschrittsbalken (Akzentfarbe, scaleX mit UI-Feder). Unter 6 Flaschen: „Noch 2 Flaschen bis zum kostenlosen Versand und zum 6er-Preis“. Danach: bis zum nächsten vollen Pack („… dann zählen alle als 12er“). Kein Countdown, keine Knappheit.
- Upsell rechnet mit Versand: 4 Flaschen + 2 sind billiger als 4 Flaschen allein. Der Dialog sagt dann „Versand kostenlos … weil der Versand wegfällt“.
- Der Mengenrabatt bleibt (nur volle Packs, siehe `2026-11-17-mengenrabatt.md`).

## Grund

Online bleibt pro Flasche etwa 0,29 € Marge (keine Handelsspanne, docs/preisrechnung.md), ein Karton kostet etwa 4–6 €. Kostenloser Versand für jede Bestellung macht kleine Bestellungen zum Verlust. Eine Versandgrenze ist der stärkste psychologische Hebel für größere Warenkörbe und kostet uns nichts, große Warenkörbe tragen den Rabatt.
