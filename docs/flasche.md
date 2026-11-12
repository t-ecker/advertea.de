# Die Flasche – technisches Konzept

Die Flasche muss fotorealistisch aussehen. Echtzeit-3D im Browser wirkt bei Glas und Flüssigkeit schnell nach Computergrafik. Deshalb gibt es **kein Echtzeit-3D**, sondern nur vorgerenderte Bilder aus unserem 3D-Modell:

- **Startseite:** Bildsequenzen, per Scroll abgespielt.
- **Shop, Produktseite, Buchungstool:** Standbilder. Keine 360°-Drehung.

## Vorbild: pear.no

Am 10.11.2026 im Browser untersucht. Die Seite spielt keine 3D-Modelle ab, sondern vorgerenderte Einzelbilder:

- Pro Animation ein Ordner mit durchnummerierten Frames, z. B. `/films/model/v28/1440/f_001.webp` bis `f_121.webp`.
- Zwei Größen pro Sequenz: 768 px und 1440 px Breite. Eine `manifest.json` nennt die Frame-Anzahl pro Größe: `{"tiers":{"768":{"count":121},"1440":{"count":121}}}`.
- WebP, ca. 30–70 KB pro Frame. Eine Sequenz mit 121 Frames hat also ca. 5–7 MB.
- Die Frames laden nicht der Reihe nach, sondern grob nach fein: erst einige Stützstellen, dann die Lücken dazwischen. So ist früh eine ruckelige, aber vollständige Animation da.
- Gezeichnet wird in ein `<canvas>`.

## Render-Pipeline

**Werkzeug:** Blender mit Cycles (kostenlos). Falls das Modell in einem anderen Programm liegt, entweder nach Blender exportieren oder die Sequenzen dort mit denselben Regeln rendern.

**Regeln für alle Renders**

- Eine `.blend`-Datei mit fester Licht-Szene (HDRI + Studiolichter) für alle Sequenzen und Standbilder. Licht ändert sich nie, sonst springt die Flasche sichtbar.
- **Transparenter Hintergrund:** Film → Transparent und „Transparent Glass“ aktivieren. Ausgabe als PNG mit Alpha, danach Umwandlung in WebP mit Alpha. So passt die Flasche auf jede Hintergrundfarbe. Das ist wichtig, weil das Design noch nicht feststeht.
- Schatten über eine Shadow-Catcher-Fläche unter der Flasche, damit er im Alpha-Kanal mitkommt.
- Kamera-Brennweite und Bildausschnitt in allen Sequenzen gleich. Jede Sequenz beginnt exakt mit dem letzten Frame der vorherigen.
- Etiketten als austauschbare Bild-Texturen. Eine Textur pro Sorte (`label-<sorte>.png`).
- Render-Einstellungen in einem Python-Skript (`scripts/render/render.py`) festhalten, damit jede Person exakt gleich rendern kann.

**Umwandlung:** Skript `scripts/render/convert.mjs` (mit `sharp`) wandelt PNGs in WebP (Qualität ca. 80) in den Breiten 768 und 1440 um und schreibt die `manifest.json`.

## Ordnerstruktur

```
public/bottle/
  <sequenz>/
    manifest.json
    768/f_001.webp …
    1440/f_001.webp …
  stills/
    front-<sorte>.webp      # Etikett vorne: Hero, Shop, Produktseite
    ad-<sorte>.webp         # Werbefläche vorne: Sektion 2, Werbekunden-Seiten
    flavor-<sorte>.webp     # Front mit Sortenfarbe im Glas: Sektion 3 (letztes Frame von turn-front)
```

## Sequenzen (nur Startseite)

| ID               | Wofür                        | Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Frames (Richtwert) |
| ---------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `intro-place`    | Startseite, beim Laden       | Eine Hand bringt die Flasche aus Richtung 4 Uhr (rechts unten) ins Bild, lässt sie los und zieht sich in dieselbe Richtung zurück. Kamera wie bei allen Sequenzen, Flasche aufrecht (die Neigung im Hero kommt per CSS). Letztes Frame = Standbild `front`                                                                                                                                                                                                                                                            | 45–60              |
| `hero-rise`      | Startseite, Hero → Sektion 2 | **Gerendert (Zitrone).** Die liegende Flasche richtet sich auf, dreht dabei auf dem kurzen Weg zur Werbefläche und neigt sich in der Mitte (Boden sichtbar). Quadrat 2880 × 2880 (Einheiten 1920), Flüssigkeitsspiegel in jedem Frame waagerecht. Erstes Frame = `hero-liegend.png`, letztes Frame = `ad-<sorte>` mittig im Quadrat. Verschieben und Skalieren per CSS (HomeScroll, `RISE`)                                                                                                                           | 120                |
| `turn-front`     | Startseite 2 → 3             | **Gerendert (Zitrone).** Dreht von der Werbefläche in derselben Richtung über die Rückseite zur Front, in der Mitte geneigt. Im Glas steigt die gelbe Sortenform auf. Erstes Frame = `ad-<sorte>`, letztes = `flavor-<sorte>`. Rückwärts für 3 → 2                                                                                                                                                                                                                                                                    | 120                |
| `flavor-<sorte>` | Startseite 3                 | Kurze Halbdrehung, in der das Etikett zur nächsten Sorte wechselt; alternativ Überblendung zwischen `front`-Standbildern                                                                                                                                                                                                                                                                                                                                                                                              | 30–45 pro Wechsel  |
| `turn-back`      | Startseite 3 → 4             | **Gerendert (Mate & Blutorange).** Dreht von der Front in derselben Richtung wie `turn-front` über die Werbefläche zur Rückseite (Nährwerte, Frame 120) und weiter, bis das Bio-Siegel vorn steht (Frame 132). Kamera fest, Zoom und Position per CSS (Pose `sustainability`). Erstes Frame = `flavor-mate-blutorange`, letztes = `back-mate-blutorange` (HD 2160 × 2880). Die Website verteilt den Scroll über den Drehwinkel (`src/components/bottle/timing.ts`), weil die Drehung bei Frame 120 im Render abbremst | 132                |

**Intro:** `intro-place` läuft zeitgesteuert (nicht per Scroll), einmal beim Laden. Die Hand kann ein 3D-Modell in Blender sein oder eine gefilmte Hand vor Greenscreen, freigestellt mit Alpha. Wichtig ist nur, dass das letzte Frame exakt dem Standbild entspricht.

**Stand:** Alles gerendert: `hero-rise` und `turn-front` (Zitrone, `docs/render-auftrag-zitrone.md`), `turn-back` und die Standbilder für Kamille & Pfirsich und Mate & Blutorange (`docs/render-auftrag-sorten.md`). Die Sorten wechseln in Sektion 3 über die Standbilder `flavor-*`, ohne eigene Sequenz.

**Ladegewicht:** Grob 20–30 MB für die ganze Startseite auf Desktop. Deshalb: Sequenzen erst laden, wenn ihre Sektion näher kommt; mobil die 768er-Größe; das erste Frame jeder Sequenz zuerst.

## Player-Komponente (`src/components/bottle/`)

- `useFrameSequence(id)`: lädt `manifest.json`, wählt die Größe nach Bildschirmbreite und Pixeldichte, lädt Frames grob nach fein, liefert für jeden Fortschritt (0–1) das nächstliegende geladene Frame.
- `<SequenceCanvas>`: zeichnet das Frame per `drawImage` in ein Canvas, angepasst an `devicePixelRatio`. Zeichnet nur, wenn sich das Frame ändert.
- Startseite: ein einziges fixiertes Canvas rechts. Eine GSAP-Timeline mit ScrollTrigger (`scrub`) steuert, welche Sequenz bei welchem Fortschritt läuft.
- Standbilder überall sonst über `next/image`.
- **Reduced Motion:** keine Sequenzen; pro Sektion das passende Standbild (letztes Frame), weich überblendet.
- **Platzhalter:** Solange es keine Renders gibt, nutzt der Player Platzhalter-Frames (per Skript erzeugt: graue Flaschen-Silhouette mit Frame-Nummer). So kann das Team bauen, ohne auf die Renders zu warten. Echte Frames ersetzen später nur die Dateien.
