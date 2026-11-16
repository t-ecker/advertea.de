# Produktseite: „Noch nicht deins?“ als zwei Farbfelder

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/product/OtherFlavors.tsx`, `src/content/shop.ts` (`product.others`), `src/styles/tokens.css` (`--other-bottle-height`)

## Entscheidung

- Am Ende der Produktseite stehen die zwei anderen Sorten als zwei Farbfelder in ihrer Etikettfarbe nebeneinander (auch bei 375 px). Jedes Feld zeigt die Flasche groß und den Sortennamen mit Pfeil, das ganze Feld ist der Link.
- Keine Headline, nur die kleine Zeile „Noch nicht deins? Probier mal:“. Vorher standen Satz zum Alltagsfoto und „Noch nicht deins?“ als zwei Überschriften direkt untereinander.
- Keine Trennlinien. Das weicht für diesen Block bewusst von „Linien statt Kästen“ (`docs/design.md`) ab: Die Felder sind Sortenflächen, keine Card-Liste.
- Ein Seitenwechsel per Link beginnt immer oben (`SmoothScroll.tsx`), auch zwischen zwei Produktseiten.

## Grund

Zu viele Überschriften auf engem Raum. Die Sortenfarbe trägt den Block, die Flaschen kommen stärker zur Geltung.
