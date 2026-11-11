# Hero-Flasche fliegt zu Sektion 2 (hero-rise)

- Datum: 2026-11-11
- Branch: feat/startseite
- Betrifft: `src/sections/home/HomeScroll.tsx`, `HeroBottle.tsx`, `src/components/bottle/sequences.ts`, `scripts/render/placeholder-frames.mjs`, `docs/flasche.md`

## Entscheidung

- Eigene Sequenz `hero-rise` (quadratisch, Geometrie in `docs/flasche.md`): Die Flasche richtet sich im Bild auf, damit Flüssigkeit und Licht stimmen. Verschieben und Skalieren macht der Code.
- Ein eigenes, fest im Viewport liegendes Canvas zeigt den Flug. Start = Rechteck des Hero-Bildes (scrollt mit, pro Frame gemessen), Ziel = Bühnen-Flasche in Pose `why`. Am Ziel übernimmt die Bühne mit dem Standbild `front`, das dem letzten Frame entspricht.
- Der bisherige Abschnitt Hero → Sektion 2 ist geteilt: Flug bis `why` „top 40%“ (mobil „top 67%“), danach `turn-ad` bis zur Ankunft.
- Hero-Text tritt dabei zurück (`--hero-text-recede-opacity`, `--hero-text-recede-scale`), die Code-Schatten blenden im ersten Fünftel aus.
- Reduced Motion: kein Flug, die Bühnen-Flasche blendet zu Sektion 2 ein.
- Platzhalter-Frames entstehen aus `hero-liegend.png` und `front` (nur gedreht, keine Flüssigkeit) und sind gitignored. Ohne Frames zeigt der Flug das Standbild `front`.
- Geometrie (Start- und Zielrechteck) wird nur beim Start und bei ScrollTrigger-Refresh gemessen, nicht pro Frame, damit beim Scrollen kein Layout gelesen wird.
- Später mit echten Renders: Das Etikett dreht sich schon während des Aufrichtens Richtung Werbefläche. Dann endet `hero-rise` in einem Zwischenstand von `turn-ad`, und `turn-ad` startet im Code bei diesem Fortschritt statt bei 0.
