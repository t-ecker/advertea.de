"use client";

import { useState } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { bottlesIn } from "@/content/bundles";
import { getFlavor } from "@/content/flavors";
import { shop } from "@/content/shop";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { applySuggestion, type Suggestion } from "@/lib/upsell";

const { upsell: copy } = shop;

/** Satz zum Vorschlag: Ersparnis beim Umwandeln, Aufpreis beim Aufstocken */
export function suggestionText(suggestion: Suggestion) {
  if (suggestion.kind === "swap") {
    return copy.swap(bottlesIn(suggestion.bundle), formatPrice(suggestion.amount));
  }
  const missing = Object.entries(suggestion.missing).map(([slug, quantity]) => ({
    name: getFlavor(slug)?.name ?? slug,
    quantity,
  }));
  return copy.upgrade(
    copy.missing(missing),
    formatPrice(suggestion.amount),
    formatPrice(suggestion.perBottle),
  );
}

/**
 * Ein Paket-Vorschlag: kleine Flaschengruppe, Paketname, Satz mit Ersparnis oder Aufpreis und
 * „… nehmen“. Übernehmen ersetzt die Einzelflaschen im Warenkorb durch das Paket.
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
  const { bundle } = suggestion;
  const slugs = [...new Set(bundle.contents.map((item) => item.slug))];

  return (
    <div className={cn("flex items-center gap-5", className)}>
      <div aria-hidden="true" className="flex shrink-0">
        {slugs.map((slug, i) => (
          <BottleStill
            key={slug}
            kind="front"
            slug={slug}
            alt=""
            sizes="10rem"
            className={cn("h-(--bottle-row-height)", i > 0 && "-ml-(--bundle-row-overlap)")}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-body font-bold">{bundle.name}</p>
          <p className="text-small text-text-muted">{suggestionText(suggestion)}</p>
        </div>
        {taken ? (
          <p aria-live="polite" className="inline-flex items-center gap-2 text-small font-medium">
            <CheckIcon className="motion-safe:animate-pop" />
            {copy.taken}
          </p>
        ) : (
          <Button
            variant="secondary"
            onClick={() => {
              applySuggestion(suggestion);
              setTaken(true);
              onTaken?.();
            }}
          >
            {copy.take(bundle.name)}
          </Button>
        )}
      </div>
    </div>
  );
}
