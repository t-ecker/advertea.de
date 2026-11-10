import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";

const { hero } = home;

/**
 * Sektion 1: eine Anzeigenfläche über die ganze Höhe.
 * Die geneigte Flasche (HomeScroll) liegt darüber.
 */
export function Hero() {
  return (
    <section data-scene="hero" className="relative z-0 flex h-dvh flex-col p-gutter">
      <h1 className="sr-only">{hero.headline.join(" ")}</h1>

      <div className="relative flex-1 overflow-hidden rounded-lg md:mb-(--hero-bottle-overhang)">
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
    </section>
  );
}
