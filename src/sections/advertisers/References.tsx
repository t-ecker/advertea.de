import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";
import { cn } from "@/lib/cn";

const { references } = advertisers;

type Brand = (typeof references.brands)[number];

/** Schriftbild der Wortmarke: nur aus der Projektschrift, über Gewicht, Schnitt und Laufweite */
const looks: Record<Brand["look"], string> = {
  lower: "font-medium lowercase tracking-tight",
  caps: "font-bold uppercase tracking-(--references-caps-tracking) text-[0.8em]",
  bold: "font-bold tracking-tight",
  italic: "font-medium italic",
};

/** Kleines Zeichen vor dem Namen, in Schriftfarbe */
function Mark({ kind }: { kind: Brand["mark"] }) {
  if (kind === "none") return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[0.9em] shrink-0" fill="none">
      {kind === "peak" && <path d="M2 20 9 7l4 6 3-4 6 11Z" fill="currentColor" />}
      {kind === "ring" && <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="4" />}
      {kind === "wave" && (
        <path
          d="M2 12c3-6 6-6 9 0s6 6 9 0"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
      {kind === "sun" && (
        <>
          <circle cx="12" cy="12" r="5" fill="currentColor" />
          <path
            d="M12 1v4M12 19v4M1 12h4M19 12h4M4.2 4.2 7 7M17 17l2.8 2.8M4.2 19.8 7 17M17 7l2.8-2.8"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Referenzkunden als Laufband über dem Abschluss (CTA zum Buchungstool): erfundene Marken als Wortmarken in Grau.
 * Mit Maus darüber hält das Band an, damit man lesen kann.
 * Der Inhalt liegt doppelt für die nahtlose Schleife, die Kopie ist für Screenreader versteckt.
 * Läuft andersherum als das Branchen-Band in der Reichweite. Reduced Motion: Band steht still.
 */
export function References() {
  return (
    <Section flush aria-label={references.label}>
      <div className="flex flex-col gap-6">
        <p className="text-small text-text-muted">{references.label}</p>
        <div className="group overflow-hidden mask-x-from-90% mask-x-to-100%">
          <div className="flex w-max group-hover:[animation-play-state:paused] motion-safe:animate-marquee motion-safe:[animation-direction:reverse]">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 items-center gap-(--references-gap) pr-(--references-gap)"
              >
                {references.brands.map((brand) => (
                  <li
                    key={brand.name}
                    className={cn(
                      "flex items-center gap-[0.3em] text-h3 whitespace-nowrap text-text-muted",
                      looks[brand.look],
                    )}
                  >
                    <Mark kind={brand.mark} />
                    {brand.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
