# Rabattcode NULLVERSAND, Pack-Hinweise mit „die sechste gratis“

- Datum: 2026-12-04
- Branch: feat/rabattcode
- Betrifft: `src/content/bundles.ts` (`FREE_SHIPPING_CODE`, `shippingFor`, `orderPrice`), `src/lib/cart.ts` (`promoCode`), `src/lib/useCartLines.ts`, `src/lib/upsell.ts`, `src/sections/cart/PromoCode.tsx`, `src/sections/cart/CartProgress.tsx`, `src/sections/shop/UpsellOffer.tsx`, `src/content/shop.ts`, Footer

## Entscheidung

- Im Warenkorb gibt es ein Feld für einen Rabattcode. Nur `NULLVERSAND` gilt (Groß-/Kleinschreibung egal), er macht den Versand kostenlos. Der Code steht im localStorage und gilt auch im Checkout. Verteilt wird er über Instagram, die Texte verweisen darauf, ohne Link.
- Mit Code argumentiert nichts mehr mit Versand: Der Fortschrittsbalken zeigt nur den Weg zum nächsten Pack, der Upsell rechnet ohne Versand (`suggestBundles(items, freeShipping)`).
- Pack-Hinweise in Balken und Upsell sagen „dann ist die sechste/zwölfte gratis“ statt „dann zählen alle als 6er“. Die Zeile „Mengenrabatt (12er + 6er)“ in der Summe bleibt.
- TikTok ist aus dem Footer entfernt. Social-Links stehen nur im Footer (und in der Instagram-Sektion der Startseite), nicht zusätzlich auf Über uns oder Werben.

## Grund

„Zählen alle als 6er“ verstehen Neukunden nicht, „die sechste gratis“ schon. Ein Versand-Argument bei bereits kostenlosem Versand wäre falsch. Codes mit Weihnachtsbezug, „FREIHAUS“ und „OHNEPORTO“ wurden verworfen. Social-Links mitten auf der Seite führen Besucher vom Kauf weg, deshalb nur im Footer.
