"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { fieldClass } from "@/components/ui/TextField";
import { flavors } from "@/content/flavors";
import { shop } from "@/content/shop";
import { images } from "@/content/images";
import { stores } from "@/content/stores";
import { readSprings } from "@/lib/springs";
import { readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { stores: copy } = shop;

const normalize = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

/**
 * „Auch im Laden“: Liste der Verkaufsstellen mit Suche nach Stadt oder PLZ (docs/aufbau.md).
 * Gefiltert wird im Browser, nichts wird gesendet. Fiktive Läden tragen sichtbar „Beispiel“.
 * Beim Tippen gleiten die Treffer an ihren neuen Platz (Motion layout), neue blenden von unten
 * ein. Links unter der Suche ein Foto aus dem Supermarkt mit leichtem Parallax (ab md).
 * Reduced Motion: Liste wechselt ohne Bewegung.
 */
export function StoreFinder() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const reduced = useReducedMotion();
  const [spring] = useState(readSprings);
  const [revealY] = useState(() =>
    typeof window === "undefined" ? 0 : readNumberToken("--reveal-y", 28),
  );
  const q = normalize(query);
  const results = q
    ? stores.filter((store) => normalize(store.city).includes(q) || store.zip.startsWith(q))
    : stores;
  const hasExamples = stores.some((store) => store.isExample);

  return (
    <Section id={copy.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col gap-stack md:col-span-5">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={copy.heading} />
          </Heading>
          <p data-reveal className="max-w-prose text-lead text-text-muted">
            {copy.lead}
          </p>
          <form
            data-reveal
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="flex flex-col md:max-w-(--buy-card-width)"
          >
            <label htmlFor={inputId} className="text-small text-text-muted">
              {copy.search.label}
            </label>
            <input
              id={inputId}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.search.placeholder}
              className={fieldClass}
            />
          </form>
          <Parallax
            speed={0.6}
            className="hidden max-w-(--buy-card-width) rounded-lg bg-photo-placeholder md:block"
          >
            <Photo image={images.shopSupermarket} sizes="(min-width: 48rem) 26rem, 100vw" />
          </Parallax>
        </Reveal>

        <div className="flex flex-col gap-4 md:col-span-6 md:col-start-7">
          <p aria-live="polite" className="text-small text-text-muted tabular-nums">
            {copy.count(results.length)}
          </p>
          {results.length > 0 ? (
            <ul className="flex flex-col border-b border-border">
              <AnimatePresence initial={false} mode="popLayout">
                {results.map((store) => (
                  <motion.li
                    key={`${store.name}-${store.zip}`}
                    layout={!reduced}
                    initial={{ opacity: 0, y: reduced ? 0 : revealY }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      type: "spring",
                      visualDuration: spring.ui,
                      bounce: spring.bounce,
                    }}
                    className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-border py-4"
                  >
                    <p className="text-body font-bold">
                      {store.name}
                      {store.isExample && (
                        <span className="ml-2 text-small font-regular text-text-muted">
                          {copy.exampleBadge}
                        </span>
                      )}
                    </p>
                    <p className="text-small text-text-muted">{store.kind}</p>
                    <p className="text-small text-text-muted">
                      {store.address}, {store.zip} {store.city}
                    </p>
                    <p className="flex items-center justify-end gap-1.5">
                      <span className="sr-only">
                        {copy.carries}:{" "}
                        {flavors
                          .filter((flavor) => store.flavors.includes(flavor.slug))
                          .map((flavor) => flavor.name)
                          .join(", ")}
                      </span>
                      {flavors
                        .filter((flavor) => store.flavors.includes(flavor.slug))
                        .map((flavor) => (
                          <span
                            key={flavor.slug}
                            aria-hidden="true"
                            title={flavor.name}
                            className="size-3 rounded-full"
                            style={{ backgroundColor: `var(${flavor.colorToken})` }}
                          />
                        ))}
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-6 border-t border-border pt-6">
              <p className="max-w-prose text-lead">{copy.empty}</p>
              <Button href={copy.emptyCta.href} variant="secondary">
                {copy.emptyCta.label}
              </Button>
            </div>
          )}
          {hasExamples && <p className="text-small text-text-muted">{copy.exampleNote}</p>}
        </div>
      </div>
    </Section>
  );
}
