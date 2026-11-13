# Startseite: Anzeige-Hero, Hand-Intro, Sektionshöhen

- Datum: 2026-11-10
- Branch: feat/startseite
- Betrifft: `src/sections/home/`, `src/content/home.ts`, `docs/aufbau.md`, `docs/flasche.md`

## Entscheidung

- **Hero:** Anzeige-Hero wie die Flasche aufgebaut (oben Anzeigenfläche, unten „Du trinkst.“). Die Flasche ist um `--stage-hero-tilt` nach links geneigt und richtet sich zu Beginn von `turn-ad` auf. Mobil steht sie im Hero um `--stage-hero-shift-mobile` nach rechts versetzt, damit sie die Headline nicht verdeckt.
- **Intro:** Neue Sequenz `intro-place` (Hand stellt die Flasche hin), zeitgesteuert über `--dur-intro`. Nur beim echten Laden der Seite (Refresh), nicht nach Navigation innerhalb der Seite. Die Hand bringt die Flasche immer an ihre aktuelle Position, auch mitten auf der Seite. Solange liegt ein helles Overlay mit kleinem Spinner über dem Rest, Scrollen ist gesperrt. Ohne Frames nach 1,2 s direkt das Standbild. Failsafe: Das Overlay blendet sich per CSS nach `--dur-intro-failsafe` selbst aus, ohne JavaScript ist es aus. Kein Intro bei Reduced Motion.
- **Sektionen:** jede ca. 100 dvh. Sortiment: ein Panel pro Sorte in voller Breite, Desktop horizontal per Scroll, mobil per Wisch.
- **Sektion 4:** „Cold Brew“ statt Nährwerte, weil die Werte je Sorte unterschiedlich sind.
- **Bühnen-Technik:** Die Bühne liegt in einer absoluten Ebene so hoch wie die Sektionen 1–5 und klebt darin (`sticky`). Nicht mit negativem `margin-bottom` lösen: Sticky begrenzt über die Margin-Box, die Flasche bliebe dann eine Bildschirmhöhe zu lang stehen (Fehler über dem FAQ). Hero und Sortiment liegen immer unter der Flasche.

- **Bewegung der Flasche:** drei Ebenen übereinander. Pose pro Sektion (`src/sections/home/poses.ts`, an Scroll gekoppelt), Schwung je nach Scrollgeschwindigkeit (`--stage-lean-max`) und Schweben im Stand (`--stage-float-*`, `--dur-float`). Bei Reduced Motion keine davon.
- **Sortenwechsel:** Der Scroll (Desktop) bzw. der Wisch (mobil) wählt die Sorte. Beim Wechsel fährt die Flasche ohne Drehung rechts raus (`--stage-flavor-shift`), wechselt außerhalb des Bildes das Etikett und kommt kurz nach dem Farbwechsel wieder rein (`--dur-flavor-out`, `--dur-flavor-in`; das Panel nutzt `--dur-flavor`). Bewegungsunschärfe zeichnet das Canvas selbst (versetzte, gemittelte Kopien, Stärke `--stage-motion-blur`), kein CSS-Filter, damit nur transform und opacity animiert werden. Desktop: Das Panel springt gleichzeitig zur nächsten Sorte. Kein ScrollTrigger-Snap, weil er mit Lenis kollidiert. Jede Sorte bekommt gleich viel Scrollstrecke (`--flavor-step`), vorwärts wie rückwärts wechselt sie an derselben Stelle (Stand 13.11.2026, vorher Haltestrecke nach der letzten Sorte).
- **Ende der Flasche:** Sektion 5 hält 50 dvh an. In der zweiten Hälfte schrumpft die Flasche auf Normalgröße, danach scrollt sie mit der Sektion aus dem Bild. Sie blendet nicht aus.
- **Easings in GSAP:** `easeFromToken()` (`src/lib/ease.ts`) baut aus den cubic-bezier-Tokens eine CustomEase. So nutzen CSS und GSAP dieselben Kurven.

- **Intro-Platzhalter:** `intro-place` nutzt schon das echte Standbild (gleiches Format, letztes Frame = Standbild). Nur die Hand ist Platzhalter.

## Grund

Der erste Hero war zu generisch. Der Anzeige-Hero zeigt das Werbemodell schon im ersten Bild.
