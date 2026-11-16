import { bundleKey, bundles, bottlesIn, type Bundle } from "@/content/bundles";
import { pricing } from "@/content/pricing";
import { useCart } from "./cart";

/**
 * Paket-Vorschläge aus dem Warenkorb. Läuft komplett im Browser (Warenkorb im localStorage).
 * Ehrlich: nur echte Ersparnis, keine Knappheit, kein Countdown.
 * - swap: Die Flaschen für ein Paket liegen schon im Warenkorb. Als Paket sind sie günstiger.
 * - upgrade: Dem Paket fehlt nur wenig (6er: 1 Flasche, 12er: 2, 24er: 4, Probierpaket: 1,
 *   also z. B. zwei verschiedene Sorten). Die fehlenden Flaschen kosten zusammen weniger als einzeln.
 * Nichts passiert automatisch: Der Warenkorb fragt beim Klick auf „Zur Kasse“ (CheckoutUpsell).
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
/** So viele Flaschen dürfen höchstens fehlen, damit Aufstocken Sinn ergibt (15 % des Pakets, mind. 1) */
const MISSING_SHARE = 0.15;
const allowedMissing = (bundle: Bundle) =>
  Math.max(1, Math.round(bottlesIn(bundle) * MISSING_SHARE));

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
  if (missingCount > allowedMissing(bundle)) return null;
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

/** Vorschlag übernehmen: ersetzte Einzelflaschen raus, Paket rein */
export function applySuggestion(suggestion: Suggestion) {
  const { items, setQuantity, add } = useCart.getState();
  for (const [slug, quantity] of Object.entries(suggestion.replaces)) {
    setQuantity(slug, (items[slug] ?? 0) - quantity);
  }
  add(bundleKey(suggestion.bundle.id));
}
