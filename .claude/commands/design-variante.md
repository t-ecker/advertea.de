---
description: Designrichtung als Theme (und bei Bedarf als eigener Branch) ausprobieren
argument-hint: <name> <Beschreibung der Richtung, gern mit Screenshot oder Referenz-URL>
---

Designrichtung: $ARGUMENTS

1. Lies `docs/design.md` (Abschnitt „Phase 2“ und „Was das Design ausdrücken soll“) und die vorhandenen Themes in `src/styles/themes/`.
2. Wenn eine Referenz oder ein Screenshot mitkommt: beschreibe in 3–5 Stichpunkten, was du daraus übernimmst (Typografie, Farbe, Rhythmus, Bewegung). Ideen übernehmen, nicht nachbauen.
3. Entscheide, ob die Richtung nur Tokens ändert (Theme reicht) oder Layout und Animationen (zusätzlich Branch `design/<name>`).
4. Zeige einen Plan:
   - Farben, Schriften, Typo-Skala, Radien, Motion-Werte der Richtung
   - was sich an Struktur oder Animation ändert und auf welchem Branch
   - wie die Flasche auf den neuen Hintergrund wirkt
   - Prüfung gegen die Anti-Patterns von impeccable
5. **Warte auf Freigabe.**
6. Baue das Theme in `src/styles/themes/<name>.css`, registriere es für den `?theme=`-Schalter und nenne am Ende die Preview-URL mit Parameter.
