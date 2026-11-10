# Design

## Aktuelle Phase: 1 – Rohbau

| Phase               | Was passiert                                                                                          | Ende                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| **1 – Rohbau**      | Startseite komplett bauen: Struktur, Inhalte, Flaschen-Mechanik, Scroll-Choreografie. Neutraler Look. | Startseite funktioniert auf Desktop und Mobil |
| **2 – Exploration** | 2–3 Designrichtungen an der fertigen Startseite ausprobieren und vergleichen                          | Team entscheidet sich für eine Richtung       |
| **3 – Festgelegt**  | Gewählte Richtung wird Standard; alle weiteren Seiten bauen darauf auf                                | –                                             |

Wechselt die Phase, diese Zeile oben und die Abschnitte unten aktualisieren.

## Was das Design ausdrücken soll

- **Nachhaltigkeit über Gestaltung**, nicht über grüne Blätter-Icons: z. B. Materialität (Papier, Glas), natürliche Texturen, ruhiges Licht, Reduktion.
- **Das Werbemodell ist der Clou:** Werbung ist hier etwas Positives, das den Preis senkt. Das darf frech und selbstbewusst wirken.
- **Gelb (Zitrone) ist prominent**, weil die Zitronen-Sorte meist gezeigt wird. Gelb ist schwierig: großflächig wirkt es schnell billig oder grell. Lieber gezielt als Akzent oder in gedämpften Tönen.
- Awwwards-Niveau: ungewöhnliche Konzepte, starke Typografie, viel Bewegung. Aber jede Animation muss etwas erzählen.
- **Zwei Zielgruppen, ein Look** (siehe `docs/marke.md`): Der Käufer-Bereich darf verspielt sein (Lena mag Second Hand, Freitag, Søstrene Grene). Der Werbekunden-Bereich bleibt im selben Design, aber ruhiger und mit Zahlen im Vordergrund (Jonas mag Patagonia, Apple).

## Phase 1: Regeln für den Rohbau

Der Rohbau soll gut aussehen, aber keine endgültigen Designentscheidungen vorwegnehmen. Er orientiert sich am Mobil-Mockup aus den Teamnotizen.

- Farben: helles Warmgrau als Hintergrund, fast Schwarz für Text und Buttons, Gelb nur für Akzente (z. B. Warenkorb-Badge).
- Eine Schrift: Geist (über `next/font`), fette Headlines mit enger Laufweite. Wird in Phase 2 ersetzt.
- Großzügige Abstände, kein Deko-Schmuck, keine Verläufe, keine Texturen.
- **Alles über Tokens.** Keine Farbe, Größe, Dauer oder Easing direkt im Code. Nur so lassen sich in Phase 2 Richtungen schnell austauschen.
- Layout und Animationen so bauen, dass Farben und Schriften sich ändern können, ohne dass etwas bricht (z. B. keine Positionen, die von einer bestimmten Textbreite abhängen).

## Phase 2: Designrichtungen ausprobieren

Eine Richtung besteht aus zwei Ebenen:

1. **Theme** (schnell vergleichbar): Datei `src/styles/themes/<richtung>.css` überschreibt die Tokens (Farben, Schriften, Größen, Radien, Motion-Werte). Umschalten per `data-theme` am `<html>`. In Preview-Deployments lässt sich das Theme per `?theme=<richtung>` wählen, so kann das Team alle Richtungen auf einer URL vergleichen. In Produktion ist der Schalter aus.
2. **Struktur** (wenn eine Richtung mehr ändert als Tokens, z. B. anderes Layout, andere Übergänge): eigener Branch `design/<richtung>` mit eigenem Vercel-Preview-Link.

Ablauf pro Richtung: `/design-variante <name> <Beschreibung oder Screenshot>` → Plan → Freigabe → Theme bauen → bei Bedarf Struktur-Branch. Impeccable-Befehle wie `/impeccable critique hero`, `/impeccable bolder`, `/impeccable quieter` helfen beim Schärfen. Sie funktionieren am besten mit engem Ziel (eine Sektion statt die ganze Seite).

Nach der Entscheidung: gewähltes Theme wird zu `tokens.css`, die anderen Themes und der Schalter werden gelöscht, `/impeccable document` schreibt die `DESIGN.md`, Phase auf 3 setzen, Entscheidung in `docs/entscheidungen/` festhalten.

## Tokens (`src/styles/tokens.css`)

Alle Werte als CSS-Variablen, in Tailwind v4 per `@theme` eingebunden. Mindestens:

- **Farben** semantisch benannt: `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-on-accent`, `--color-border`. Keine reinen `#000`/`#fff`.
- **Typografie:** `--font-display`, `--font-body`, Größenstufen per `clamp()`, pro Stufe eigene Zeilenhöhe und Laufweite (große Schrift enger, siehe apple-design §15).
- **Abstände:** eine Skala, Sektions-Abstände per `clamp()`.
- **Radien, Schatten.**
- **Motion:** siehe unten.

## Motion-Regeln

**Werte (Startwerte für den Rohbau, in Phase 2 anpassbar):**

| Token           | Wert                             | Wofür                              |
| --------------- | -------------------------------- | ---------------------------------- |
| `--ease-out`    | `cubic-bezier(0.22, 1, 0.36, 1)` | Einblenden, Reveals                |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Übergänge zwischen Zuständen       |
| `--dur-fast`    | 150 ms                           | Hover, Press                       |
| `--dur-base`    | 400 ms                           | UI-Übergänge                       |
| `--dur-slow`    | 900 ms                           | Text-Reveals, große Elemente       |
| `--stagger`     | 60 ms                            | Abstand bei gestaffelten Elementen |

Für Motion-Springs (Sheets, Drag) die Werte aus apple-design nutzen (Standard ohne Nachschwingen; leichtes Nachschwingen nur nach Schwung).

**Grundsätze:**

- **Scroll-Inszenierung** (GSAP + ScrollTrigger): darf groß und ausdrucksstark sein. Flasche, Sektionswechsel und horizontaler Scroll sind an den Scroll gekoppelt (`scrub`), nicht zeitgesteuert.
- **UI-Bewegung** (Motion): kurz, zurückhaltend, unterbrechbar, Feedback beim Drücken, nicht erst beim Loslassen.
- Lenis für Smooth Scroll, mit ScrollTrigger synchronisiert. Auf Touch-Geräten natives Scrollen.
- Inhalte sind ohne JavaScript und vor Animationsstart sichtbar (Progressive Enhancement), damit nichts leer bleibt, wenn eine Animation hängt.

**Reduced Motion (`prefers-reduced-motion: reduce`):**

- Keine Bildsequenzen, kein Parallax, kein Smooth Scroll, kein horizontaler Scroll-Hijack (Sorten als normale Liste).
- Stattdessen kurze Überblendungen (Opacity, ca. 200 ms).

## Referenzen

Aus den Teamnotizen. Beim Bauen gilt: Ideen übernehmen, nicht nachbauen. Spalte „Was wir daran mögen“ füllt das Team; Claude Code fragt nach, wenn eine Referenz ohne Erklärung genannt wird.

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
