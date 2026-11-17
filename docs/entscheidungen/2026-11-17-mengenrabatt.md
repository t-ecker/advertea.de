# Mengenrabatt statt fester Sortenpakete

- Datum: 2026-11-17
- Branch: feat/warenkorb-button
- Betrifft: `src/content/bundles.ts`, `src/lib/useCartLines.ts`, `src/lib/upsell.ts`, `src/lib/cart.ts`, `src/sections/shop/Bundles.tsx`, `src/sections/shop/UpsellOffer.tsx`, `src/sections/cart/CartView.tsx`, `src/sections/cart/CheckoutUpsell.tsx`, `src/sections/checkout/CheckoutFlow.tsx`, `src/components/ui/FlavorPicker.tsx`, `src/components/ui/AddToCartButton.tsx`
- Ersetzt: `2026-11-16-kombi-pakete.md` (Paketliste), `2026-11-16-paket-vorschlaege.md` (Vorschlagsregeln)

## Entscheidung

- Mengenrabatt auf Einzelflaschen, Sorten egal: ab 6 Flaschen 5,49 €/6, ab 12 10,49 €/12, ab 24 19,99 €/24 pro Flasche, für alle Einzelflaschen. Im Warenkorb und Checkout als eigene Zeile „Mengenrabatt (12er-Preis)“.
- Shop: Probierpaket bleibt als Sonderpaket (2,79 €, eigener Posten, zählt nicht zum Mengenrabatt). Sixpack, Kiste und Großer Kasten mit Sortenwahl (drei Sorten oder „Gemischt“, Farbpunkte) legen Einzelflaschen in den Warenkorb. Sixpack Zitrone, Lernnacht- und Feierabend-Kiste fallen weg; alte Schlüssel im localStorage werden beim Laden entfernt.
- Upsell vor der Kasse (höchstens zwei Vorschläge, nach Annehmen bleibt nur dieser stehen):
  - Auffüllen: höchstens 2 Flaschen bis zur nächsten Stufe (4 Flaschen → Sixpack-Preis). Sorte wählbar, vorausgewählt die häufigste.
  - Probierpaket: alle drei Sorten liegen einzeln drin und es wird günstiger, oder eine Sorte fehlt und die kostet weniger als einzeln.
  - Jede zusätzliche Flasche muss weniger kosten als 0,99 €. Ehrlich: kein Countdown, keine Knappheit.
- „In den Warenkorb“ (AddToCartButton): Sortenfarbe läuft in den Button, Plus wird zum Haken (`pathLength`, bewusste Ausnahme von „nur transform/opacity“), dann „Warenkorb ansehen“ als umrandete Nebenaktion. Zähler in der Navigation hüpft.
- Warenkorb-Zeilen über `subgrid`, damit Texte links bündig stehen.

## Grund

Wer 3 × Zitrone und 3 × Kamille kauft, bekam bisher keinen Rabatt, und für Kamille gab es kein 6er. Eine Regel nach Flaschenzahl ist einfach zu verstehen („ab 6 günstiger, egal welche Sorte“) und passt zu Transparenz (docs/marke.md). Der Upsell wird dadurch natürlich: Es fehlen oft nur ein, zwei Flaschen bis zur nächsten Stufe.
