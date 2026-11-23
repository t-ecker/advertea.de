"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon, SearchIcon } from "@/components/ui/Icons";
import { TiltCard } from "@/components/ui/TiltCard";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors } from "@/content/flavors";
import { shop } from "@/content/shop";
import { images } from "@/content/images";
import { storeStats, stores } from "@/content/stores";
import { readSprings } from "@/lib/springs";
import { readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { stores: copy } = shop;

const normalize = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

/**
 * „Auch im Laden“: Verkaufsstellen mit Suche nach Stadt oder PLZ (docs/aufbau.md).
 * Gefiltert wird im Browser, nichts wird gesendet. Links Titel, Suche und eine kompakte Liste
 * mit Seiten: Die Pfeile neben der Trefferzahl ersetzen die Liste, sie wächst nicht nach unten.
 * Die Pfeile stehen über der Liste, damit sie beim Blättern nicht springen. Rechts das Foto aus
 * dem Späti, leicht schräg (--store-photo-tilt); mobil zwischen Text und Suche.
 * Neue Einträge blenden von unten ein. Reduced Motion: Liste wechselt ohne Bewegung.
 */
export function StoreFinder() {
  const [query, setQuery] = useState("");
  // Aktuelle Seite (ab 0); neue Suche beginnt wieder vorn
  const [page, setPage] = useState(0);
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
  const pages = Math.max(1, Math.ceil(results.length / copy.pageSize));
  const current = Math.min(page, pages - 1);
  const shown = results.slice(current * copy.pageSize, (current + 1) * copy.pageSize);

  return (
    <Section id={copy.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col gap-stack md:col-span-6 md:row-start-1">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={copy.heading} />
          </Heading>
          <p data-reveal className="max-w-prose text-lead text-text-muted">
            {copy.lead}
          </p>
        </Reveal>

        <div className="mx-auto w-5/6 max-w-(--buy-card-width) md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1 md:w-full md:max-w-none md:self-center md:pl-gutter">
          <div className="rotate-[calc(var(--store-photo-tilt)*1deg)]">
            <TiltCard className="relative overflow-hidden rounded-lg">
              <Photo image={images.shopSupermarket} sizes="(min-width: 48rem) 45vw, 85vw" />
            </TiltCard>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:col-span-6 md:row-start-2">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="flex flex-col md:max-w-(--buy-card-width)"
          >
            <label htmlFor={inputId} className="pb-2 text-body font-bold">
              {copy.search.label}
            </label>
            {/* Deutlich als Suchfeld: Pille mit Rahmen, Fläche und Lupe */}
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
              <input
                id={inputId}
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(0);
                }}
                placeholder={copy.search.placeholder}
                className="h-(--search-height) w-full rounded-pill border border-text bg-surface pr-5 pl-12 text-body shadow-md placeholder:text-text-muted focus-visible:outline-offset-4"
              />
            </div>
          </form>

          <div className="flex min-h-11 items-center justify-between gap-4 md:min-h-12">
            <p aria-live="polite" className="text-small text-text-muted tabular-nums">
              {q ? copy.count(results.length) : copy.total(storeStats.stores, storeStats.cities)}
              {pages > 1 && <span className="sr-only">, {copy.page(current + 1, pages)}</span>}
            </p>
            {pages > 1 && (
              <div className="flex shrink-0 items-center gap-3">
                <span aria-hidden="true" className="text-small text-text-muted tabular-nums">
                  {current + 1}/{pages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage(current - 1)}
                  disabled={current === 0}
                  aria-label={copy.prev}
                  className={arrow}
                >
                  <ArrowIcon className="size-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage(current + 1)}
                  disabled={current === pages - 1}
                  aria-label={copy.next}
                  className={arrow}
                >
                  <ArrowIcon className="size-4" />
                </button>
              </div>
            )}
          </div>

          {results.length > 0 ? (
            <ul className="flex flex-col border-b border-border">
              <AnimatePresence initial={false} mode="popLayout">
                {shown.map((store) => (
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
                    className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-t border-border py-3"
                  >
                    <p className="text-small font-bold">{store.name}</p>
                    <p className="row-span-2 flex items-center justify-end gap-1.5">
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
                            className="size-2.5 rounded-full"
                            style={{ backgroundColor: `var(${flavor.colorToken})` }}
                          />
                        ))}
                    </p>
                    <p className="text-small text-text-muted">
                      {store.address}, {store.zip} {store.city} · {store.kind}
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
        </div>
      </div>
    </Section>
  );
}

const arrow =
  "grid size-11 place-items-center rounded-full border border-text transition-[opacity,scale] duration-(--dur-fast) ease-out active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-30 md:size-12";
