# Paket-Vorschläge beim Klick auf „Zur Kasse“

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/lib/upsell.ts`, `src/sections/cart/CheckoutUpsell.tsx`, `src/sections/shop/UpsellOffer.tsx`, `src/components/ui/Dialog.tsx`, `src/sections/product/BuyCard.tsx`, `src/sections/shop/Bundles.tsx`, `src/sections/cart/CartView.tsx`

## Entscheidung

- `lib/upsell.ts` schlägt Pakete aus dem Warenkorb vor, komplett im Browser (Warenkorb im localStorage, kein Server nötig).
  - Umwandeln: Alle Flaschen eines Pakets liegen drin, als Paket günstiger (z. B. 6 × Zitrone → Sixpack, 0,45 € gespart).
  - Aufstocken nur, wenn wenig fehlt: höchstens 15 % des Pakets, mindestens 1 Flasche (6er: 1, 12er: 2, 24er: 4, Probierpaket: 1). Beispiele: 5 × Zitrone → Sixpack, je 1 × zwei Sorten → Probierpaket. 4 × Zitrone ergibt keinen Vorschlag.
- Gefragt wird nur beim Klick auf „Zur Kasse“: Ein Dialog in der Mitte (Seite dahinter abgedunkelt und weichgezeichnet) zeigt höchstens zwei Vorschläge mit Preis bzw. Ersparnis, jeder einzeln annehmbar, darunter „Weiter zur Kasse“. Ohne Vorschlag geht es direkt zur Kasse. Nichts ändert sich ohne Klick.
- Verworfen: Vorschläge dauerhaft im Warenkorb und Pop-up nach „In den Warenkorb“ auf der Produktseite (zu aufdringlich, Vorschläge ergaben nicht immer Sinn).
- Ehrlich: nur echte Ersparnis, kein Countdown, keine Knappheit (Wert „Transparenz“, docs/marke.md).
- „In den Warenkorb“ wird nach dem Hinzufügen zu „Warenkorb ansehen“: auf der Produktseite bis zur nächsten Mengenänderung, bei Paketen solange das Paket im Warenkorb liegt.

## Grund

Ein Vorschlag soll im richtigen Moment kommen und sich für die Kundschaft lohnen.
