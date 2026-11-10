import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";

const { hero } = home;

/**
 * Sektion 1, aufgebaut wie die Flasche: oben eine Anzeigenfläche, unten „Du trinkst.“
 * Die geneigte Flasche steht auf der Bühne (HomeScroll) vor der Kante zwischen beiden.
 */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative z-0 flex min-h-dvh flex-col gap-4 p-gutter md:h-dvh md:min-h-0"
    >
      <h1 className="sr-only">{hero.headline.join(" ")}</h1>

      <div className="relative h-[40dvh] shrink-0 overflow-hidden rounded-lg md:h-auto md:flex-[1.35]">
        <Photo image={hero.adImage} fill priority sizes="100vw" className="absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between gap-4 p-5 text-on-photo md:p-8">
          <span className="self-start rounded-sm bg-on-photo px-2 py-1 text-small font-bold tracking-wide text-text uppercase">
            {hero.adLabel}
          </span>
          <div className="flex flex-col gap-3">
            <p aria-hidden="true" className="max-w-[9ch] font-display text-display font-bold">
              {hero.headline[0]}
            </p>
            <p className="max-w-[32ch] text-small text-on-photo-muted">{hero.adNote}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-5 md:w-1/2 md:pr-gutter">
        <p aria-hidden="true" className="font-display text-display font-bold">
          {hero.headline[1]}
        </p>
        <p className="max-w-prose text-lead text-text-muted">{hero.lead}</p>
        <div className="flex flex-wrap items-center gap-3">
          <p className="inline-flex min-h-12 items-baseline gap-2 rounded-pill bg-accent px-5 py-2 text-on-accent">
            <span className="text-h3 font-bold">{hero.price}</span>
            <span className="text-small">{hero.priceNote}</span>
          </p>
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          <Button href={hero.secondary.href} variant="secondary">
            {hero.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
