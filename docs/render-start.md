# Render-Start: Kontext für den ausführenden Agenten

Du führst `docs/render-auftrag-zitrone.md` aus und bist dafür verantwortlich, bis die Dateien in `public/bottle/` liegen. Der Auftrag gilt vollständig. Diese Datei ergänzt ihn um die Umgebung und um Regeln zum Token-Sparen.

## Dateien (Mac, `/Users/tomecker/Desktop/advertea/`)

- Szene: `flasche Render/advertea_flasche_v2.blend` (fertig vorbereitet, nicht am Look ändern)
- Etikett: `flasche Render/label_final.png` (in der Szene schon eingebunden)
- Änderungen und Regler der Szene: `flasche Render/_realismus/ÄNDERUNGEN.md`
- Look-Referenz: `flasche Render/_realismus/f_front.png`, `f_ad.png`
- Muster für Hintergrund-Renders: `flasche Render/_realismus/test.py` und `run.sh`
- Repo: `website1/` (Platten in `scripts/render/plates/`, Umwandlung `scripts/render/convert.mjs`)

Ordner-Zugriff: `/Users/tomecker/Desktop/advertea` per `device_request_folder_access` anfragen.

## Umgebung (wichtig, spart Fehlversuche)

- Blender 5.2.3 läuft als GUI mit Blender-MCP. Code darin mit `Blender__execute_blender_code`. Der `_for_cli`-Weg geht nicht (kein BLENDER_PATH).
- `device_bash` ist eine **Linux-VM**, kein macOS. Dort gibt es kein Blender, und `sharp` lädt dort nicht. Gut für Dateien, Python/PIL, Zählen, Prüfen.
- Renders und `npm` laufen auf dem Mac: aus `execute_blender_code` per `subprocess.Popen(..., start_new_session=True)` starten.
  - Blender: `/Applications/Blender.app/Contents/MacOS/Blender -b <blend> --python <skript> -- <args>`
  - Node/npm: `/opt/homebrew/bin/npm`, PATH um `/opt/homebrew/bin` ergänzen, `cwd` = Repo.
- Löschen in den Mac-Ordnern ist gesperrt (`rm` schlägt still fehl). Neue Dateien schreiben statt löschen. Fertig-Marker nicht per Löschen zurücksetzen, sondern Zeitstempel vergleichen.
- Renderzeit: ca. 25 s pro Bild bei 1440 × 1920, ca. 35 s bei 1920 × 1920, 256 Samples, Metal.

## Bekannte Werte

- Einzige Kamera: `Kamera_Vorne` (Pitch 0, Shift Y −0,0949). Umriss aufrecht bei Spin 0: (484, 245)–(955, 1704).
- Rig: Objekt `Flasche` (Empty, Ursprung am **Boden**, z = 0). Kinder: Glas, Tee, Etikett, Deckel. Der Pivot des Rigs muss in die Flaschenmitte (Flasche ca. 0–0,199 m hoch).
- Werbefläche: `Flasche.rotation_euler.z = −120,2°` (aus altem Skript, am Bild geprüft). Also α ≈ 120,2°, Richtung negativ. `turn-front` dreht in derselben Richtung weiter bis −360°.
- Tee: Oberkante z = 0,1725 m, liegt 0,1 mm in der Glaswand. Referenzvolumen = heutiges Objekt `Tee`.
- Werbeblock mit neuem Etikett laut Testrender ca. 37,6 % bis 75,7 % (alt 37,85 % bis 75,79 %). Genau messen und melden.

## Vorgehen mit wenig Tokens

1. Ein Skript `website1/scripts/render/render.py` schreiben, das alles erledigt: Rig, Keyframes, Tee-Spiegel per Bisektion, Platten pro Frame, alle Sequenzen und Standbilder. Es überspringt Frames, die schon existieren (fortsetzbar), und schreibt eine Fortschrittsdatei (`renders/progress.txt`: Sequenz, Frame, Sekunden).
2. Ein Skript `website1/scripts/render/check.py` schreiben, das die Punkte aus „Prüfen, bevor du fertig meldest“ prüft und **nur Text** ausgibt. Dazu baut es den Kontaktbogen als Datei.
3. Schritt 0 aus dem Auftrag per Skript, Ergebnis als Zahlen. Bilder nur ansehen, wenn eine Zahl abweicht.
4. Test: 5 Schlüsselframes je Sequenz in 25 % Größe. **Ein** Kontaktbogen, **einmal** ansehen. Danach Tom kurz Bescheid geben.
5. Voll-Render im Hintergrund starten, umschlossen von `caffeinate -i -s -w <PID>` (verhindert Ruhezustand, solange Blender rendert). Danach **nicht pollen**: eine Erinnerung per `send_later` für ca. 2,5 Stunden setzen, bis dahin nichts tun.
6. Nach dem Render: `check.py` laufen lassen, `npm run frames:convert -- hero-rise turn-front stills` auf dem Mac, Hero-Standbild wie im Auftrag. Den finalen Kontaktbogen einmal ansehen. Dann melden, was der Auftrag verlangt.

Bilder ansehen ist teuer: insgesamt höchstens 3 bis 4 Bilder. Keine Einzel-Frames ansehen, außer zur Fehlersuche.

Stopp-Bedingungen aus dem Auftrag gelten. Bei Stopp: Tom kurz melden, nicht selbst den Look der Szene ändern.
