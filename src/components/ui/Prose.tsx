import { cn } from "@/lib/cn";
import { Heading } from "./Heading";

export type ProseBlock = {
  heading: string;
  /** Anker, um direkt zu diesem Abschnitt zu springen (z. B. /impressum#ki) */
  id?: string;
  /** Absätze. Einträge, die mit „TODO“ beginnen, sind markierte Platzhalter */
  paragraphs: readonly string[];
  list?: readonly string[];
};

/** Rechtstexte: ruhige Spalte, Zwischentitel mit Linie, max. 40rem breit. */
export function Prose({ blocks }: { blocks: readonly ProseBlock[] }) {
  return (
    <div className="flex max-w-prose flex-col gap-stack">
      {blocks.map((block) => (
        <section
          key={block.heading}
          id={block.id}
          className="flex scroll-mt-8 flex-col gap-4 border-t border-border pt-6"
        >
          <Heading level={2} size="h3">
            {block.heading}
          </Heading>
          {block.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className={cn(
                "text-body",
                // Markierte Platzhalter fallen auf, damit sie niemand für fertigen Text hält
                paragraph.startsWith("TODO") ? "font-medium text-text" : "text-text-muted",
              )}
            >
              {paragraph}
            </p>
          ))}
          {block.list && (
            <ul className="flex flex-col gap-2 text-body text-text-muted">
              {block.list.map((item) => (
                <li key={item} className="border-t border-border pt-2">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
