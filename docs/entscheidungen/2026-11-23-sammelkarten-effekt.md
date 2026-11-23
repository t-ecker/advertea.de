# Sammelkarten-Effekt auf Fotos (TiltCard)

- Datum: 2026-11-23
- Branch: feat/abgabe-polish
- Betrifft: `src/components/ui/TiltCard.tsx`, `Parallax.tsx`, `InstaPost.tsx`, `PhotoSlider.tsx`, `src/sections/advertisers/Reach.tsx`, `src/sections/shop/StoreFinder.tsx`, `src/sections/whyAds/WhyAdsSections.tsx`, Tokens `--tilt-*`

## Entscheidung

- Fotos reagieren auf die Maus wie Sammelkarten: Die Karte kippt bis `--tilt-max` Grad zur Maus hin, hebt sich auf `--tilt-lift`, und ein weicher Lichtfleck (soft-light) folgt dem Zeiger. Bei Parallax-Fotos gleitet das Foto zusätzlich gegenläufig (`TiltDepth`, `--tilt-depth`). Beim Verlassen federt alles zurück, ohne Nachschwingen.
- **Flaschen** (`TiltBottle`, steckt in `FloatingBottle`, also auf allen Unterseiten): Sie kippen nicht wie eine Karte, weil das das flache Render verraten würde. Stattdessen neigt sich die Flasche zur Maus (`--tilt-bottle-lean`), dreht sich leicht mit (`--tilt-bottle-turn`), folgt ein paar Prozent und hebt sich. Es gibt keinen Lichtfleck. Bewusst minimal (Team, 23.11.2026): 1,5° Neigung, 4° Mitdrehen, 1 % Folgen, 1 % Anheben. Die liegende Hero-Flasche der Startseite hat halbe Stärke und den Drehpunkt in der Mitte. Die Bildsequenz beim Scrollen hat keinen Maus-Effekt.
- Der Effekt gilt überall, wo es Fotos gibt, auf Wunsch des Teams auch im Werbekunden-Bereich. `docs/design.md` sieht dort eigentlich weniger Bewegung vor.
- Nur Desktop mit Maus (`hover: hover` und `pointer: fine`). Touch und Reduced Motion zeigen keine Bewegung. Animiert werden nur transform und opacity (Motion-Springs).
- Elemente mit `data-reveal` oder eigener Drehung (Shop-Foto, Seitenköpfe) bekommen ein eigenes Element für den Effekt, sonst überschreibt Motion ihr transform.
- Versuch: Gefällt es nicht, `TiltCard` durch ein `div` ersetzen oder `--tilt-max` und `--tilt-lift` auf 0 bzw. 1 setzen.

## Grund

Der Scroll-Parallax wirkte schon lebendig. Stärkeres oder horizontales Gleiten hätte die Fotos unscharf gemacht und mehr abgeschnitten. Die Reaktion auf die Maus bringt die gewünschte Interaktivität, ohne das Motiv zu verlieren.
