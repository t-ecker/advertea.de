# Render-Auftrag: Flasche Grüntee Zitrone

Auftrag für einen Agenten mit Zugriff auf Blender (MCP oder Kommandozeile) **und** auf dieses Repo mit Node (für `npm run frames:convert` und `sharp`). Er ersetzt die Platzhalter und die bisherigen Einzelbilder der Flasche auf der Startseite durch einen durchgehend konsistenten Render. Nur die Sorte **Grüntee Zitrone** (`gruentee-zitrone`).

Den Pfad zur `.blend`-Datei und die Etiketten-Texturen bekommst du zusammen mit diesem Auftrag. Allgemeine Regeln zur Pipeline stehen in `docs/flasche.md`. Bei Widerspruch gilt dieser Auftrag.

**Szene:** `flasche Render/advertea_flasche_v2.blend` mit dem Etikett `flasche Render/label_final.png`. Die Datei ist für diesen Auftrag vorbereitet (Glas, Flüssigkeit, Licht, Kamera, Hintergrundplatte). Alle Änderungen gegenüber der alten Datei stehen in `flasche Render/_realismus/ÄNDERUNGEN.md`. Einzige Kamera für alle Renders ist `Kamera_Vorne`, auch für die liegende Flasche. `Kamera_Liegend` und `advertea_flasche_liegend*.blend` nicht verwenden.

## Ziel in einem Satz

Zwei Bildsequenzen aus **einer** Szene mit **einem** Licht. Die Standbilder an den Übergängen werden aus den Sequenzen abgeleitet, nicht getrennt gerendert. Größe, Lage und Maßstab der Flasche bleiben wie in den heutigen Bildern, damit sich auf der Website keine Position ändert.

## Ergebnisse

| Name                      | Art       | Format         | Entsteht aus                                                                               | Hintergrund im Glas                   |
| ------------------------- | --------- | -------------- | ------------------------------------------------------------------------------------------ | ------------------------------------- |
| `hero-rise`               | Sequenz   | 1920 × 1920    | Render. Liegend → aufrecht, kurzer Weg von der Front zur Werbefläche, in der Mitte geneigt | Grau                                  |
| `turn-front`              | Sequenz   | 1440 × 1920    | Render. Werbefläche → über die Rückseite (langer Weg) → Front, in der Mitte geneigt        | Pro Frame eigene Platte (Grau → Gelb) |
| `ad-gruentee-zitrone`     | Standbild | 1440 × 1920    | **Letztes Frame von `hero-rise`**, mittig zugeschnitten (je 240 px links und rechts weg)   | Grau                                  |
| `flavor-gruentee-zitrone` | Standbild | 1440 × 1920    | **Letztes Frame von `turn-front`**, Kopie                                                  | Gelb                                  |
| `front-gruentee-zitrone`  | Standbild | 1440 × 1920    | Eigener Render, Pose wie letztes Frame von `turn-front` (für Shop und Produktseite)        | Grau                                  |
| `hero-liegend`            | Standbild | 2400 × ca. 800 | Eigener Render, Pose wie Frame 1 von `hero-rise`, höher aufgelöst und eng zugeschnitten    | Grau                                  |

Frame 1 von `turn-front` ist **keine** Neu-Berechnung, sondern eine Kopie von `ad-gruentee-zitrone`. So sind die Übergänge auf der Website pixelgleich.

`front-…` und `hero-liegend` müssen nicht pixelgleich mit einem Sequenz-Frame sein, nur gleich aussehen. Beide stehen nie direkt neben einem Sequenz-Frame.

Nicht nötig: Rückseiten-Standbild (`back-*`), `turn-back`, `turn-ad`, `intro-place`. Die Rückseite ist nur in `turn-front` im Vorbeidrehen zu sehen. Ihre Textur muss trotzdem sauber sitzen.

## Wo die Sequenzen auf der Seite laufen

Zum Verständnis, nicht zum Nachbauen:

- **Hero → „Warum Werbung“:** `hero-rise` läuft per Scroll vorwärts. Die Website verschiebt und skaliert das Bild per CSS von der Hero-Position zur Bühne rechts. Am Ende steht `ad-…`. Dort markiert eine gezeichnete Klammer die Werbefläche.
- **„Warum Werbung“ → „Sorten“:** `turn-front` läuft per Scroll vorwärts. Gleichzeitig scrollt eine gelbe, flüssige Form von unten hinter die Flasche. Am Ende steht `flavor-…` mitten in der Form.
- **Beim Hochscrollen** laufen beide Sequenzen rückwärts. Jedes Frame muss deshalb für sich physikalisch stimmen.

## Schritt 0: Ausgangszustand prüfen (vor allem anderen)

Alles hier setzt voraus, dass die `.blend` die heutigen Bilder erzeugt. Das prüfst du zuerst.

1. **Kamera:** Pitch und Roll müssen 0 sein, die Kamera schaut also waagerecht und ungerollt. In der v2-Datei ist das schon so (Rotation X = 90°, Shift Y = −0,0949 gleicht den Bildausschnitt aus). Ist das nicht so, **stopp und melden**. Bei geneigter Kamera ist ein waagerechter Flüssigkeitsspiegel nicht parallel zum Bildrand, und die Drehung „in der Bildebene“ wäre nicht mehr senkrecht.
2. **Front und Werbefläche neu rendern** (1440 × 1920, Einstellungen wie unten). Mit `public/bottle/stills/front-gruentee-zitrone.webp` und `ad-gruentee-zitrone.webp` vergleichen:
   - Der Alpha-Umriss liegt bei (484, 246)–(955, 1704), ±3 px. Weicht er ab, **stopp und melden**.
   - Etikett, Flüssigkeit, Glas und Licht sehen **absichtlich anders** aus als die alten Bilder (neues Etikett, Realismus-Überarbeitung). Das ist kein Grund zum Stoppen. Referenz für den Look sind `flasche Render/_realismus/f_front.png` und `f_ad.png`.

3. **Drehwinkel als Zahl festhalten:** Notiere die Spin-Werte (Rotation um die Längsachse) aus der `.blend`, die `front` und `ad` ergeben, und den Winkel dazwischen. Diese Zahlen gelten für alles Weitere. Nicht aus Bildern ablesen.
4. **Farbkalibrierung:** siehe Abschnitt „Hintergrund im Glas“.
5. **Testframe:** Rendere das mittlere Frame von `turn-front` (Glas, Flüssigkeit, Platte) und miss die Zeit. Rechne die Zeit für alle Frames hoch. Über 8 Stunden: **stopp und melden**, mit Vorschlag (Samples, Render-Region).

Ergebnis von Schritt 0 kurz zurückmelden, dann weitermachen.

## Geometrie (nicht verändern)

- **Hochformat 1440 × 1920, aufrecht:** Alpha-Umriss von (484, 246) bis (955, 1704). Breite 472, Länge 1459, Mitte (720, 975).
- **Werbefläche in `ad-…`:** Der Werbeblock reicht vertikal von 37,85 % bis 75,79 % der Bildhöhe. Die linke Flaschenkante liegt bei 33,65 % der Bildbreite. Daran misst die Website die Klammer (`src/sections/home/WhyAdsBracket.tsx`).
- **Quadrat 1920 × 1920 (`hero-rise`):** derselbe Bildausschnitt wie das Hochformat, nur links und rechts um je 240 px erweitert. Aufrecht liegt die Flasche also bei (724, 246)–(1195, 1704).
- **Maßstab und Pivot bleiben in allen Frames gleich.** Der Pivot liegt in der Flaschenmitte, der Objektmaßstab ändert sich nie. Durch Neigung und Perspektive darf die Flasche im Bild kürzer wirken und die Bildmitte leicht wandern. Das ist richtig so.

**Kamera:** Brennweite, Position und Ausrichtung sind in allen Renders gleich. Hochformat und Quadrat unterscheiden sich nur in der Auflösung. Sensor Fit = **Vertical**, damit die vertikale Abdeckung gleich bleibt und das Quadrat seitlich erweitert. Die Flasche bewegt sich, die Kamera nie.

## Bewegung

**Rig.** Drei verschachtelte Ebenen, Pivot jeweils in der Flaschenmitte:

1. `Rise` (außen): Drehung um die Blickachse der Kamera.
   - `hero-rise`: von liegend (Deckel rechts) zu aufrecht, 90°, aus Kamerasicht gegen den Uhrzeigersinn.
   - `turn-front`: keine Drehung.
2. `Tilt`: Drehung um die **lokale Querachse der Flasche**. Das ist die Achse in der Bildebene, die senkrecht zur Längsachse der Flasche steht. Bei aufrechter Flasche ist sie die waagerechte Bildachse, bei liegender die senkrechte. Richtung: Der Boden kommt zur Kamera, sodass man auf einen Teil des Bodens sieht.
3. `Spin` (innen, die Flasche): Drehung um die eigene Längsachse.

**Drehrichtung um die Längsachse.** Mit dem Winkel `α` aus Schritt 0 (Front → Werbefläche, kurzer Weg):

- `hero-rise`: Front → Werbefläche, `α` auf dem kurzen Weg.
- `turn-front`: **gleiche Drehrichtung weiter** bis zur Front, also `360° − α`, an der Rückseite vorbei.

**Bewegungskurven** (`t` = 0 im ersten, 1 im letzten Frame):

- **Spin und Rise:** linear mit weichen Rampen. Je die ersten und letzten 10 % beschleunigen bzw. bremsen (Smoothstep), dazwischen konstante Geschwindigkeit. Die Spitze liegt dann bei ca. 1,11 × Durchschnitt.
- **Tilt:** `tilt(t) = 12° · (1 − cos(2π · u)) / 2`.
  - `hero-rise`: `u = t^1.357`. Das Maximum liegt dann bei 60 %, sonst sähe man den Boden schon, solange die Flasche fast liegt.
  - `turn-front`: `u = t`.
  - Die Kurve startet und endet mit Geschwindigkeit 0, ohne Knick am Übergang zum Standbild. In Frame 1 und im letzten Frame ist die Neigung genau 0°.
- Die Kurven als Keyframes pro Frame per Python setzen, nicht über Blenders Bezier-Interpolation.

**Frame-Anzahl.** Höchstens **3° Spin pro Frame** an der schnellsten Stelle. Daraus folgt `N = max(120, ceil(Gesamtwinkel · 1,11 / 3) + 1)`. Bei `α = 90°` sind das je 120 Frames für `hero-rise` und `turn-front` (270° · 1,11 / 3 ergibt 101, darunter greift das Minimum).

**Start und Ende.**

- Die Bewegung beginnt ab Frame 2 und endet genau im letzten Frame.
- Es gibt keine stehenden Frames am Anfang, am Ende oder in der Mitte.
- Keine Bewegungsunschärfe im Render, die erzeugt die Website bei Bedarf selbst.

## Flüssigkeit

**Füllstand.** Lies ihn aus der `.blend` ab: so voll wie in den heutigen Standbildern. Das Volumen bleibt in allen Frames gleich.

**Spiegel immer waagerecht.** In jedem Frame liegt die Oberfläche waagerecht in **Weltkoordinaten**, egal wie die Flasche steht oder geneigt ist. Kein Schwappen, keine Wellen, keine Blasen. So stimmt jedes Frame für sich, auch rückwärts abgespielt.

**Umsetzung.**

- Die Flüssigkeit ist das Innenvolumen der Flasche, geschnitten mit einem großen, welt-ausgerichteten Quader (Boolean oder Geometry Nodes). Die Oberkante des Quaders ist die Spiegelhöhe `h`.
- `h` pro Frame per Bisektion so bestimmen, dass das Volumen dem Referenzvolumen entspricht. In Python rechnen und als Keyframe speichern.
- **Überlappung:** Die Außenfläche der Flüssigkeit liegt minimal (ca. 0,1 mm) **in** der Glaswand, nicht deckungsgleich mit der Innenwand. Deckungsgleiche Flächen ergeben schwarze Artefakte.
- **Light Paths:** Transmission-Bounces ≥ 12, Total ≥ 16. Sonst wird Glas mit Flüssigkeit stellenweise schwarz.
- Ein kleiner Meniskus ist erlaubt, aber nicht nötig.
- Das neue Flüssigkeits-Objekt behält das Material `Tee`. Referenzvolumen ist das heutige Objekt `Tee` (es liegt schon 0,1 mm in der Glaswand).
- Das Kondenswasser am Glas hängt an Objektkoordinaten und dreht sich mit der Flasche. Nicht an den Spiegel koppeln.

**Wichtigste Stelle: `hero-rise`.** Liegend bildet die Flüssigkeit eine waagerechte Fläche entlang der Flasche, die Luft liegt oben. Beim Aufrichten wandert die Luft zum Deckel.

## Hintergrund im Glas

Das Glas ist durchsichtig. Durch die Brechung soll man den Hintergrund der Website sehen, nicht Schwarz oder das HDRI. Außerhalb der Flasche bleibt das Bild transparent (Alpha 0).

**Einrichtung.**

- Film → Transparent: an. „Transparent Glass“: **aus**. Sonst zeigt das Glas nur Alpha statt Brechung.
- **Hintergrundplatte:**
  - **Die vorhandene Platte gilt** (siehe unten), nicht neu anlegen. Die Brechung lenkt Strahlen zur Seite. Treffen sie die Platte nicht, zeigt das Glas das HDRI. Siehst du im Testframe von Schritt 0 HDRI im Glas, die Platte vergrößern und das melden.
  - **Die Platte existiert schon:** Objekt `Hintergrundplatte`, Kind von `Kamera_Vorne`, 0,8 m vor der Kamera, 1,36 m groß, Ray Visibility wie unten. Nicht neu anlegen, sondern die Bildtextur in das vorhandene Material einhängen. Die Knoten `Platte Basis-Staerke` (2^2,1), `Platte Spiegelung` (0,05) und `Platte Rand` (0,3) bleiben, sie gehören zum Look: Außenspiegelungen der Platte sind gedimmt, und außerhalb des Bildausschnitts wird die Platte dunkler (wie schwarze Abdecker im Studio, gibt dem Glas dunkle Kanten).
- Shader: Emission, Farbe aus einer Bildtextur mit Koordinaten **Window** und Extension **Extend**. Die Stärke kommt aus `Platte Basis-Staerke`, nicht 1. So zeigt jeder Punkt der Platte die Farbe, die an dieser Bildschirmstelle liegt. Außerhalb des Bildes setzt sich die Farbe des Rands fort, `Platte Rand` dunkelt sie dort zusätzlich ab. Beides zusammen ist gewollt: dunkle Kanten im Glas, richtige Farbe in der Mitte.
  - Ray Visibility: Camera **aus**, Diffuse **aus**, Shadow **aus**, Transmission **an**, Glossy **an**. Die Platte erscheint so nur in Brechung und Spiegelung und beleuchtet die Szene nicht.
- Das Licht (HDRI, Studiolichter) bleibt unverändert.

**Farben.** Die Platten enthalten nur zwei Farben und die Kanten dazwischen:

- Grau (Seitenhintergrund): `#F2F0EC`
- Gelb (Sortenfarbe Zitrone): `#FDD506`

**Farbkalibrierung (in Schritt 0).** Die View Transform der `.blend` bleibt, wie sie ist, sonst ändert sich der Look der Flasche.

1. Die Platte testweise für die Kamera sichtbar schalten. Eine reine Grau-Fläche und eine reine Gelb-Fläche rendern und die Pixelfarbe **in der Bildmitte** messen (am Rand wirkt `Platte Rand`). Erwartung: Unter „Standard“ mit Belichtung −2,1 und Basis-Stärke 2^2,1 treffen die exakten Farben (linear umgerechnet) schon ohne Korrektur.
2. Zwischen Textur und Emission sitzt ein Mapping: der Gelbanteil der Textur als Faktor (0 = Grau, 1 = Gelb, aus dem Abstand zu beiden Farben) → Mix aus **korrigiertem** Grau und **korrigiertem** Gelb. Die Kanten werden dabei sauber mitgemischt.
3. Beide Korrekturfarben iterativ anpassen, bis der Render auf ±2 pro Kanal trifft.
4. Ist das Gelb unter der View Transform nicht erreichbar, weil es entsättigt wird: die nächstliegende Farbe nehmen und den Abstand melden. Nicht die View Transform ändern.

**Platten.** Sie liegen im Repo, alle 1440 × 1920 PNG:

- `scripts/render/plates/grau.png`: für `hero-rise`, `front-…` und `hero-liegend`. Beim Quadrat und beim Hero-Standbild einfach die korrigierte Grau-Farbe ohne Textur nehmen.
- `scripts/render/plates/turn-front/f_001.png` … `f_120.png`: eine Platte pro Frame von `turn-front`. Gemessen an der Website bei 1440 × 900 px: wo die gelbe Form beim Hereinscrollen hinter der Flasche liegt, in Bildkoordinaten des Frames.
  - `f_001` ist rein grau, passend zu `ad-…`.
  - Ab etwa der Hälfte steigt das Gelb von unten in die Flasche.
  - `f_120` zeigt die Flasche mitten in der Form.
- Frame _i_ von _N_ nutzt Platte `round((i − 1) · 119 / (N − 1)) + 1`.
- Die Platten gelten für einen Desktop-Viewport. Auf anderen Bildschirmen liegt das Gelb im Glas leicht anders als die Form dahinter. Das ist eine bewusst akzeptierte Grenze, kein Renderfehler.

## Render-Einstellungen

- Licht exakt aus der bestehenden `.blend`. Kein Licht animieren.
- Cycles, ein festes Gerät für alle Renders.
- Samples fest (256, wie in der Datei), **Seed fest, „Animated Seed“ aus**. Richtwert: ca. 25 s pro Bild bei 1440 × 1920, ca. 35 s bei 1920 × 1920 (M3 Pro, Metal).
- Denoiser an. Er darf zwischen Frames nicht sichtbar „kochen“, im Zweifel mehr Samples.
- Kein Schattenfänger. Schatten setzt die Website per CSS, die heutigen Bilder haben auch keinen.
- Ausgabe PNG RGBA, 8 bit.
- Render-Region nur um die Flasche spart viel Zeit. Erlaubt, solange das ausgegebene Bild das volle Format hat: „Crop to Render Region“ **aus**.

## Ablage

Roh-Renders ins Repo, Ordner `renders/` (gitignored):

```
renders/hero-rise/0001.png …            (1920 × 1920)
renders/turn-front/0001.png …           (1440 × 1920; 0001 = Kopie von ad-…)
renders/stills/ad-gruentee-zitrone.png      (letztes hero-rise-Frame, mittig auf 1440 × 1920)
renders/stills/flavor-gruentee-zitrone.png  (Kopie des letzten turn-front-Frames)
renders/stills/front-gruentee-zitrone.png   (eigener Render, grau)
```

Umwandeln nach WebP, mit Manifesten:

```
npm run frames:convert -- hero-rise turn-front stills
```

**Hero-Standbild.** Es läuft nicht durch `convert`, weil es breiter als 1440 ist:

1. Pose von Frame 1 von `hero-rise` mit 3121 × 3121 rendern (gleiche Kamera). Render-Region nur um die Flasche, hier mit „Crop to Render Region“ **an**.
2. Auf den Alpha-Umriss plus 15 px Rand zuschneiden und auf **2400 px Breite** skalieren. Die Höhe ergibt sich und ist ungefähr 800.
3. Als `public/bottle/stills/hero-liegend.png` speichern, mit `sharp` als PNG komprimiert.
4. Die tatsächliche Höhe melden. Die Website liest das Seitenverhältnis aus dem Token `--hero-bottle-ratio` und wird danach angepasst.

## Prüfen, bevor du fertig meldest

1. **Standbilder:** Der Alpha-Umriss von `ad-…`, `front-…` und `flavor-…` liegt bei (484, 246)–(955, 1704), ±3 px.
2. **Werbeblock:** Er liegt in `ad-…` sichtbar zwischen 37,85 % und 75,79 % der Bildhöhe. Mit dem neuen Etikett (nochmal./Restlos) ergab ein Testrender ca. 37,6 % bis 75,7 %. Die genauen neuen Werte messen und melden, nicht selbst im Code ändern.
3. **Hero-Standbild:** `hero-liegend.png` ist 2400 px breit. Deckel rechts, „ADVERTEA“ oben. Es sieht aus wie Frame 1 von `hero-rise`.
4. **Übergänge:**
   - `ad-…` ist das mittig zugeschnittene letzte Frame von `hero-rise`.
   - Frame 1 von `turn-front` ist dieselbe Datei wie `ad-…`.
   - `flavor-…` ist dieselbe Datei wie das letzte Frame von `turn-front`.
5. **Bewegung (an den Keyframe-Werten geprüft, nicht an Bildern):**
   - Spin pro Frame zwischen 0,05° und 3°.
   - Neigung in Frame 1 und im letzten Frame genau 0°, Maximum 12°.
   - Kein Frame-Paar ohne Änderung.
6. **Flüssigkeit:**
   - In jedem 10. Frame ist der Spiegel waagerecht.
   - Das Volumen weicht höchstens 1 % vom Referenzwert ab (aus der Bisektion protokollieren).
   - Liegend liegt die Luft oben.
   - Keine schwarzen Stellen im Glas.
7. **Kontaktbogen:** Jedes 10. Frame beider Sequenzen nebeneinander auf Grau zusammenstellen und mitschicken.

Gib am Ende kurz zurück:

- welche Dateien entstanden sind und wie viele Frames jede Sequenz hat
- die Winkel: `α` und gesamt
- die Korrekturfarben und ihre Restabweichung
- die Höhe von `hero-liegend`
- die Render-Zeit
- alle Abweichungen von diesem Auftrag

## Danach im Code (nicht Teil des Render-Auftrags)

Erledigt Claude Code im Repo, sobald die Renders da sind:

- `hero-rise` endet jetzt bei der Werbefläche: den Flug-Abschnitt bis zur Ankunft in „Warum Werbung“ verlängern. `turn-ad` entfällt.
- Neue Sequenz `turn-front` statt `turn-ad` rückwärts. Fortschritt = Scroll-Fortschritt von „Warum Werbung“ → „Sorten“.
- Standbild `flavor-gruentee-zitrone` in der Sorten-Sektion nutzen. `front-…` bleibt für Shop und Produktseite.
- `--hero-bottle-ratio` an die neue Höhe von `hero-liegend` anpassen.
- Klammer prüfen (`WhyAdsBracket.tsx`), `docs/flasche.md` aktualisieren, die Platzhalter-Ordner `turn-ad` und `intro-place` aufräumen.
