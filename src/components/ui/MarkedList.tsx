import type { CSSProperties } from "react";
import { flavors } from "@/content/flavors";

/** Marker: Farbstreifen in --marker hinter der unteren Hälfte der Zeile */
export const markerClass =
  "-mx-1 box-decoration-clone bg-[linear-gradient(transparent_55%,var(--marker)_55%,var(--marker)_90%,transparent_90%)] px-1";

/** Sortenfarbe als Marker, der Reihe nach */
export const markerColor = (index: number) =>
  ({
    "--marker": `var(${flavors[index % flavors.length]?.colorToken ?? "--color-accent"})`,
  }) as CSSProperties;

/**
 * Liste mit großen Titeln, jeder mit einem Marker in einer Sortenfarbe (der Reihe nach), Text
 * darunter. Mobil stehen die Punkte abwechselnd links und rechts. Keine Linien, keine Nummern.
 * Wie „Fünf Dinge“ auf Über uns. Die Punkte tragen data-reveal (in einem <Reveal> nutzen).
 */
export function MarkedList({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ul className="flex flex-col gap-12 md:gap-16">
      {items.map((item, i) => (
        <li
          key={item.title}
          data-reveal
          className="flex flex-col gap-3 max-md:even:items-end max-md:even:text-right"
          style={markerColor(i)}
        >
          <h3 className="text-h2 font-bold text-balance">
            <span className={markerClass}>{item.title}</span>
          </h3>
          <p className="max-w-prose text-lead text-text-muted max-md:max-w-[30ch]">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
