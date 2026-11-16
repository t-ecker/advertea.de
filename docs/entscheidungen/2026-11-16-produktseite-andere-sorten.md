# Produktseite: andere Sorten als Riesenzeilen

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/product/OtherFlavors.tsx`, `src/content/shop.ts` (`product.others.label`), `src/styles/tokens.css` (`--other-*`)

## Entscheidung

- Am Ende der Produktseite: „Oder lieber“ als leise Einleitung (text-lead, gedämpft), danach je andere Sorte eine Riesenzeile mit ihrem Namen, auf die Zeilenbreite gesetzt wie der Sortenname in der Bühne.
- Rechts lugt die Flasche oben aus der Zeile. Mit Maus füllt sich die Zeile von unten mit der Sortenfarbe (scaleY) und die Flasche steigt heraus. Touch: Flasche lugt immer.
- Keine Headline „Noch nicht deins?“, keine Cards, keine Trennlinien. Verworfen: Liste mit Linien (zu viele Überschriften), große Flaschen auf runder Fläche, zwei Farbfelder (wirkten billig).
- Ein Seitenwechsel per Link beginnt immer oben (`SmoothScroll.tsx`), auch zwischen zwei Produktseiten.

## Grund

Satz zum Alltagsfoto und eine zweite Headline standen direkt untereinander. Jetzt tragen die Sortennamen selbst den Block, wie in der Bühne oben, und die Sortenfarbe erscheint erst im Moment der Wahl.
