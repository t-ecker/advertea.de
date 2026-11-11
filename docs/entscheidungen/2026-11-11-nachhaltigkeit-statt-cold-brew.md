# Startseite: Cold Brew entfällt, Nachhaltigkeit neu

**Datum:** 11.11.2026

**Entscheidung**

- Die Sektion „Cold Brew“ (Inhaltsstoffe) entfällt. Die Startseite hat jetzt sieben Sektionen.
- Nachhaltigkeit ist neu aufgebaut: „Bio. Fair. Mehrweg.“, ein Video als Karte (`public/videos/nachhaltigkeit.mp4`, 1280 px, H.264 ohne Ton, ca. 1,4 MB, Poster als WebP) und vier Punkte im 2×2-Raster.
- Die Flasche geht von den Sorten direkt zur Rückseite: neue Sequenz `turn-back` (dreht und zoomt), danach Standbild `back-<sorte>`. `turn-nutrition` und `zoom-seal` entfallen. Bis zum echten Render erzeugt `npm run frames:placeholder -- turn-back` einen Zoom mit Überblendung.
- Die Flasche kehrt am Ende nicht mehr auf Normalgröße zurück (Pose `settle` entfällt), sie scrollt in der Nahansicht mit der Seite weg.

**Folgen**

- Das echte `turn-back`-Render muss mit `front-<sorte>` beginnen und auf `back-<sorte>` enden.
- Die drei wichtigsten Nährwerte pro Sorte kommen später (offener Punkt in `docs/aufbau.md`).
