# Render-Auftrag: Sorten Kamille & Pfirsich und Mate & Blutorange

Auftrag für einen Agenten mit Zugriff auf Blender (MCP oder Kommandozeile) **und** auf dieses Repo mit Node (für `npm run frames:convert` und `sharp`). Er baut auf dem erledigten Auftrag `docs/render-auftrag-zitrone.md` auf: gleiche Szene, gleiche Kamera, gleiches Licht, gleiches Rig (`scripts/render/render.py`, `renders/rig.blend`). Alles, was hier nicht steht, gilt von dort, vor allem **Geometrie**, **Flüssigkeit**, **Hintergrund im Glas** und **Render-Einstellungen**. Bei Widerspruch gilt dieser Auftrag.

**Sorten auf der Startseite** (Sektion 3, Reihenfolge beim Scrollen):

1. Grüntee Zitrone (`gruentee-zitrone`): fertig, nicht neu rendern.
2. Kamille & Pfirsich (`kamille-pfirsich`): nur Standbilder.
3. Mate & Blutorange (`mate-blutorange`): Standbilder und die Sequenz `turn-back`.

**Etiketten:** `flasche Render/label_kamille_pfirsich.png` und `flasche Render/label_mate_blutorange.png`. Sie liegen bereit: 3200 × 2010 px wie `label_final.png`, gleiche Aufteilung (links Nährwerte, Mitte Front, rechts Werbefläche), Spalten zwischen den Feldern und Ecken transparent. Nur die Bilddatei im Material tauschen, Mapping und UV bleiben.

## Ziel in einem Satz

Pro neuer Sorte ein Frontbild mit Sortenfarbe im Glas, das pixelgenau an der Stelle der Zitronen-Flasche steht. Dazu für Mate eine Drehung von der Front zur Nährwert-Seite, mit der die Flasche in Sektion 4 („Nachhaltigkeit“) ankommt.

## Ergebnisse

| Name                      | Art       | Format      | Entsteht aus                                                                       | Hintergrund im Glas                         |
| ------------------------- | --------- | ----------- | ---------------------------------------------------------------------------------- | ------------------------------------------- |
| `flavor-kamille-pfirsich` | Standbild | 1440 × 1920 | Eigener Render, Pose wie letztes Frame von `turn-front`                            | Platte `plates/flavor-kamille-pfirsich.png` |
| `front-kamille-pfirsich`  | Standbild | 1440 × 1920 | Eigener Render, gleiche Pose (Shop und Produktseite)                               | Grau                                        |
| `turn-back`               | Sequenz   | 1440 × 1920 | Render, Mate. Front → Nährwert-Seite, in der Mitte geneigt                         | Pro Frame eigene Platte (Orange → Grau)     |
| `flavor-mate-blutorange`  | Standbild | 1440 × 1920 | **Frame 1 von `turn-back`**, Kopie                                                 | Platte `plates/flavor-mate-blutorange.png`  |
| `back-mate-blutorange`    | Standbild | 2160 × 2880 | Pose des letzten Frames von `turn-back`, **einmal extra in 2160 × 2880 gerendert** | Grau                                        |
| `front-mate-blutorange`   | Standbild | 1440 × 1920 | Eigener Render, Pose wie `flavor-…` (Shop und Produktseite)                        | Grau                                        |

Nicht nötig: `hero-rise`, `turn-front`, `ad-*` und `hero-liegend` für die neuen Sorten. Die Startseite zeigt nur Zitrone in Sektion 1 und 2.

**Warum nur `back-…` in 2160 × 2880:** In Sektion 4 steht die Flasche 1,3-fach vergrößert still, und man soll die Nährwerte lesen können. Dafür braucht das Standbild mehr Pixel (wie zuvor `ad-…`). Während der Drehung reicht 1440 × 1920: Die Website wählt für Sequenzen auf üblichen Bildschirmen ohnehin diese Stufe, eine größere würde nur Render-Zeit und Ladegewicht kosten. Die Kamera bleibt gleich, nur die Auflösung steigt um den Faktor 1,5. Sensor Fit = Vertical hält den Bildausschnitt.

## Wo die Bilder auf der Seite laufen

Zum Verständnis, nicht zum Nachbauen:

- **Sektion 3 „Sorten“:** Die Seite hält an. Beim Weiterscrollen fährt die Flasche kurz zur Seite raus und mit der nächsten Sorte wieder rein: Zitrone → Kamille → Mate. Gezeigt werden nur die Standbilder `flavor-…`. Deshalb müssen alle drei an exakt derselben Stelle stehen.
- **Sektion 3 → 4 „Nachhaltigkeit“:** `turn-back` läuft per Scroll vorwärts. Gleichzeitig bewegt die Website die Flasche per CSS von der Sorten-Position (Faktor 0,86, links von der Mitte) zur Nachhaltigkeits-Position (Faktor 1,3, rechts, oben angeschnitten). **Position und Zoom macht die Website, nicht der Render.** Die Kamera bewegt sich nicht.
- **Beim Hochscrollen** läuft `turn-back` rückwärts und endet in `flavor-mate-blutorange`.

## Schritt 0: Ausgangszustand prüfen (vor allem anderen)

1. **Rig:** `renders/rig.blend` öffnen bzw. mit `render.py bake` neu erzeugen. Ein Frontbild der Zitrone neu rendern und mit `public/bottle/stills/front-gruentee-zitrone.webp` vergleichen. Der Alpha-Umriss liegt bei (484, 246)–(955, 1704), ±3 px. Weicht er ab, **stopp und melden**.
2. **Etikett tauschen:** Das Etikett hängt als Bildtextur am Flaschen-Material. Nur die Bilddatei tauschen, Mapping und UV nicht anfassen. Ein Frontbild mit jedem neuen Etikett rendern: Der Schriftzug „ADVERTEA“ steht senkrecht und mittig wie bei der Zitrone.
3. **Winkel der Nährwert-Seite messen:** Den Spin-Wert (Rotation um die Längsachse) bestimmen, bei dem die Nährwert-Seite mittig zur Kamera zeigt. Mittig heißt: Die Mitte der linken Etikett-Spalte (Tabelle „Nährwerte“) liegt auf der Längsachse im Bild. Aus der UV-Lage berechnen, nicht aus Bildern schätzen. Den Winkel `β` von der Front zur Nährwert-Seite **in der Drehrichtung von `turn-front`** notieren. Erwartung: ca. 240° (Front → Werbefläche → Nährwerte).
4. **Teefarbe pro Sorte:** Die Flüssigkeit hat heute die Farbe von Grüntee Zitrone. Pro Sorte eine eigene Farbe im Material `Tee` (Kopie des Materials, nur Farbe und Absorption ändern):
   - Kamille & Pfirsich: helles, warmes Goldgelb, klar.
   - Mate & Blutorange: tiefes Bernstein mit Rotstich, klar, nicht trüb.
   - Je ein Frontbild auf Grau rendern und **zur Freigabe zurückmelden**, bevor es weitergeht. Referenz für das Licht: `flasche Render/_test_mate.png`, falls es passt.
5. **Farbkalibrierung:** wie im Zitronen-Auftrag, aber mit der jeweiligen Sortenfarbe statt Gelb:
   - Grau `#F2F0EC`
   - Kamille `#F7BE94`
   - Mate `#E4572E`

   Das Mapping in der Platte (Faktor aus dem Abstand zu Grau und Sortenfarbe → Mix der korrigierten Farben) bleibt, nur die zweite Farbe wechselt pro Sorte. Ziel: ±2 pro Kanal in der Bildmitte.

6. **Testframe:** das mittlere Frame von `turn-back` in 1440 × 1920 rendern und die Zeit messen. Für alle Frames hochrechnen. Über 8 Stunden: **stopp und melden**, mit Vorschlag.

Ergebnis von Schritt 0 kurz zurückmelden (mit den beiden Teefarben-Bildern), auf Freigabe warten, dann weitermachen.

## Standbilder (beide Sorten)

- Pose: exakt das letzte Frame von `turn-front` (Front, Neigung 0°, Spin = Front-Winkel aus `motion.json`).
- `flavor-…` mit der Platte der Sorte, `front-…` mit Grau.
- Der Alpha-Umriss liegt bei (484, 246)–(955, 1704), ±3 px. Die drei `flavor-…`-Bilder müssen deckungsgleich sein, sonst springt die Flasche beim Sortenwechsel.

## `turn-back` (nur Mate)

**Bewegung.** Rig wie bei `turn-front`, Pivot in der Flaschenmitte, Maßstab fest.

- `Rise`: keine Drehung.
- `Spin`: von der Front um `β` **in derselben Richtung wie `turn-front`** zur Nährwert-Seite. Die Flasche dreht sich damit auf der ganzen Seite immer in dieselbe Richtung, und die Werbefläche zieht im Vorbeidrehen noch einmal vorbei.
- `Tilt`: `tilt(t) = 12° · (1 − cos(2π · t)) / 2`, wie bei `turn-front`. In Frame 1 und im letzten Frame genau 0°.
- Kurven: Spin linear mit weichen Rampen (je 10 % Smoothstep), wie bei `turn-front`. Keyframes pro Frame per Python.
- Frames: `N = max(120, ceil(β · 1,11 / 3) + 1)`. Bei `β = 240°` sind das 120.
- Keine stehenden Frames, keine Bewegungsunschärfe.

**Flüssigkeit:** Spiegel in jedem Frame waagerecht in Weltkoordinaten, Volumen konstant (Bisektion wie bisher), Teefarbe Mate.

**Platten:** `scripts/render/plates/turn-back/f_001.png` … `f_120.png`, je 2160 × 2880 (die Textur hängt an Window-Koordinaten, ihre Auflösung ist also egal und passt für beide Formate). Sie liegen bereit, gemessen an der Website bei 1440 × 900 px (wie bei `turn-front`).

- `f_001` zeigt die Flasche mitten in der orangen Form. `plates/flavor-mate-blutorange.png` ist genau diese Platte in 1440 × 1920.
- Beim Weiterscrollen wandert die Form nach oben aus dem Bild und die Flasche wird größer. Das Orange verlässt das Glas nach oben.
- `f_120` ist rein grau.
- Frame _i_ von _N_ nutzt Platte `round((i − 1) · 119 / (N − 1)) + 1`.
- Die Form hat pro Sorte eine eigene Gestalt. Deshalb ist auch `plates/flavor-kamille-pfirsich.png` an der Website gemessen, nicht umgefärbt.

**Übergänge:**

- `flavor-mate-blutorange` = Frame 1, Kopie.
- `back-mate-blutorange` = Pose des letzten Frames, gleiche Platte (`f_120`), nur in 2160 × 2880. Auf 1440 × 1920 verkleinert muss es dem letzten Frame entsprechen (mittlere Abweichung pro Kanal ≤ 2).

## Ablage

Roh-Renders ins Repo, Ordner `renders/` (gitignored):

```
renders/turn-back/0001.png …                   (1440 × 1920)
renders/stills/flavor-kamille-pfirsich.png     (1440 × 1920)
renders/stills/front-kamille-pfirsich.png      (1440 × 1920)
renders/stills/flavor-mate-blutorange.png      (Kopie von Frame 1)
renders/stills/front-mate-blutorange.png       (1440 × 1920)
renders/stills-hd/back-mate-blutorange.png     (Pose letztes Frame, 2160 × 2880)
```

Die `.blend` und `rig.blend` nicht überschreiben. Neue Modi in `render.py` sind erlaubt (z. B. `flavors`, `turnback`). Die bestehenden Modi und ihre Ergebnisse für Zitrone dürfen sich nicht ändern.

Umwandeln erledigt Claude Code danach (`convert.mjs` übernimmt `stills-hd/` in voller Größe). Nichts in `public/` schreiben.

## Prüfen, bevor du fertig meldest

1. **Standbilder:** Der Alpha-Umriss aller `flavor-…` und `front-…` liegt bei (484, 246)–(955, 1704), ±3 px.
2. **`back-…`:** Die Nährwert-Spalte steht mittig und ist bei 100 % lesbar. Den Alpha-Umriss und die Bildzeile des Glasbodens messen und melden (in 2160 × 2880 und umgerechnet auf 1920 Höhe). Die Website richtet daran die Flasche in Sektion 4 aus.
3. **Übergänge:** `flavor-mate-blutorange` ist Frame 1, `back-…` verkleinert entspricht dem letzten Frame.
4. **Bewegung (an den Keyframes geprüft):**
   - Spin pro Frame zwischen 0,05° und 3°.
   - Neigung in Frame 1 und im letzten Frame genau 0°, Maximum 12°.
   - Kein Frame-Paar ohne Änderung.
5. **Flüssigkeit:**
   - In jedem 10. Frame ist der Spiegel waagerecht.
   - Das Volumen weicht höchstens 1 % ab.
   - Keine schwarzen Stellen im Glas.
6. **Kontaktbogen:** jedes 10. Frame von `turn-back` und alle Standbilder nebeneinander auf Grau.

Gib am Ende kurz zurück:

- welche Dateien entstanden sind und wie viele Frames `turn-back` hat
- den Winkel `β`
- die Teefarben (Material-Werte)
- die Korrekturfarben und ihre Restabweichung
- Umriss und Glasboden-Zeile von `back-…`
- die Render-Zeit
- alle Abweichungen von diesem Auftrag

## Danach im Code (nicht Teil des Render-Auftrags)

Erledigt Claude Code im Repo, sobald die Renders da sind:

- `convert.mjs`: `turn-back` mit den Stufen 768 und 1440 umwandeln, Standbilder übernehmen.
- `stageStill` der beiden Sorten auf `"flavor"` setzen, Platzhalter löschen.
- Standbild für Sektion 4 auf `back-mate-blutorange` umstellen (heute `back-gruentee-zitrone`), `BACK_BASE` und `STILL_SIZE` an die gemessenen Werte anpassen.
- Mobil: Dort kann man Sektion 3 mit jeder Sorte verlassen. `turn-back` gibt es nur für Mate, also vorher auf Mate wechseln oder überblenden.
- `docs/flasche.md` aktualisieren.
