# Entscheidungen

Hier dokumentiert Claude Code Entscheidungen, die spätere Sessions kennen müssen. Jede Session liest vor dem Start die Dateinamen und öffnet die passenden Einträge.

## Wann ein Eintrag nötig ist

- Eine Festlegung, die über die eigene Datei hinaus wirkt: neue Dependency, neues Token, geänderte Struktur, Muster für Animationen, Umgang mit der Flasche.
- Ein gelöstes Problem, in das andere wieder laufen könnten (z. B. „Lenis und ScrollTrigger brauchen X“).
- Eine Abweichung von `docs/aufbau.md` oder `docs/design.md`. Dann zusätzlich das betroffene Dokument anpassen.

Kein Eintrag für reine Umsetzungsdetails einer einzelnen Komponente.

## Format

Eine Datei pro Entscheidung, damit parallele Branches keine Merge-Konflikte erzeugen:

`docs/entscheidungen/JJJJ-MM-TT-kurzes-thema.md`

```markdown
# Kurzes Thema

- Datum: JJJJ-MM-TT
- Branch: feat/…
- Betrifft: Dateien oder Bereiche

## Entscheidung

Ein bis drei Sätze, was gilt.

## Grund

Warum, und welche Alternative verworfen wurde.
```

Eine Entscheidung ändert sich? Neue Datei anlegen und in der alten oben „Ersetzt durch: <Datei>“ ergänzen.
