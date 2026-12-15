import { Heading, Lines } from "@/components/ui/Heading";
import { InfoTip } from "@/components/ui/InfoTip";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Stat } from "@/components/ui/Stat";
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
 * Case unter dem Laufband: was die Kampagne von nochmal. gebracht hat (wie auf LinkedIn). Links
 * das Foto vom Scan, rechts Geschichte und Kennzahlen. Der Case ist erfunden, der
 * Hinweis darauf (note) steht am Info-Icon neben der Zeile „Case: nochmal.“.
 */
function Example() {
  const { example } = references;
  return (
    <div className="mx-auto grid w-full max-w-content items-center gap-stack pt-stack md:grid-cols-12 md:gap-x-gutter">
      <div className="md:col-span-5">
        <Parallax className="rounded-lg bg-photo-placeholder">
          <Photo image={example.photo} sizes="(min-width: 48rem) 40vw, 100vw" />
        </Parallax>
      </div>
      <Reveal className="flex flex-col gap-stack md:col-span-6 md:col-start-7">
        <div className="flex flex-col gap-4">
          <div data-reveal className="flex items-center gap-2 text-body font-bold">
            <p>{example.label}</p>
            <InfoTip label={example.note.label} text={example.note.text} />
          </div>
          <Heading level={3} size="h2" data-reveal>
            {example.heading}
          </Heading>
          <p data-reveal className="max-w-prose text-body text-text-muted">
            {example.text}
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-5 gap-y-8 md:gap-x-gutter">
          {example.stats.map((stat) => (
            <Stat key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </dl>
      </Reveal>
    </div>
  );
}

/**
 * Referenzkunden über dem Abschluss (CTA zum Buchungstool), der große Social Proof der Seite:
 * Headline mittig, darunter über die volle Breite ein Laufband mit großen Wortmarken der
 * erfundenen Marken, zwischen zwei feinen Linien wie ein Ticker.
 * Mit Maus darüber hält das Band an, damit man lesen kann.
 * Der Inhalt liegt doppelt für die nahtlose Schleife, die Kopie ist für Screenreader versteckt.
 * Reduced Motion: Band steht still. Darunter der Case nochmal. (Example).
 */
export function References() {
  return (
    <Section bleed aria-labelledby="references-heading">
      <div className="flex flex-col gap-stack">
        <Reveal className="mx-auto w-full max-w-content text-center">
          <Heading level={2} size="h1" id="references-heading" data-reveal>
            <Lines lines={references.heading} />
          </Heading>
        </Reveal>
        <div className="border-y border-border">
          <div className="group overflow-hidden mask-x-from-90% mask-x-to-100% py-(--references-pad-y)">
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
                        "flex items-center gap-[0.3em] text-h1 whitespace-nowrap",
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
        <Example />
      </div>
    </Section>
  );
}
