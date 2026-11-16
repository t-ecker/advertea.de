# Mehr Bewegung auf den Unterseiten, Flasche bewegt sich dort leicht

- Datum: 2026-11-16
- Branch: design/unterseiten-motion (auf feat/unterseiten-nacht)
- Betrifft: alle Unterseiten, `src/components/ui/` (PageHeader, Reveal, Stat, FactList, BottleStill, neu: Parallax, Drift, CountUp, TweenNumber, Rule, FloatingBottle), `src/sections/product/ProductShape.tsx`, `src/sections/advertisers/FormatBottle.tsx`, `tokens.css`, `docs/aufbau.md`, `docs/design.md`

## Entscheidung

- Der Abfall von der Startseite zu den Unterseiten war zu groß. Unterseiten bekommen ein festes Bewegungsvokabular aus den Mitteln der Startseite, aber kleiner:
  - Seitenkopf: Headline-Zeilen steigen aus einer Maske (wie der Footer-Schriftzug), optional ein Bild (`aside`), das aus der Mitte aufwächst.
  - Linien über Listenpunkten zeichnen sich von links, Kennzahlen zählen hoch, Fotos haben leichten Parallax.
  - Produktseite: die flüssige Sortenform der Startseite hinter der Flasche, ruhig (kein Schnitt, keine Brocken).
  - Werbekunden: Eine Klammer neben der Werbefläche zeigt, wie viel Fläche das Format belegt, das gerade in der Bildmitte steht.
- Die Regel „Die Flasche bewegt sich nur auf der Startseite“ ist gelockert: Auf Unterseiten schwebt sie und neigt sich beim Scrollen um höchstens `--sub-bottle-tilt` Grad. Drehungen, Flüge und Sequenzen bleiben der Startseite vorbehalten, damit die Unterseiten sie nicht doppeln.
- Das Motiv im Buchungstool bleibt flach neben der Flasche (Entscheidung der Nachtschicht), solange die Maße der Werbefläche offen sind.

## Grund

Wunsch des Teams nach mehr Visuals und Animation auf den Unterseiten. Die Startseite soll trotzdem der Höhepunkt bleiben: Alles Neue ist kleiner als dort und funktioniert ohne JavaScript. Reduced Motion schaltet die Bewegung über Tokens ab (`--parallax-shift`, `--sub-bottle-*`, `--strip-drift` = 0, Dauern auf `--dur-reduced`).
