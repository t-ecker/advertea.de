# Paket-Vorschläge im Warenkorb und nach dem Hinzufügen

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/lib/upsell.ts`, `src/sections/shop/UpsellOffer.tsx`, `src/components/ui/Sheet.tsx`, `src/sections/product/UpsellSheet.tsx`, `src/sections/product/BuyCard.tsx`, `src/sections/shop/Bundles.tsx`, `src/sections/cart/CartView.tsx`

## Entscheidung

- `lib/upsell.ts` schlägt Pakete aus dem Warenkorb vor. Umwandeln (alle Flaschen eines Pakets liegen schon drin, als Paket günstiger) vor Aufstocken (mindestens ein Viertel liegt drin, die fehlenden Flaschen kosten zusammen weniger als einzeln). Übernehmen ersetzt die Einzelflaschen durch das Paket.
- Warenkorb: Block „Lohnt sich“ unter den Zeilen, höchstens zwei Vorschläge ohne gemeinsame Flaschen.
- Produktseite: Nach „In den Warenkorb“ öffnet sich ein Sheet (mobil von unten, wegwischbar; Desktop Karte unten rechts) mit dem passenden Vorschlag. Höchstens einmal pro Sorte und Besuch (sessionStorage).
- Ehrlich: nur echte Ersparnis, kein Countdown, keine Knappheit (Wert „Transparenz“, docs/marke.md).
- „In den Warenkorb“ wird nach dem Hinzufügen zu „Warenkorb ansehen“: auf der Produktseite bis zur nächsten Mengenänderung, bei Paketen solange das Paket im Warenkorb liegt.

## Grund

Mehr verkaufen, ohne zu drängen: Der Vorschlag zeigt immer, was es kostet oder spart.
