# Sektion 3: flüssige Form per Canvas

**Datum:** 11.11.2026

**Entscheidung**

- Hinter der Flasche in Sektion 3 liegt eine flüssige Form in der Sortenfarbe (Metaballs mit Marching Squares, Logik aus dem Prototyp `sorten-form.html`). Sie wird pro Frame in ein Canvas gezeichnet (`src/sections/home/FlavorShape.tsx`, `src/lib/metaballs.ts`).
- Das ist eine bewusste Ausnahme von „nur transform und opacity animieren“: Eine sich ständig verändernde Kontur lässt sich damit nicht bauen. Das Canvas selbst wird nur per opacity ein- und ausgeblendet.
- Die Form gehört zur Sektion und scrollt mit ihr herein und hinaus. Die wandernde Flasche landet beim Scrollen in ihrem Kern. Die Lage rechnet die Form aus der Bühne (`data-stage-box`) und der Pose `flavors`. Es gibt keine zweite Flasche. Sortenwechsel kommen per Event (`advertea:flavor`), die Neigung zum Cursor setzt die Form auf `data-stage-spin`.
- Schnitt: Die Cursorspur gräbt mit einem weichen, begrenzten Kern eine Rinne ins Feld (Maximum statt Summe, dadurch glatte Kanten). Breite nach Tempo. Der Schnitt bleibt kurz offen und zieht sich dann beschleunigt zu (`--flavor-cut-heal`). Satelliten nahe der Schnittlinie werden quer weggestoßen und federn zurück, bei schnellen Schnitten spritzen Tropfen ab und werden wieder eingesaugt.
- Brocken: Im Schnitt alle `--flavor-chunk-every` löst sich ein kleiner Brocken aus der Form. Solange er in der Form-Fläche ist, gehört er zum Feld (er reißt sichtbar ab), danach fliegt er als Kreis auf einer zweiten Canvas über die ganze Sektion und verschwindet am Rand.
- Leistung: ein requestAnimationFrame-Loop, der nur läuft, solange die Sektion sichtbar ist (IntersectionObserver). Puffer werden einmal angelegt, devicePixelRatio höchstens 2.
- Touch: Form bewegt sich, kein Schnitt, keine Neigung. Reduced Motion: einmal statisch gezeichnet.

**Folgen**

- Neue Sorten brauchen in `src/content/flavors.ts` nur Farbe (Token) und Formcharakter (`shape`).
