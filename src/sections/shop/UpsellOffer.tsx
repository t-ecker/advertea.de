"use client";

import { useState } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { FlavorPicker } from "@/components/ui/FlavorPicker";
import { CheckIcon, PlusIcon } from "@/components/ui/Icons";
import { getFlavor } from "@/content/flavors";
import { shop } from "@/content/shop";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { applySuggestion, type Suggestion } from "@/lib/upsell";

const { upsell: copy } = shop;

const nameOf = (slug: string) => getFlavor(slug)?.name ?? slug;
const colorOf = (slug: string) => `var(${getFlavor(slug)?.colorToken ?? "--color-accent"})`;

/** Titel, Satz und Button-Text zum Vorschlag */
function describe(suggestion: Suggestion, slug: string) {
  if (suggestion.kind === "fill") {
    const { bottles, packs, freeShipping, missing, delta } = suggestion;
    return {
      title: copy.fill.title(bottles, freeShipping),
      text:
        delta > 0
          ? copy.fill.more(missing, packs, formatPrice(delta))
          : delta === 0
            ? copy.fill.free(missing)
            : copy.fill.less(missing, formatPrice(-delta), freeShipping),
      take: copy.fill.take(missing),
      takeLabel: copy.fill.takeLabel(missing, nameOf(slug)),
    };
  }
  const { bundle, missing, delta } = suggestion;
  const added = missing[0];
  return {
    title: bundle.name,
    text: !added
      ? copy.trial.swap(formatPrice(-delta))
      : delta > 0
        ? copy.trial.upgrade(nameOf(added), formatPrice(delta))
        : delta === 0
          ? copy.trial.upgradeFree(nameOf(added))
          : copy.trial.upgradeLess(nameOf(added), formatPrice(-delta)),
    take: copy.trial.take(bundle.name),
    takeLabel: undefined,
  };
}

/**
 * Ein Vorschlag im Dialog vor der Kasse: Flaschenbild, Titel, Satz mit Ersparnis oder Aufpreis
 * und Button. Beim Mengenrabatt (fill) wählt man die Sorte, vorausgewählt ist die häufigste.
 */
export function UpsellOffer({
  suggestion,
  onTaken,
  className,
}: {
  suggestion: Suggestion;
  onTaken?: () => void;
  className?: string;
}) {
  const [taken, setTaken] = useState(false);
  const [slug, setSlug] = useState(suggestion.kind === "fill" ? (suggestion.slugs[0] ?? "") : "");
  const { title, text, take, takeLabel } = describe(suggestion, slug);
  const slugs =
    suggestion.kind === "fill"
      ? [slug]
      : [...new Set(suggestion.bundle.contents.map((item) => item.slug))];

  return (
    <div className={cn("flex items-start gap-5", className)}>
      <div aria-hidden="true" className="flex shrink-0">
        {slugs.map((s, i) => (
          <BottleStill
            key={s}
            kind="front"
            slug={s}
            alt=""
            sizes="10rem"
            className={cn("h-(--bottle-row-height)", i > 0 && "-ml-(--bundle-row-overlap)")}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-body font-bold">{title}</p>
          <p className="text-small text-text-muted">{text}</p>
        </div>
        {suggestion.kind === "fill" && !taken && suggestion.slugs.length > 1 && (
          <FlavorPicker
            legend={copy.fill.legend}
            options={suggestion.slugs.map((s) => ({
              value: s,
              label: nameOf(s),
              colors: [colorOf(s)],
            }))}
            value={slug}
            onChange={setSlug}
          />
        )}
        {taken ? (
          <p aria-live="polite" className="inline-flex items-center gap-2 text-small font-medium">
            <CheckIcon className="motion-safe:animate-pop" />
            {copy.taken}
          </p>
        ) : (
          <Button
            onClick={() => {
              applySuggestion(suggestion, slug);
              setTaken(true);
              onTaken?.();
            }}
            aria-label={takeLabel}
            className="whitespace-nowrap"
          >
            <PlusIcon />
            {take}
          </Button>
        )}
      </div>
    </div>
  );
}
