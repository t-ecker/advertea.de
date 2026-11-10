import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";

const { hero } = home;

/** Sektion 1. Das Foto liegt als Hintergrund in HomeScroll, die Flasche auf der Bühne. */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="flex min-h-[55dvh] flex-col justify-end gap-stack px-gutter pt-8 pb-section text-on-photo md:min-h-dvh md:pb-gutter"
    >
      <h1 className="font-display text-display font-bold text-balance md:max-w-[14ch]">
        {hero.headline.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>

      <div className="flex flex-col gap-6 md:w-1/2 md:pr-gutter">
        <p className="max-w-prose text-lead text-on-photo-muted">{hero.lead}</p>
        <div className="flex flex-wrap items-center gap-4">
          <p className="inline-flex items-baseline gap-2 rounded-pill bg-accent px-5 py-2 text-on-accent">
            <span className="text-h3 font-bold">{hero.price}</span>
            <span className="text-small">{hero.priceNote}</span>
          </p>
          <Button href={hero.primary.href} variant="light">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="onPhoto">
            {hero.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
