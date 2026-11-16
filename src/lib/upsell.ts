import { bundleKey, bundles, bottlesIn, type Bundle } from "@/content/bundles";
import { pricing } from "@/content/pricing";
import { useCart } from "./cart";

/**
 * Paket-Vorschläge aus dem Warenkorb (Warenkorb und Pop-up auf der Produktseite).
 * Ehrlich: nur echte Ersparnis, keine Knappheit, kein Countdown.
 * - swap: Die Flaschen für ein Paket liegen schon im Warenkorb. Als Paket sind sie günstiger.
 * - upgrade: Ein Teil des Pakets liegt im Warenkorb (mindestens ein Viertel). Die fehlenden
 *   Flaschen kosten zusammen weniger als einzeln.
 */
export type Suggestion = {
  kind: "swap" | "upgrade";
  bundle: Bundle;
  /** Einzelflaschen, die das Paket ersetzt (pro Sorte) */
  replaces: Record<string, number>;
  /** Fehlende Flaschen pro Sorte (nur upgrade) */
  missing: Record<string, number>;
  missingCount: number;
  /** swap: Ersparnis; upgrade: Aufpreis gegenüber dem Warenkorb */
  amount: number;
  /** upgrade: Aufpreis pro zusätzlicher Flasche */
  perBottle: number;
};

const round = (value: number) => Math.round(value * 100) / 100;
/** Ab diesem Anteil eines Pakets im Warenkorb lohnt der Vorschlag zum Aufstocken */
const UPGRADE_FROM = 0.25;

function evaluate(items: Record<string, number>, bundle: Bundle): Suggestion | null {
  const replaces: Record<string, number> = {};
  const missing: Record<string, number> = {};
  let have = 0;
  let missingCount = 0;
  for (const { slug, quantity } of bundle.contents) {
    const inCart = Math.min(items[slug] ?? 0, quantity);
    if (inCart > 0) replaces[slug] = inCart;
    if (quantity > inCart) missing[slug] = quantity - inCart;
    have += inCart;
    missingCount += quantity - inCart;
  }
  if (have === 0) return null;
  const value = have * pricing.shelf;

  if (missingCount === 0) {
    const saving = round(value - bundle.price);
    return saving > 0
      ? { kind: "swap", bundle, replaces, missing, missingCount, amount: saving, perBottle: 0 }
      : null;
  }
  if (have / bottlesIn(bundle) < UPGRADE_FROM) return null;
  const extra = round(bundle.price - value);
  const perBottle = round(extra / missingCount);
  if (perBottle >= pricing.shelf) return null;
  return { kind: "upgrade", bundle, replaces, missing, missingCount, amount: extra, perBottle };
}

/** Beste Vorschläge zuerst: Umwandeln vor Aufstocken, dann größte Ersparnis bzw. wenig fehlt */
export function suggestBundles(items: Record<string, number>, limit = 2): Suggestion[] {
  const all = bundles
    .map((bundle) => evaluate(items, bundle))
    .filter((s): s is Suggestion => s !== null)
    .sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "swap" ? -1 : 1;
      if (a.kind === "swap") return b.amount - a.amount;
      return a.missingCount - b.missingCount || a.perBottle - b.perBottle;
    });
  // Zwei Vorschläge sollen sich keine Flaschen teilen
  const picked: Suggestion[] = [];
  for (const suggestion of all) {
    const overlaps = picked.some((p) =>
      Object.keys(p.replaces).some((s) => s in suggestion.replaces),
    );
    if (!overlaps) picked.push(suggestion);
    if (picked.length === limit) break;
  }
  return picked;
}

/** Bester Vorschlag, der diese Sorte betrifft (Pop-up auf der Produktseite) */
export function suggestionFor(items: Record<string, number>, slug: string): Suggestion | null {
  return suggestBundles(items, bundles.length).find((s) => slug in s.replaces) ?? null;
}

/** Vorschlag übernehmen: ersetzte Einzelflaschen raus, Paket rein */
export function applySuggestion(suggestion: Suggestion) {
  const { items, setQuantity, add } = useCart.getState();
  for (const [slug, quantity] of Object.entries(suggestion.replaces)) {
    setQuantity(slug, (items[slug] ?? 0) - quantity);
  }
  add(bundleKey(suggestion.bundle.id));
}
