# Unterseiten: gemeinsame Bausteine und Muster

- Datum: 2026-11-15
- Branch: feat/unterseiten-nacht
- Betrifft: `src/components/ui/`, `src/styles/tokens.css`, `src/content/pricing.ts`, `src/lib/cart.ts`, `src/lib/booking.ts`, alle Unterseiten

## Entscheidung

- **Seitenkopf per CSS, Rest per GSAP:** Was beim Laden im Bild steht, steigt mit `animate-rise` auf (reines CSS, gestaffelt über `--i` und `--stagger`). Alles darunter nutzt `<Reveal>` (GSAP, `once`). `<Reveal>` lässt stehen, was beim Laden schon im Bild ist. Grund: `gsap.from` im Effekt blitzt nach dem Hydrieren kurz auf, wenn der Inhalt schon sichtbar war.
- **Preise kommen aus einer Rechnung:** `src/content/pricing.ts` leitet alles aus `priceChart.ts` ab (0,99 € und 43,1 % → 1,74 € ohne Werbung, 0,75 € übernimmt die Werbung, Anteile in Euro). Keine Zahl steht doppelt. Ändert sich `priceChart.ts`, ändern sich Shop, Warenkorb, Warum Werbung und Werbekunden mit.
- **Preis-Balken statt zweitem Ring:** `<PriceBar>` nutzt die Diagramm-Sprache der Startseite (Graustufen, gestreifte Werbefläche), aber als Balken. Aufbau nur über `transform`: graue Teile per `scaleX`, die Werbefläche fährt in einem Ausschnitt von rechts herein, damit die Streifen nicht verzerren. `mode="manual"` lässt eine Sektion den Aufbau an den Scroll koppeln (`[data-bar-part]`, `[data-bar-ad]`).
- **Flaschen-Standbilder zugeschnitten:** `<BottleStill>` schneidet den transparenten Rand der Renders weg (Maße am Alpha-Umriss gemessen, stehen in der Komponente). Bei neuen Renders mit anderem Ausschnitt neu messen.
- **Warenkorb und Buchung:** `useCart` hat jetzt `setQuantity`, `remove`, `clear`, dazu `useCartReady()` (wartet auf das Lesen aus dem localStorage, sonst blitzt „leer“ auf). Buchungsauswahl in `useBooking` (localStorage `advertea-booking`). Checkout-Eingaben und das Motiv liegen nur im Zustand der Komponente, nie im Speicher.
- **Platzhalter in Rechtstexten:** Absätze in `src/content/legal.ts`, die mit „TODO“ beginnen, zeigt `<Prose>` hervorgehoben. So hält sie niemand für fertigen Text.
- **Etikettfarbe als Punkt:** Kleine Punkte in der Etikettfarbe kennzeichnen eine Sorte in Listen (Laden-Suche, Buchung, Kauf-Card). Das ist mit der Label Rule vereinbar, Flächen bleiben tabu.

## Grund

Acht Seiten in einer Nacht brauchen dieselben Teile. Die Startseiten-Dateien blieben unangetastet; was sich später zusammenführen ließe, steht in `docs/nachtschicht.md`.
