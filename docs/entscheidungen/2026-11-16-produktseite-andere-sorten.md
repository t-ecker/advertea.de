# Produktseite: andere Sorten als Satz mit Sorten-Pillen

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/product/OtherFlavors.tsx`, `src/content/shop.ts` (`product.others`), `src/styles/tokens.css` (`--other-*`)

## Entscheidung

- Am Ende der Produktseite steht ein zentrierter Satz: „Noch nicht deins? Probier [Sorte A] oder [Sorte B]“ (gedämpft, h2, mobil h3).
- Die Sorten sind Pillen in ihrer Etikettfarbe mit dem Namen fett in dunkler Schrift. Links ragt die Flasche geneigt oben und unten aus der Pille. Hover: Flasche richtet sich auf und hebt sich, Cursor nimmt die Sortenfarbe an. Reduced Motion: Flasche steht geneigt.
- Keine eigene Headline, keine Cards, keine Trennlinien. Verworfen: Liste mit Linien, große Flaschen auf runder Fläche, zwei Farbfelder, Riesenzeilen.
- Ein Seitenwechsel per Link beginnt immer oben (`SmoothScroll.tsx`), auch zwischen zwei Produktseiten.

## Grund

Satz zum Alltagsfoto und eine zweite Headline standen direkt untereinander. Als Satz liest sich der Block als Einladung statt als weitere Sektion. Entwurf vom Team (Mockup 16.11.2026).
