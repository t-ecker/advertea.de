import {
  bundleKey,
  bundles,
  cartBottles,
  looseBottles,
  orderPrice,
  packsFor,
  packsLabel,
  shippingFor,
  type Bundle,
} from "@/content/bundles";
import { flavors } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { MAX_BUNDLES, MAX_QUANTITY } from "@/content/shop";
import { useCart } from "./cart";

/**
 * Vorschläge beim Klick auf „Zur Kasse“ (CheckoutUpsell). Läuft komplett im Browser.
 * Ehrlich: nur echte Ersparnis, keine Knappheit, kein Countdown, nichts passiert ohne Klick.
 * - fill: Bis zum nächsten vollen Pack (alle Einzelflaschen in 6er, 12er, 24er, nichts übrig)
 *   fehlen höchstens MAX_FILL Flaschen. Sorte wählbar.
 * - trial: Einzelflaschen werden zum Probierpaket, entweder direkt günstiger (alle drei Sorten
 *   liegen drin) oder mit einer fehlenden Sorte für weniger als den Einzelpreis.
 * Jede zusätzliche Flasche muss weniger kosten als einzeln (0,99 €). Gerechnet wird mit Versand:
 * Wer dadurch die Versandgrenze erreicht (content/bundles.ts), spart den Versand mit. Mit
 * Rabattcode (freeShipping) zählt der Versand nicht: Dann argumentiert kein Vorschlag damit.
 */
export type Suggestion =
  | {
      kind: "fill";
      id: string;
      /** Einzelflaschen danach, alle in vollen Packs */
      bottles: number;
      /** Die vollen Packs danach als Text, z. B. „12er + 6er“ */
      packs: string;
      /** Damit erreicht der Warenkorb die Versandgrenze */
      freeShipping: boolean;
      /** Fehlende Flaschen bis zur Stufe */
      missing: number;
      /** Sorten, von denen noch so viele in den Warenkorb passen; die erste ist vorausgewählt */
      slugs: readonly string[];
      /** Preisänderung des Warenkorbs (negativ = günstiger) */
      delta: number;
    }
  | {
      kind: "trial";
      id: string;
      bundle: Bundle;
      /** Sorten, die aus dem Warenkorb ins Paket wandern */
      replaces: readonly string[];
      /** Sorte, die dazukommt (keine = reines Umwandeln) */
      missing: readonly string[];
      delta: number;
    };

/** Höchstens so viele Flaschen dürfen bis zur nächsten Stufe fehlen */
const MAX_FILL = 2;

const round = (value: number) => Math.round(value * 100) / 100;

function fill(items: Record<string, number>, freeShipping: boolean): Suggestion | null {
  const loose = looseBottles(items);
  if (loose === 0) return null;
  // Kleinste Menge darüber, bei der keine Flasche einzeln übrig bleibt
  const missing = [...Array(MAX_FILL).keys()]
    .map((i) => i + 1)
    .find((n) => packsFor(loose + n).rest === 0);
  if (!missing) return null;
  const bottles = loose + missing;
  const slug = flavors[0]?.slug ?? "";
  // Mit Versand: Wer dadurch die Versandgrenze erreicht, spart auch den Versand
  const delta = round(
    orderPrice({ ...items, [slug]: (items[slug] ?? 0) + missing }, freeShipping) -
      orderPrice(items, freeShipping),
  );
  if (delta / missing >= pricing.shelf) return null;
  // Vorauswahl: die Sorte, die schon am meisten im Warenkorb liegt
  const slugs = flavors
    .filter((flavor) => (items[flavor.slug] ?? 0) + missing <= MAX_QUANTITY)
    .sort((a, b) => (items[b.slug] ?? 0) - (items[a.slug] ?? 0))
    .map((flavor) => flavor.slug);
  if (slugs.length === 0) return null;
  const packs = packsLabel(packsFor(bottles).used);
  const all = cartBottles(items);
  const reachesFreeShipping =
    shippingFor(all, freeShipping) > 0 && shippingFor(all + missing, freeShipping) === 0;
  return {
    kind: "fill",
    id: `fill-${bottles}`,
    bottles,
    packs,
    freeShipping: reachesFreeShipping,
    missing,
    slugs,
    delta,
  };
}

function trial(
  items: Record<string, number>,
  bundle: Bundle,
  freeShipping: boolean,
): Suggestion | null {
  const key = bundleKey(bundle.id);
  if ((items[key] ?? 0) >= MAX_BUNDLES) return null;
  const slugs = bundle.contents.map((item) => item.slug);
  const replaces = slugs.filter((slug) => (items[slug] ?? 0) > 0);
  const missing = slugs.filter((slug) => (items[slug] ?? 0) === 0);
  if (missing.length > 1 || replaces.length < 2) return null;

  const next = { ...items, [key]: (items[key] ?? 0) + 1 };
  for (const slug of replaces) next[slug] = (next[slug] ?? 0) - 1;
  const delta = round(orderPrice(next, freeShipping) - orderPrice(items, freeShipping));
  const valid = missing.length === 0 ? delta < 0 : delta < pricing.shelf;
  return valid
    ? { kind: "trial", id: `trial-${bundle.id}`, bundle, replaces, missing, delta }
    : null;
}

/** Beste Vorschläge zuerst: was direkt spart, dann der kleinste Aufpreis pro neuer Flasche */
export function suggestBundles(
  items: Record<string, number>,
  freeShipping = false,
  limit = 2,
): Suggestion[] {
  return [fill(items, freeShipping), ...bundles.map((bundle) => trial(items, bundle, freeShipping))]
    .filter((s): s is Suggestion => s !== null)
    .sort((a, b) => score(a) - score(b))
    .slice(0, limit);
}

/** Flaschen, die ein Vorschlag dazubringt */
export const addedBottles = (s: Suggestion) => (s.kind === "fill" ? s.missing : s.missing.length);

/** Kleiner ist besser: Ersparnis (negativ) oder Aufpreis pro neuer Flasche */
const score = (s: Suggestion) => {
  const added = addedBottles(s);
  return added === 0 ? s.delta - pricing.shelf : s.delta / added;
};

/** Vorschlag übernehmen. fill: so viele Flaschen der gewählten Sorte dazu */
export function applySuggestion(suggestion: Suggestion, slug?: string) {
  const { items, setQuantity, add } = useCart.getState();
  if (suggestion.kind === "fill") {
    add(slug ?? suggestion.slugs[0] ?? "", suggestion.missing);
    return;
  }
  for (const replaced of suggestion.replaces) setQuantity(replaced, (items[replaced] ?? 0) - 1);
  add(bundleKey(suggestion.bundle.id));
}
