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

- **Bewegung der Flasche:** drei Ebenen übereinander. Pose pro Sektion (`src/sections/home/poses.ts`, an Scroll gekoppelt), Schwung je nach Scrollgeschwindigkeit (`--stage-lean-max`) und Schweben im Stand (`--stage-float-*`, `--dur-float`). Bei Reduced Motion keine davon.
- **Sortenwechsel:** Der Scroll wählt die Sorte, der Wechsel ist ein kurzer Sprung (`--dur-flavor`, `--ease-out`). Kein ScrollTrigger-Snap, weil er mit Lenis kollidiert.
- **Ende der Flasche:** Sektion 5 hält 50 dvh an. In der zweiten Hälfte blendet die Flasche aus. Ins FAQ kommt sie nicht mit.
- **Easings in GSAP:** `easeFromToken()` (`src/lib/ease.ts`) baut aus den cubic-bezier-Tokens eine CustomEase. So nutzen CSS und GSAP dieselben Kurven.

## Grund

Der erste Hero war zu generisch. Der Anzeige-Hero zeigt das Werbemodell schon im ersten Bild.
