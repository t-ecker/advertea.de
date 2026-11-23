---
name: Advertea
description: Bio-Cold-Brew-Tee, dessen Preis die Werbung auf der Flasche zahlt. Ruhiger warmer Grund, das Etikett bringt die Farbe.
colors:
  paper-warm: "oklch(0.955 0.006 80)"
  paper-light: "oklch(0.985 0.004 80)"
  ink: "oklch(0.2 0.008 70)"
  ink-muted: "oklch(0.46 0.01 70)"
  hairline: "oklch(0.86 0.008 75)"
  lemon-accent: "oklch(0.89 0.16 98)"
  label-zitrone: "oklch(0.88 0.18 95)"
  label-kamille: "#f7be94"
  label-mate: "#e4572e"
  on-photo: "oklch(0.975 0.006 85)"
  photo-placeholder: "oklch(0.32 0.012 70)"
  chart-make: "oklch(0.27 0.004 90)"
  chart-trade: "oklch(0.53 0.006 85)"
  chart-tax: "oklch(0.76 0.012 85)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(3rem, 2rem + 4.5vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  hero:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.5rem, 0.6rem + 3.5vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.5rem, 1.75rem + 3.5vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.75vw, 1.875rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.005em"
  figure:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 1.6vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
rounded:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.75rem"
  pill: "999px"
spacing:
  unit: "0.25rem"
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 3rem)"
  stack: "clamp(1.5rem, 1rem + 2vw, 3rem)"
  section: "clamp(4rem, 2rem + 9vw, 11rem)"
  prose: "40rem"
  content: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-warm}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  button-secondary:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  button-light:
    backgroundColor: "{colors.on-photo}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  nav-pill-mobile:
    backgroundColor: "{colors.paper-light}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.375rem 0.375rem 0.75rem"
  cart-badge:
    backgroundColor: "{colors.lemon-accent}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
  social-card:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.5rem 0"
  media-card:
    backgroundColor: "{colors.photo-placeholder}"
    rounded: "{rounded.lg}"
---

# Design System: Advertea

Werte stehen normativ in `src/styles/tokens.css`. Regeln und Bausteine für neue Seiten stehen ausführlich in `docs/design.md`. Diese Datei fasst beides für Impeccable zusammen. Bei Widersprüchen gilt: `tokens.css` > `docs/design.md` > diese Datei.

## Overview

**Creative North Star: "Das ehrliche Etikett"**

Die Seite ist ein ruhiger, warmer Grund, auf dem das Produkt spricht. Farbe gibt es nur dort, wo ein Etikett ist: Zitronengelb, Pfirsich, Blutorange. Alles andere ist warmes Papiergrau und fast Schwarz. Dadurch wirkt jede Flasche, jedes Diagramm und jede Sortenform wie ein Farbklecks auf einem sauberen Blatt.

Die Haltung ist selbstbewusst und direkt. Werbung zahlt den Preis, und das sagt die Seite offen. Das Freche steckt in Sprache und Bewegung, nicht im Dekor: große fette Headlines mit engem Satz, Flaschen-Renders, die beim Scrollen fliegen, drehen und anhalten, ein Mini-Game ganz unten. Nachhaltigkeit zeigt sich über Reduktion, echte Handyfotos aus dem Alltag und ruhiges Licht, nie über Blätter-Icons oder Grün.

Die Dichte ist niedrig: viel Luft, eine Aussage pro Sektion, eine Hauptaktion pro Sektion.

**Key Characteristics:**

- Warmer, flacher Papiergrund, keine Verläufe, keine Texturen
- Eine Schrift (Geist), fette Headlines mit enger Laufweite, oft zweizeilig mit festem Umbruch
- Sättigung nur aus den Etikettfarben der drei Sorten
- Schwarze Pillen-Buttons mit Pfeil
- Echte Handyfotos statt Stock, vorgerenderte Flaschen statt 3D
- Viel Scroll-Inszenierung, immer mit ruhiger Reduced-Motion-Variante

## Colors

Warmes Papier und Tinte, dazu drei Etikettfarben als einzige Sättigung.

### Primary

- **Tinte** (oklch(0.2 0.008 70)): Text, Headlines, primäre Buttons, Linien in Faktenlisten. Ein warmes fast Schwarz, nie reines Schwarz.

### Secondary

- **Etikett Zitrone** (oklch(0.88 0.18 95)): Hauptsorte. Werbefläche im Diagramm, Form hinter der Flasche, Cursor-Kreis auf allen Seiten ohne eigene Sorte.
- **Etikett Kamille & Pfirsich** (#f7be94): nur bei dieser Sorte (Sortenform, Produktseite, Cursor).
- **Etikett Mate & Blutorange** (#e4572e): nur bei dieser Sorte.

### Tertiary

- **Zitronen-Akzent** (oklch(0.89 0.16 98)): winzige Akzente: Warenkorb-Badge, Textauswahl. Nie als Fläche.

### Neutral

- **Warmes Papier** (oklch(0.955 0.006 80)): Seitenhintergrund überall.
- **Helles Papier** (oklch(0.985 0.004 80)): Karten, die auf dem Grund liegen (Social-Karte, Nav-Pille mobil).
- **Tinte gedämpft** (oklch(0.46 0.01 70)): Leads, Beschriftungen, Hinweise.
- **Haarlinie** (oklch(0.86 0.008 75)): Trennlinien in FAQ und Footer, Rand sekundärer Buttons.
- **Diagramm-Grau** (chart-make / chart-trade / chart-tax): Kostenanteile in Diagrammen, dunkel nach hell.
- **Foto-Platzhalter** (oklch(0.32 0.012 70)) und **Auf Foto** (oklch(0.975 0.006 85)): Flächen hinter Fotos und Text auf dunklen Bildern.

### Named Rules

**The Label Rule.** Sättigung kommt nur aus einem Etikett. Eine Etikettfarbe erscheint nur dort, wo ihre Sorte gezeigt oder gemeint ist. Keine weiteren bunten Flächen.

**The No-Pure Rule.** Kein #000, kein #fff. Tinte und Papier sind immer leicht warm.

## Typography

**Display Font:** Geist (mit ui-sans-serif, sans-serif)
**Body Font:** Geist (mit ui-sans-serif, sans-serif)

**Character:** Eine neutrale, technische Grotesk, die durch Größe, Gewicht und engen Satz laut wird. Headlines sind fett und dicht, Fließtext ist ruhig und luftig.

### Hierarchy

- **Display** (700, clamp(3rem → 6rem), 0.92): eine Riesenzeile pro Seite, die als Bild wirkt (Community-Zeile, Footer-Schriftzug „ADVERTEA“).
- **Hero** (700, clamp(2.5rem → 4.5rem), 1): Hero und Headlines neben einer Grafik.
- **Headline** (700, clamp(2.5rem → 5rem), 0.98): Seitentitel der Unterseiten, große Sektions-Headlines.
- **Title** (700, clamp(1.875rem → 3.25rem), 1.05): Standard-Sektions-Headline.
- **Subtitle** (500, clamp(1.375rem → 1.875rem), 1.15): Zwischentitel, FAQ-Fragen.
- **Lead** (400, clamp(1.125rem → 1.375rem), 1.45): Einleitung unter Headlines, gedämpft, max. 40rem breit (im Seitenkopf 32rem).
- **Body** (400, 1rem, 1.55): Fließtext, Buttons, Links. Max. 40rem breit.
- **Label** (400, 0.875rem, 1.45): Beschriftungen, Meta, Hinweise, immer gedämpft.
- **Figure** (700, clamp(2.25rem → 2.75rem), 1, tabular-nums): Kennzahlen wie Preis und Anteile.

### Named Rules

**The Two-Line Rule.** Headlines brechen an einer festen Stelle in zwei Zeilen um (zwei Block-Spans, Text als Array im Content), nicht dem Zufall der Breite überlassen.

**The No-Period Rule.** Keine Schlusspunkte in Headlines, Leads und kurzen Texten. Keine Kursivschrift. Keine Versalien-Labels über Headlines.

## Layout

Seitenrand `gutter` (1–3rem fließend), Inhalt maximal 80rem breit und zentriert. Sektionen haben `section` (4–11rem) Abstand nach oben und unten, Blöcke innerhalb einer Sektion `stack` (1,5–3rem). Auf Desktop ein 12-Spalten-Raster: Text links, Bild, Grafik oder Flasche rechts ist das Grundmuster. Fließtext nie breiter als 40rem.

Startseiten-Sektionen halten beim Scrollen an (sticky), während sich etwas aufbaut, und sind dafür höher als der Bildschirm. Unterseiten nutzen das sparsam.

Mobil (ab 375 px) wird alles gestapelt, Text zuerst. Die Navigation sitzt mobil als Pille unten in der Mitte, auf Desktop oben rechts mit dem Logo oben links.

## Elevation & Depth

Die Seite ist flach. Tiefe entsteht durch die gerenderte Flasche (Glas, Licht, weicher Bodenschatten im Hero) und durch Karten, die schräg über einer Zeile schweben. Schatten gibt es nur für Dinge, die über der Seite liegen.

### Shadow Vocabulary

- **Schwebend** (`box-shadow: 0 4px 12px oklch(0.2 0.008 70 / 0.08), 0 16px 40px oklch(0.2 0.008 70 / 0.08)`): Karten, die über Inhalt liegen (Social-Karten der Community-Collage).
- **Leicht** (`box-shadow: 0 1px 2px oklch(0.2 0.008 70 / 0.06), 0 2px 8px oklch(0.2 0.008 70 / 0.05)`): kleine Overlays.

### Named Rules

**The Lines-Not-Boxes Rule.** Gruppen werden mit einer Linie oben (`border-top`) getrennt, nicht in Kästen mit Hintergrund gepackt. Karten mit Schatten nur, wenn sie wirklich über etwas liegen.

## Shapes

Weiche, runde Formen, passend zur Flasche: Buttons, Navigation und Badges sind Pillen. Bild- und Videokarten haben 1,75rem Radius, Social-Karten 1rem, Bilder darin 0,5rem. Linien sind dünn (1px Haarlinie, 2px für Klammer und Diagrammlinie). Hinter der Flasche in der Sorten-Sektion liegt eine flüssige, organische Form in der Etikettfarbe, sonst gibt es keine Deko-Formen.

## Components

### Buttons

Satt, klar, eine Hauptaktion pro Sektion.

- **Shape:** Pille (999px), mindestens 3rem hoch, 1,5rem Innenabstand seitlich.
- **Primary:** Tinte als Fläche, Papier als Schrift, Body-Größe medium. Hauptaktionen tragen rechts ein Pfeil-Icon.
- **Hover / Focus:** Ein heller Schleier legt sich über den Button (Papier mit 15 % Deckkraft), der Button selbst bleibt deckend. Beim Drücken skaliert er auf 0,97. Fokus: 2px Tinten-Ring mit 3px Abstand.
- **Secondary:** helles Papier mit Haarlinien-Rand. **Light / On Photo:** nur auf Fotos.

### Cards / Containers

- **Social-Karte:** helles Papier, 1rem Radius, 0,5rem Innenabstand, schwebender Schatten, Foto mit 0,5rem Radius, darunter Nutzername und Likes in Label-Größe.
- **Medienkarte:** Video oder Foto mit 1,75rem Radius, Platzhalter-Fläche dahinter, kein Rand, kein Schatten.
- **Faktenliste:** keine Karte, sondern Punkte mit 1px Tinten-Linie oben, Titel fett, Text gedämpft in Label-Größe.

### Kauf-Card (Produktseite)

Die einzige gewollte Card: helles Papier, 1,75rem Radius, leichter Schatten. Sorte, Preis als Kennzahl (daneben durchgestrichen der Preis ohne Werbung, Strich in der Etikettfarbe), Menge, eine Hauptaktion.

### Preis-Balken

Die Diagramm-Sprache der Startseite als Balken: Graustufen für die Kostenanteile, die gelb gestreifte Werbefläche liegt über dem rechten Ende und ragt leicht über den Balken hinaus. Baut sich einmal auf oder an den Scroll gekoppelt (Warum Werbung).

### Formulare (Checkout, Buchung)

Felder ohne Kasten: Beschriftung in Label-Größe oben, Tinten-Linie unten. Auswahl (Radio, Checkbox) als ganze Zeile mit Haarlinie oben, die gewählte Zeile bekommt eine Tinten-Linie. Schritte sind nummeriert und durch Linien getrennt.

### Riesenzeile und Leitsatz (Unterseiten)

Eine Zeile pro Seite, die als Bild wirkt: der Preis über dem Regal im Shop, der Sortenname hinter der Flasche, der Leitsatz auf „Über uns“, dessen Wörter sich beim Scrollen mit Tinte füllen.

### Navigation

Desktop: Textlinks oben rechts in Body medium, Hover per Deckkraft, aktive Seite unterstrichen. Daneben „Shop“ als schwarze Pille. Logo „ADVERTEA“ fett oben links (auf Unterseiten). Mobil: alles in einer hellen Pille unten in der Mitte. Der Warenkorb erscheint als runder Kreis mit gelbem Zähler, sobald etwas drin ist.

### Akkordeon (FAQ)

Fragen in Subtitle-Größe, getrennt durch Haarlinien, Antworten gedämpft und max. 40rem breit.

### Cursor-Kreis (Signatur)

Auf Desktop folgt ein Kreis (1,75rem) mit sehr kurzer, schmaler Spur (140ms) der Maus. Er liegt hinter allen Inhalten, ist also nur auf dem freien Papier sichtbar, und trägt die Etikettfarbe der Sorte, die gerade zu sehen ist.

### Flasche (Signatur)

Vorgerenderte Bildsequenzen und Standbilder, nie Echtzeit-3D. Auf der Startseite fliegt, dreht und schwebt sie, an den Scroll gekoppelt. Unterseiten zeigen sie meist als Standbild.

### Footer-Schriftzug (Signatur)

„ADVERTEA“ über die volle Breite, unten leicht angeschnitten. Die Buchstaben steigen einmal auf, wenn der Footer ins Bild kommt.

## Do's and Don'ts

### Do:

- **Do** jeden Wert aus `src/styles/tokens.css` nehmen. Fehlt einer, neues Token anlegen.
- **Do** Headlines fett, eng und zweizeilig mit festem Umbruch setzen.
- **Do** Etikettfarben nur dort einsetzen, wo ihre Sorte gezeigt wird.
- **Do** echte Handyfotos aus dem Alltag nutzen (4:5 hoch, 4:3 quer). Fehlt ein Foto: Slot mit Bildbeschreibung anlegen.
- **Do** Kennzahlen groß, fett und mit `tabular-nums` zeigen, besonders im Werbekunden-Bereich.
- **Do** für jede Animation eine Reduced-Motion-Variante bauen und nur `transform` und `opacity` animieren.

### Don't:

- **Don't** Verläufe, Texturen, Blätter-Icons oder grüne Öko-Symbolik einsetzen.
- **Don't** Gelb als große Fläche nutzen. Es wirkt dann billig und grell.
- **Don't** reines Schwarz oder Weiß nutzen, und keine Sektion mit dunklem Hintergrund.
- **Don't** Inhalte in Kästen mit Hintergrund und Schatten packen, wenn eine Linie reicht.
- **Don't** Schlusspunkte in Headlines und kurzen Texten setzen, keine Kursivschrift, keine Versalien-Eyebrows.
- **Don't** Stockfotos, Studio-Models oder Echtzeit-3D nutzen.
- **Don't** mehr als eine Hauptaktion pro Sektion zeigen.
