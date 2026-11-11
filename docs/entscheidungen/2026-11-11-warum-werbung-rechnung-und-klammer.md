# Sektion 2: Rechnung und Klammer statt Preis-Animation

**Datum:** 11.11.2026

**Entscheidung**

- Sektion 2 zeigt den richtigen Preis sofort: 2,19 € − 1,20 € = 0,99 €. Kein Hochzählen, kein Preisbalken, kein Hintergrundvideo.
- Die Beträge passen zum Etikett im Render („1,20 € weniger“). Deshalb ist der Normalpreis 2,19 €.
- Desktop: Eine Linie unter dem Werbebetrag und eine geschweifte Klammer am Werbeblock der Flasche zeichnen sich, sobald die Sektion feststeht (nach der turn-ad-Drehung), und ziehen sich beim Verlassen in beide Richtungen schnell zurück. Zeitgesteuert, nicht an den Scroll gekoppelt. Die Linie geht am Ende hoch zum Punkt unter dem Werbebetrag; liegt der Punkt zu tief, hebt sich der Textblock leicht an. Gezeichnet wird per `scale` und Maske, nicht per `stroke-dashoffset`, damit die Regel „nur transform und opacity“ gilt.
- Die Klammer rechnet ihre Lage aus Bühnen-Box, Standbild und Pose `why` (`WhyAdsBracket.tsx`). Die Werte für den Werbeblock sind am Render gemessen. Bei einem neuen Render neu messen.
- Damit die Klammer sitzt, steht die Flasche nach der Drehung still: Standbild `ad-*` statt letztem turn-ad-Frame, kein Schweben, keine Neigung (`steady` in `HomeScroll.tsx`). Pose `why` auf Desktop: größer (1,4) und weiter rechts (x 8).

- Desktop: Der Inhalt von Sektion 2 steht schon fest, wenn die Oberkante der Sektion bei `--why-stick` (25 % der Fensterhöhe) liegt (negativer Rand am klebenden Container). Dort ist auch die Drehung fertig, und das Zeichnen startet. Man muss also nicht bis ganz oben scrollen. Der Hero-Text blendet beim Drehen ganz aus.
- SVG-Drehpunkte werden als feste Koordinaten gesetzt (`svgOrigin`, ohne `smoothOrigin`). Elemente in `<mask>` haben keine messbare Box.

**Folgen**

- Das letzte Frame des echten `turn-ad`-Renders muss dem Standbild `ad-*` entsprechen, sonst springt das Bild am Ende der Drehung.
- Mobil ist noch nicht ausgearbeitet (ohne Klammer, Text läuft über die Flasche).
