# Design

## Aktuelle Phase: 3 – Festgelegt (seit 13.11.2026)

Die Startseite ist das offizielle Design. Alle Unterseiten bauen darauf auf: gleiche Tokens, gleiche Komponenten, gleiche Muster. Es gibt keine Themes und keinen Theme-Schalter mehr.

**Was verbindlich ist, in dieser Reihenfolge:**

1. `src/styles/tokens.css`: alle Werte. Die einzige Quelle für Farben, Schriften, Abstände, Radien, Schatten und Motion.
2. Dieses Dokument: Regeln und Muster, wie eine Seite gebaut wird.
3. `DESIGN.md` (Projekt-Root): dieselbe Designwelt im Impeccable-Format, damit Impeccable-Befehle (`critique`, `polish`, `audit` …) sie kennen. Dazu `.impeccable/design.json` mit Motion, Schatten und Komponenten-Beispielen.

Ändert sich ein Token oder ein Muster, alle drei nachziehen.

Rückblick auf die Phasen: Phase 1 (Rohbau) baute die Startseite. Phase 2 (Exploration mit Themes) wurde übersprungen: Der Rohbau wurde direkt so weit verfeinert, dass das Team ihn als finales Design gewählt hat (siehe `docs/entscheidungen/2026-11-13-design-festgelegt.md`).

## Leitbild: „Das ehrliche Etikett“

Ein ruhiger, warmer Grund, auf dem das Produkt spricht. Farbe kommt nur aus den Etiketten der Flaschen. Alles andere ist warmes Grau und fast Schwarz, große fette Schrift, viel Luft. Die Haltung ist selbstbewusst und direkt: Werbung zahlt den Preis, das sagen wir offen und ohne Entschuldigung.

- **Nachhaltigkeit über Gestaltung**, nicht über grüne Blätter-Icons: Reduktion, echte Fotos, ruhiges Licht, Glas.
- **Das Werbemodell ist der Clou**: frech und klar in der Sprache, nicht im Dekor.
- **Awwwards-Niveau über Bewegung und Typografie**: Jede Animation erzählt etwas, nichts ist Deko.
- **Zwei Zielgruppen, ein Look** (siehe `docs/marke.md`): Käufer-Seiten dürfen verspielt sein. Der Werbekunden-Bereich nutzt dasselbe Design, aber ruhiger und mit Zahlen vorne (siehe unten).

## Grundlook

### Farben

| Token                                                     | Rolle                                                                                                                                     |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-bg`                                              | Seitenhintergrund, warmes helles Grau. Jede Seite steht darauf.                                                                           |
| `--color-surface`                                         | Etwas hellere Fläche für Karten (Insta-Post, Nav-Pille mobil, Kauf-Card).                                                                 |
| `--color-text`                                            | Fast Schwarz: Text, primäre Buttons, Linien in Faktenlisten.                                                                              |
| `--color-text-muted`                                      | Fließtext unter Headlines, Beschriftungen, Footer-Hinweis.                                                                                |
| `--color-border`                                          | Feine Trennlinien (FAQ, Footer, sekundäre Buttons).                                                                                       |
| `--color-accent`                                          | Zitronengelb für kleine Akzente: Warenkorb-Badge, Textauswahl. Nie als Fläche.                                                            |
| `--color-flavor-zitrone`, `-kamille`, `-mate`             | Etikettfarben. Nur dort, wo eine Sorte gezeigt wird: Form hinter der Flasche, Diagramm-Werbefläche, Cursor-Kreis, Produktseite der Sorte. |
| `--color-on-photo`, `-muted`, `--color-photo-placeholder` | Text auf dunklen Fotos und Platzhalter-Fläche.                                                                                            |
| `--color-chart-*`                                         | Graustufen für Diagramme, die Werbefläche ist immer die Etikettfarbe.                                                                     |

**Regeln:**

- Die Sortenfarben sind die einzige Sättigung auf der Seite. Keine weiteren bunten Flächen, keine Verläufe als Deko.
- Keine reinen `#000`/`#fff`. Kein Schwarz-Hintergrund für ganze Sektionen.
- Eine Seite, die zu einer Sorte gehört (Produktseite), setzt ihre Etikettfarbe als Akzent und als Cursorfarbe (`setCursorColor`). Alle anderen Seiten: Zitrone.

### Typografie

Eine Schrift: **Geist** (über `next/font`), für Headlines und Fließtext.

| Stufe                 | Token                                                    | Einsatz                                                                        |
| --------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Display / Riesenzeile | `text-display`, `--text-community`, `--text-footer-mark` | Eine Zeile pro Seite, die als Bild wirkt (Community-Zeile, Footer-Schriftzug). |
| Hero                  | `text-hero`                                              | Hero und Sektions-Headlines, die neben einer Grafik stehen (Warum Werbung).    |
| H1                    | `text-h1`                                                | Seitentitel der Unterseiten, große Sektions-Headlines (Nachhaltigkeit).        |
| H2                    | `text-h2`                                                | Standard-Headline einer Sektion (FAQ).                                         |
| H3                    | `text-h3`                                                | Zwischentitel, FAQ-Fragen, Zahlen in Listen auf Desktop.                       |
| Lead                  | `text-lead`                                              | Einleitungstext unter einer Headline, `text-text-muted`.                       |
| Body                  | `text-body`                                              | Fließtext, Buttons, Links.                                                     |
| Small                 | `text-small`                                             | Beschriftungen, Meta-Infos, Hinweise, immer `text-text-muted`.                 |
| Zahl                  | `--text-figure`                                          | Kennzahlen (Preis, Anteil). Immer `tabular-nums`.                              |

**Regeln:**

- Headlines fett (`font-bold`), eng gesetzt (Laufweite und Zeilenhöhe kommen aus der Stufe), `text-balance`. H3 `font-medium`.
- Headlines oft **zweizeilig mit festem Umbruch**: zwei `<span className="block">`, Text als Array in `src/content` (z. B. `heading: ["Euer Alltag,", "unsere Flasche."]`).
- **Keine Schlusspunkte** in Headlines, Leads und kurzen Texten (Beschreibungen, Stichpunkte). Ausnahme: ein bewusst gesetzter Satz wie „unsere Flasche.“ in einer Display-Zeile.
- **Keine Kursivschrift.**
- Fließtext max. `max-w-prose` (40rem). Kein Fließtext über die volle Breite.
- Keine Versalien-Labels über Headlines (keine „Eyebrows“). Kontext gibt die Headline selbst.
- Sprache: Deutsch, per du, kurze Sätze (siehe `docs/marke.md`).

### Abstände und Raster

- Seitenrand: `px-gutter`. Inhalt maximal `max-w-content` (80rem), zentriert. Dafür gibt es `<Section>`.
- Abstand zwischen Sektionen: `py-section`. Abstand innerhalb eines Blocks (Headline → Inhalt → Button): `gap-stack`.
- Desktop-Raster: 12 Spalten (`md:grid-cols-12`, `gap-x-gutter`), wie im Footer. Text links, Bild oder Grafik rechts ist das Grundmuster.
- Großzügig: lieber eine Sektion mit viel Luft als zwei gedrängte.

### Formen und Tiefe

- Radien: `rounded-pill` für Buttons und Nav, `rounded-lg` für Video- und Bildkarten, `rounded-md` für Karten (Insta-Post), `rounded-sm` für Bilder in Karten.
- Die Seite ist flach. Schatten nur für Dinge, die über der Seite liegen: `shadow-md` für Karten, die schweben (Insta-Posts), `shadow-sm` für kleine Overlays. Die Flasche bekommt ihre Tiefe aus den Renders und dem weichen Bodenschatten im Hero.
- Linien statt Kästen: Listen und Gruppen werden mit `border-t` getrennt, nicht in Boxen gepackt.

## Bausteine für Unterseiten

Neue Seiten setzen sich aus diesen Teilen zusammen. Erst prüfen, ob es den Baustein schon gibt, dann bauen. Neue Komponenten kommen nach `src/components/ui/`, wenn sie auf mehr als einer Seite vorkommen.

| Baustein                       | Umsetzung                                                                                                                                                                                                                                                                              |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navigation, Footer, Cursor** | Kommen aus `layout.tsx`, nichts zu tun. Auf Unterseiten steht oben links das Logo („ADVERTEA“, fett).                                                                                                                                                                                  |
| **Seitenkopf**                 | `<Section>` mit `<Heading level={1}>` (Größe `h1`, bei starken Seiten `text-hero`), darunter ein Lead (`text-lead text-text-muted`, max. `max-w-lead`, 32rem). Oben genug Abstand für die Navigation.                                                                                  |
| **Sektion**                    | `<Section>` + `<Heading level={2}>` (zweizeilig, wenn es passt) + Inhalt + optional Button. Abstände mit `gap-stack`.                                                                                                                                                                  |
| **Button**                     | `<Button>` aus `ui/Button.tsx`. Hauptaktion: `primary` (schwarze Pille) mit Pfeil-Icon rechts. Pro Sektion höchstens eine Hauptaktion. `secondary` für Nebenaktionen, `onPhoto`/`light` nur auf Fotos.                                                                                 |
| **Textlink**                   | Im Fließtext: `font-medium text-text underline decoration-1 underline-offset-4`, Hover per Deckkraft. In Listen (Footer): ohne Unterstrich, Unterstrich beim Hover.                                                                                                                    |
| **Faktenliste**                | `<dl>` im 2er-Raster, jeder Punkt mit `border-t border-text pt-4`, Titel `text-body font-bold`, Text `text-small text-text-muted` (wie Nachhaltigkeit).                                                                                                                                |
| **Kennzahl**                   | Zahl in `--text-figure`, `font-bold tabular-nums`, Beschriftung darunter in `text-small text-text-muted` (wie Warum Werbung). Für den Werbekunden-Bereich das Hauptmittel. Zählt beim Reinscrollen hoch (`<CountUp>`, in `<Stat>` automatisch), ändert sie sich live: `<TweenNumber>`. |
| **Linie über Listenpunkten**   | `<Rule>` statt `border-t` (Punkt `relative pt-4`): zeichnet sich in einem `<Reveal>` von links. `muted` für Haarlinien.                                                                                                                                                                |
| **Bewegung für Bilder**        | `<Parallax>` um Fotos (gleitet im Rahmen, `--parallax-shift`). Seitenkopf mit `aside` zeigt ein Bild, das aus der Mitte aufwächst.                                                                                                                                                     |
| **Akkordeon**                  | `<details>` mit `border-t border-border`, Frage `text-h3 font-medium`, Antwort `text-body text-text-muted` (wie FAQ).                                                                                                                                                                  |
| **Foto**                       | `<Photo>` aus `ui/Photo.tsx` mit Slot aus `src/content/images.ts` (Seitenverhältnis + Bildbeschreibung). Fehlt das Foto, zeigt der Slot einen Platzhalter mit Beschreibung.                                                                                                            |
| **Video**                      | `<LoopVideo>` in einer Karte `rounded-lg overflow-hidden`, oder `<BackdropVideo>` schwarz-weiß hinter Inhalten (`--backdrop-opacity`).                                                                                                                                                 |
| **Social-Karte**               | `<InstaPost>` für nutzergenerierte Fotos.                                                                                                                                                                                                                                              |
| **Flasche**                    | Standbilder und Sequenzen aus `public/bottle/` (siehe `docs/flasche.md`). Auf Unterseiten Standbilder über `<BottleStill>`, bewegt nur über `<FloatingBottle>` (schweben, leicht neigen; keine Drehung). Produktseite: Sortenform dahinter (`ProductShape`).                           |

Seit der Nachtschicht vom 15.11.2026 gibt es diese Bausteine fertig in `src/components/ui/` (Details: `docs/entscheidungen/2026-11-15-unterseiten-bausteine.md`):

| Komponente                               | Wofür                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PageHeader`                             | Seitenkopf: h1 zweizeilig (`heading` als Array), Lead, optional Aktion. Steigt per CSS auf (`animate-rise`)                                                                                                                                                                                                                         |
| `Lines` (in `Heading.tsx`)               | Feste Umbrüche aus einem Array                                                                                                                                                                                                                                                                                                      |
| `Reveal`                                 | Reveal beim Reinscrollen, Kinder mit `data-reveal` gestaffelt                                                                                                                                                                                                                                                                       |
| `FactList`, `Stat`, `Accordion`          | Faktenliste, Kennzahl, Akkordeon                                                                                                                                                                                                                                                                                                    |
| `BottleStill`                            | Flaschen-Standbild, eng zugeschnitten; Höhe über `--bottle-*-height`                                                                                                                                                                                                                                                                |
| `PriceBar`                               | Preis-Balken in der Diagramm-Sprache der Startseite (`mode="once"` oder `"manual"` für Scroll)                                                                                                                                                                                                                                      |
| `Statement`, `StruckList`                | Leitsatz, dessen Wörter sich beim Scrollen füllen; große durchgestrichene Wörter                                                                                                                                                                                                                                                    |
| `TextField`, `Choice`, `QuantityStepper` | Formularfeld mit Linie, Auswahlzeile (Radio/Checkbox), Menge                                                                                                                                                                                                                                                                        |
| `DemoNotice`                             | Abbruch der Demos mit Hinweis auf das Hochschulprojekt                                                                                                                                                                                                                                                                              |
| `Prose`                                  | Rechtstexte; Absätze, die mit „TODO“ beginnen, werden hervorgehoben                                                                                                                                                                                                                                                                 |
| `Icons`                                  | Pfeil, Plus, Minus, Haken, Instagram, LinkedIn, Mail                                                                                                                                                                                                                                                                                |
| `AiBadge`                                | KI-Kennzeichnung unten rechts auf Fotos („KI-Bild“, Hover: „Unsere Idee, mit KI umgesetzt“). Kommt über `ai` im Bildslot automatisch aus `Photo`                                                                                                                                                                                    |
| `InfoTip`                                | Info-Icon mit kurzem Hinweis bei Hover, Fokus oder Antippen. Aussehen wie der Hover-Satz im `AiBadge`. Bisher nur am Case nochmal.                                                                                                                                                                                                  |
| `TiltCard`                               | Sammelkarten-Effekt für Fotos mit der Maus: kippt zur Maus, hebt sich, Lichtfleck folgt, Inhalt in `TiltDepth` gleitet gegenläufig. Steckt in `Parallax`, `InstaPost`, `PhotoSlider`, Collage, Shop- und Prüfungsfoto. Für Flaschen `TiltBottle` (neigen statt kippen, in `FloatingBottle`). Nur Desktop mit Maus, Werte `--tilt-*` |

Riesenzeilen der Unterseiten: `--text-giant` (eine Zeile als Bild) und `--text-statement` (Leitsatz).

**Fotos:** Handy-Look, echte Situationen, junge Leute im Alltag (Park, Fahrrad, Späti, Uni). Keine Stockfotos, keine Studio-Szenen mit Models. Formate: 4:5 hoch als Standard, 4:3 quer, wenn ein Ort mit drauf muss.

## Werbekunden-Bereich

Gleiche Tokens, gleiche Komponenten. Unterschiede:

- Weniger Bewegung: Reveals ja, Scroll-Inszenierungen nur, wenn sie eine Zahl erklären.
- Kennzahlen und Diagramme vorne (Stil wie in Warum Werbung: Graustufen + Etikettfarbe für die Werbefläche).
- Ruhigere Sprache, Fakten statt Witz. Keine Spielereien wie das Mini-Game.

## Motion

### Werte

| Token           | Wert                             | Wofür                              |
| --------------- | -------------------------------- | ---------------------------------- |
| `--ease-out`    | `cubic-bezier(0.22, 1, 0.36, 1)` | Einblenden, Reveals                |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Übergänge zwischen Zuständen       |
| `--dur-fast`    | 150 ms                           | Hover, Press                       |
| `--dur-base`    | 400 ms                           | UI-Übergänge                       |
| `--dur-slow`    | 900 ms                           | Text-Reveals, große Elemente       |
| `--stagger`     | 60 ms                            | Abstand bei gestaffelten Elementen |

Springs (Sheets, Drag, Cursor-Label) über `src/lib/springs.ts`: ohne Nachschwingen, leichtes Nachschwingen nur nach echtem Schwung (apple-design).

### Muster der Startseite, die Unterseiten nutzen

- **Reveal beim Reinscrollen:** von unten (`y`) und `opacity`, `--ease-out`, einmal (`once: true`), gestaffelt mit `--stagger`. Inhalt ist ohne JavaScript sichtbar.
- **Anhalten (sticky):** Eine Sektion hält an, während etwas passiert (Collage, Diagramm). Höhe der Sektion über ein Token steuern (z. B. `--why-hold`).
- **An den Scroll gekoppelt** (`scrub`): Flasche, Sortenwechsel, große Übergänge. Nicht für einfache Reveals.
- **Hover und Press:** Buttons bekommen beim Hover einen hellen Schleier (`hoverVeil`, `--hover-veil`) und skalieren beim Drücken (`--press-scale`). Textlinks per Deckkraft.
- Nur `transform` und `opacity` animieren.

### Grundsätze

- **Scroll-Inszenierung** (GSAP + ScrollTrigger): darf groß und ausdrucksstark sein.
- **UI-Bewegung** (Motion): kurz, zurückhaltend, unterbrechbar, Feedback beim Drücken.
- Lenis für Smooth Scroll, mit ScrollTrigger synchronisiert. Auf Touch-Geräten natives Scrollen.
- Inhalte sind ohne JavaScript und vor Animationsstart sichtbar (Progressive Enhancement).

### Reduced Motion (`prefers-reduced-motion: reduce`)

- Keine Bildsequenzen, kein Parallax, kein Smooth Scroll, kein Anhalten, keine Cursor-Spur.
- Stattdessen kurze Überblendungen (`--dur-reduced`, 200 ms). Viele Tokens schalten sich in `tokens.css` selbst ab.
- Gesteuert über `motion-safe:`/`motion-reduce:` in Tailwind und `gsap.matchMedia()` im Code.

## Mobil

- Jede Sektion funktioniert bei 375 px. Mehrspaltiges wird untereinander gestapelt, Text zuerst.
- Navigation ist mobil eine Pille unten in der Mitte, Platz dafür unter dem Footer ist reserviert.
- Kein Cursor, kein Mini-Game auf Touch.

## Neue Werte

Fehlt ein Wert, als Token in `tokens.css` anlegen: Name nach Bereich (`--<bereich>-<was>`), Kommentar, wofür er da ist. Nie einen festen Wert im Code. Neue Farben nur nach Rückfrage, die Palette ist bewusst klein.

## Referenzen

Aus den Teamnotizen. Beim Bauen gilt: Ideen übernehmen, nicht nachbauen.

| Seite                                                     | Was wir daran mögen                                                     |
| --------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Palmo](https://www.palmo.co.in/)                         |                                                                         |
| [Decathlon Yestalgia](https://decathlonyestalgia.com/de/) |                                                                         |
| [Slight Twist](https://www.slight-twist.co.nz/)           |                                                                         |
| [CRAV Burgers](https://www.cravburgers.shop/)             |                                                                         |
| [Voldog](https://www.voldogfood.com/)                     |                                                                         |
| [Yardsale](https://yardsale.day/)                         | Mini-Game                                                               |
| [Mir fund Merch](https://www.mirfundmerch.com/)           |                                                                         |
| [Bella Kitchenware](https://bellakitchenware.com/)        |                                                                         |
| [Barcoop Bevy](https://www.barcoopbevy.com/)              |                                                                         |
| [Farm Minerals](https://www.farmminerals.com/)            |                                                                         |
| [More Nutrition](https://more-nutrition.webflow.io/)      |                                                                         |
| [Escape Coffee Company](https://escape.cafe/)             |                                                                         |
| [Pear](https://pear.no/)                                  | Flaschen-Technik: vorgerenderte Bildsequenzen (siehe `docs/flasche.md`) |
