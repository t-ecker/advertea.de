"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { bundleKey, bundles } from "@/content/bundles";
import { flavors } from "@/content/flavors";

/** Gültige Schlüssel: Sorten und Sonderpakete. Alte Pakete aus früheren Versionen fallen raus */
const validKeys = new Set([
  ...flavors.map((flavor) => flavor.slug),
  ...bundles.map((bundle) => bundleKey(bundle.id)),
]);

/**
 * Warenkorb (Demo, nur im localStorage des Besuchers, docs/aufbau.md → Warenkorb und Checkout).
 * Mengen pro Sorte. Nichts davon verlässt den Browser.
 */
type CartState = {
  items: Record<string, number>;
  add: (slug: string, quantity?: number) => void;
  /** Menge setzen; 0 entfernt die Sorte */
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const without = (items: Record<string, number>, slug: string) => {
  const { [slug]: _removed, ...rest } = items;
  return rest;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      add: (slug, quantity = 1) =>
        set((state) => ({
          items: { ...state.items, [slug]: (state.items[slug] ?? 0) + quantity },
        })),
      setQuantity: (slug, quantity) =>
        set((state) => ({
          items: quantity > 0 ? { ...state.items, [slug]: quantity } : without(state.items, slug),
        })),
      remove: (slug) => set((state) => ({ items: without(state.items, slug) })),
      clear: () => set({ items: {} }),
    }),
    // Erst nach dem Hydrieren lesen (rehydrate im Client), sonst weicht das Server-HTML ab
    {
      name: "advertea-cart",
      skipHydration: true,
      merge: (persisted, current) => {
        const items = (persisted as Partial<CartState> | undefined)?.items ?? {};
        return {
          ...current,
          items: Object.fromEntries(
            Object.entries(items).filter(([key, quantity]) => validKeys.has(key) && quantity > 0),
          ),
        };
      },
    },
  ),
);

export const selectCartCount = (state: CartState) =>
  Object.values(state.items).reduce((sum, quantity) => sum + quantity, 0);

/**
 * true, sobald der Warenkorb aus dem localStorage gelesen ist (SiteNav stößt das Lesen an).
 * Bis dahin zeigen Warenkorb und Checkout weder „leer“ noch Inhalte. Auf dem Server false.
 */
export function useCartReady(): boolean {
  return useSyncExternalStore(
    (onChange) => useCart.persist.onFinishHydration(onChange),
    () => useCart.persist.hasHydrated(),
    () => false,
  );
}
