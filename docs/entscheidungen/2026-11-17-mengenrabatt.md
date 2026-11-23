# Mengenrabatt statt fester Sortenpakete

- Datum: 2026-11-17
- Branch: feat/warenkorb-button
- Betrifft: `src/content/bundles.ts`, `src/lib/useCartLines.ts`, `src/lib/upsell.ts`, `src/lib/cart.ts`, `src/sections/shop/Bundles.tsx`, `src/sections/shop/UpsellOffer.tsx`, `src/sections/cart/CartView.tsx`, `src/sections/cart/CheckoutUpsell.tsx`, `src/sections/checkout/CheckoutFlow.tsx`, `src/components/ui/FlavorPicker.tsx`, `src/components/ui/AddToCartButton.tsx`
- Ersetzt: `2026-11-16-kombi-pakete.md` (Paketliste), `2026-11-16-paket-vorschlaege.md` (Vorschlagsregeln)

## Entscheidung

- Mengenrabatt auf Einzelflaschen, Sorten egal, nur für volle Packs: Die Flaschen werden zu 24ern (19,99 €), 12ern (10,49 €) und 6ern (5,49 €) (Preise seit 23.11.2026: 19,80 €, 9,90 €, 4,95 €, siehe 2026-11-23-ab-test-pakete.md) zusammengefasst, der Rest kostet 0,99 € einzeln. 7 Flaschen = 6er + 1 einzeln, 18 = 12er + 6er. Zeilen im Warenkorb zeigen den Einzelpreis, darunter der Abzug „Mengenrabatt (12er + 6er)“, auch im Checkout. (Anfangs galt der Pack-Preis ab 6 für alle Flaschen; dann wäre die 7. Flasche auch rabattiert, obwohl sie zu keinem Pack gehört.)
- Shop: Probierpaket bleibt als Sonderpaket (2,79 €, eigener Posten, zählt nicht zum Mengenrabatt). Sixpack, Kiste und Großer Kasten mit Sortenwahl (drei Sorten oder „Gemischt“, Farbpunkte) legen Einzelflaschen in den Warenkorb. Sixpack Zitrone, Lernnacht- und Feierabend-Kiste fallen weg; alte Schlüssel im localStorage werden beim Laden entfernt.
- Upsell vor der Kasse (höchstens zwei Vorschläge, nach Annehmen bleibt nur dieser stehen):
  - Auffüllen: höchstens 2 Flaschen, bis keine Flasche mehr einzeln übrig bleibt (4 → 6er, 16 → 12er + 6er). Bei 23 Flaschen ist eine mehr sogar billiger (24er), dann sagt der Dialog das. Sorte wählbar, vorausgewählt die häufigste.
  - Probierpaket: alle drei Sorten liegen einzeln drin und es wird günstiger, oder eine Sorte fehlt und die kostet weniger als einzeln.
  - Jede zusätzliche Flasche muss weniger kosten als 0,99 €. Ehrlich: kein Countdown, keine Knappheit.
- „In den Warenkorb“ (AddToCartButton): Sortenfarbe läuft in den Button, Plus wird zum Haken (`pathLength`, bewusste Ausnahme von „nur transform/opacity“), dann „Warenkorb ansehen“ als umrandete Nebenaktion. Zähler in der Navigation hüpft.
- Warenkorb-Zeilen über `subgrid`, damit Texte links bündig stehen.

## Grund

Wer 3 × Zitrone und 3 × Kamille kauft, bekam bisher keinen Rabatt, und für Kamille gab es kein 6er. Eine Regel nach Flaschenzahl ist einfach zu verstehen („ab 6 günstiger, egal welche Sorte“) und passt zu Transparenz (docs/marke.md). Der Upsell wird dadurch natürlich: Es fehlen oft nur ein, zwei Flaschen bis zur nächsten Stufe.
