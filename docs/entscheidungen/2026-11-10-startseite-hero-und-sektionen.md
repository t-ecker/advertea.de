# Startseite: Anzeige-Hero, Hand-Intro, Sektionshöhen

- Datum: 2026-11-10
- Branch: feat/startseite
- Betrifft: `src/sections/home/`, `src/content/home.ts`, `docs/aufbau.md`, `docs/flasche.md`

## Entscheidung

- **Hero:** Anzeige-Hero wie die Flasche aufgebaut (oben Anzeigenfläche, unten „Du trinkst.“). Die Flasche ist um `--stage-hero-tilt` nach links geneigt und richtet sich zu Beginn von `turn-ad` auf. Mobil steht sie im Hero um `--stage-hero-shift-mobile` nach rechts versetzt, damit sie die Headline nicht verdeckt.
- **Intro:** Neue Sequenz `intro-place` (Hand stellt die Flasche hin), zeitgesteuert über `--dur-intro`. Text und Buttons warten nie darauf. Ohne Frames nach 1,2 s direkt das Standbild. Kein Intro bei Reduced Motion oder wenn die Seite nicht oben geladen wird.
- **Sektionen:** jede ca. 100 dvh. Sortiment: ein Panel pro Sorte in voller Breite, Desktop horizontal per Scroll, mobil per Wisch.
- **Sektion 4:** „Cold Brew“ statt Nährwerte, weil die Werte je Sorte unterschiedlich sind.
- **Bühnen-Technik:** Die Bühne ist ein `sticky`-Element mit negativem unteren Rand, so beginnt der Inhalt oben und läuft unter (Desktop) oder über (Mobil) der Flasche. Hero und Sortiment liegen immer unter der Flasche.

## Grund

Der erste Hero war zu generisch. Der Anzeige-Hero zeigt das Werbemodell schon im ersten Bild.
