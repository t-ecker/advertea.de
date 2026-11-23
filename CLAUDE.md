# Advertea – Website

Semesterprojekt (HHN, Online Marketing). Fallunternehmen GreenSip verkauft den Cold-Brew-Tee **Advertea**: Werbung auf der Flasche finanziert den niedrigen Preis. Die Seite läuft ca. 2 Monate auf advertea.de (Vercel). Vier Teammitglieder bauen sie komplett mit Claude Code. Ziel: Awwwards-Niveau, viele Animationen, Nachhaltigkeit wird über das Design spürbar, nicht nur über Text.

## Dokumente – vor der Arbeit lesen, was die Aufgabe betrifft

- `docs/aufbau.md` – Seiten, Sektionen, Inhalte, Owner, Status. **Immer lesen.**
- `docs/marke.md` – Produkt, Werte, Zielgruppen (Lena, Jonas), Ton. Lesen bei Texten und Inhalten.
- `docs/flasche.md` – Wie die Flasche technisch funktioniert (vorgerenderte Bildsequenzen). Lesen bei allem, was die Flasche betrifft.
- `docs/design.md` – das festgelegte Design: Tokens, Bausteine für Unterseiten, Motion-Regeln. Lesen bei allem Visuellen. `DESIGN.md` im Root ist dieselbe Designwelt im Impeccable-Format.
- `docs/preisrechnung.md` – Wie aus 0,99 € der Preis für Werbekunden (0,41 €) und die Ersparnis für Käufer (0,75 €) wird, und wer welche Zahl sieht. Lesen bei allem mit Preisen.
- `docs/entscheidungen/` – Entscheidungen früherer Sessions. Vor dem Start die Dateinamen überfliegen und passende Einträge lesen.

## Stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS v4; alle Werte kommen aus Tokens in `src/styles/tokens.css`
- GSAP + ScrollTrigger für Scroll-Animationen, Lenis für Smooth Scroll
- Motion (motion.dev) für UI-Animationen und Springs (Sheets, Hover, Drag)
- Kein Echtzeit-3D (kein three.js). Die Flasche besteht aus vorgerenderten Bildern.
- Zustand für Warenkorb und Buchungstool-State (persistiert in localStorage)
- Keine Component Library. Komponenten bauen wir selbst in `src/components/ui/`.
- Neue Dependencies nur nach Rückfrage.

## Ordner

```
src/app/               Routen (siehe docs/aufbau.md)
src/sections/          eine Datei pro Sektion, z. B. home/Hero.tsx
src/components/ui/     Basis-Komponenten (Button, Heading, Section, Sheet …)
src/components/bottle/ Flaschen-Player und -Logik
src/content/           ALLE Texte als TS-Objekte, nie hart im JSX
src/styles/            tokens.css
src/lib/               Helfer, Stores
public/bottle/         Bildsequenzen (Format: docs/flasche.md)
```

## Arbeitsweise

- **Befehle:** `/aufgabe <was>` startet eine Aufgabe, `/fertig` schließt ab.

1. **Erst planen, dann bauen.** Vor jeder Aufgabe einen kurzen Plan zeigen (betroffene Dateien, Vorgehen, offene Fragen; max. ~10 Zeilen) und auf Freigabe warten. Ohne Plan direkt umsetzen nur bei Kleinigkeiten (Tippfehler, einzelner Wert) oder wenn der Nutzer „mach direkt“ sagt.
2. **Bei Unklarheiten fragen statt raten.** Besonders, wenn `docs/aufbau.md` etwas offen lässt.
3. **Eine Aufgabe pro Session.** Nur Dateien ändern, die zur Aufgabe gehören. Fremde Sektionen (anderer Owner in `aufbau.md`) nicht anfassen; nötige Änderungen dort vorschlagen.
4. **Sparsam mit Tokens:** gezielt editieren statt Dateien neu schreiben; keine langen Zusammenfassungen; keine Screenshots oder Browser-Checks ohne Aufforderung. Der Nutzer schickt Screenshots, wenn etwas visuell nicht passt.
5. **Abschluss:** `/fertig` ausführen (Lint, Build, Status in `aufbau.md`, Entscheidung dokumentieren).
6. Bei Library-APIs (GSAP, Next.js, Motion, Lenis) im Zweifel aktuelle Doku prüfen statt aus dem Gedächtnis schreiben.

## Harte Regeln

- Nur Tokens nutzen: keine festen Farben, Abstände, Schriftgrößen, Dauern oder Easings im Code.
- Texte nur aus `src/content/`. UI-Sprache Deutsch, Code und Bezeichner Englisch.
- Jede Animation hat eine `prefers-reduced-motion`-Variante (siehe `docs/design.md`).
- Nur `transform` und `opacity` animieren.
- Mobil zuerst mitdenken: jede Sektion muss bei 375 px funktionieren.
- Checkout, Buchungstool und (optional) Kampagnen-Check sind Demos: **keine Daten werden gesendet oder gespeichert** außer im localStorage des Besuchers. Kein Backend, keine Datenbank, kein Tracking, keine Analytics.
- Bilder als AVIF/WebP über `next/image`; Videos stark komprimiert und lazy.
- **Bilder mitdenken.** Gute Seiten leben von Fotos und Videos. Wo ein Bild eine Sektion stärker macht, plane es ein, auch wenn es noch nicht existiert: Platzhalter mit passendem Seitenverhältnis und eine kurze Bildbeschreibung im Plan, damit das Team das Bild erzeugen kann. Eine Sektion darf ohne Bild auskommen, wenn Typografie oder Bewegung sie trägt, aber nicht nur deshalb, weil gerade kein Bild vorhanden ist. Verläufe, Icons oder Deko-SVGs sind kein Ersatz für ein fehlendes Bild.

## Skills – wer ist wofür zuständig

- **impeccable** (v4.8): Design-Qualität und Anti-AI-Slop. Gilt für alles Visuelle; sein Hook prüft UI-Dateien automatisch nach jeder Änderung. Befehle wie `/impeccable critique <ziel>`, `bolder`, `quieter`, `polish`, `audit` nur auf Aufforderung ausführen.
  - **Phase 3** (seit 13.11.2026, siehe `docs/design.md`): Das Design der Startseite ist festgelegt. `DESIGN.md` und `.impeccable/design.json` beschreiben es für Impeccable. Unterseiten bauen nur aus vorhandenen Tokens, Komponenten und den Bausteinen in `docs/design.md`. Impeccable erfindet keine neue Designwelt. Ändert sich das Design, `docs/design.md`, `DESIGN.md` und `.impeccable/design.json` gemeinsam anpassen.
  - `PRODUCT.md` (von `/impeccable init`) fasst `docs/marke.md` zusammen. Bei Widersprüchen gilt `docs/marke.md`.
  - Das eigene Prüfen per Screenshot aus impeccable nur auf Aufforderung (Token-Regel oben).
- **apple-design**: alles, was man anfasst: Bottom-Sheet-Menü, horizontaler Sorten-Wisch auf Mobil, Buttons, Cards, Formulare im Checkout und Buchungstool.
- **mobile-native** (Emil Kowalski, MIT): die Plattform-Ebene auf dem Handy: Antipp-Feedback, Eingabefelder ohne Zoom, Safe Areas (Notch, Home-Indicator), Statusleisten-Farbe, `touch-action`. Gilt bei allem, was mobil angefasst wird. Lenis bleibt für das Scrollen zuständig; bei Konflikten gilt `docs/design.md`. Echte Geräte prüft der Nutzer.
- **Scroll-Inszenierung** (Startseite, Flaschen-Sequenzen): GSAP + ScrollTrigger nach `docs/design.md`. Hier gilt die Zurückhaltung aus apple-design nicht.

**Konflikte zwischen Skills – so entscheiden:**

- Schriften: Vorgabe aus `docs/design.md`. Nicht die Systemschrift (apple-design §15), nicht Inter.
- Federn mit Nachschwingen: nur nach echtem Schwung (Sheet loslassen, Wisch durch die Sorten). Sonst keine Bounce/Elastic-Easings.
- Cards: Die Kauf-Card auf der Produktseite ist gewollt. Sonst gilt Impeccables Regel gegen Card-Raster.
- Bei sonstigen Widersprüchen: `docs/design.md` > dieses Dokument > Skills.

## Git

- `main` ist geschützt. Jede Aufgabe auf eigenem Branch: `feat/<bereich>`, `fix/<bereich>`, `design/<richtung>`.
- Merge nur per Pull Request mit grünem CI (Lint + Build). Review über den Vercel-Preview-Link.
- Commit-Messages auf Deutsch: `bereich: was geändert wurde`.
- Nach jedem funktionierenden Zwischenschritt committen.

## Befehle

```
npm run dev     # lokal starten
npm run lint    # ESLint + Prettier-Check
npm run build   # Produktions-Build, muss vor PR grün sein
```
