"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Warenkorb (Demo, nur im localStorage des Besuchers, docs/aufbau.md → Warenkorb und Checkout).
 * Vorerst nur Mengen pro Sorte. Shop und Warenkorbseite bauen darauf auf.
 */
type CartState = {
  items: Record<string, number>;
  add: (slug: string, quantity?: number) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      add: (slug, quantity = 1) =>
        set((state) => ({
          items: { ...state.items, [slug]: (state.items[slug] ?? 0) + quantity },
        })),
    }),
    // Erst nach dem Hydrieren lesen (rehydrate im Client), sonst weicht das Server-HTML ab
    { name: "advertea-cart", skipHydration: true },
  ),
);

export const selectCartCount = (state: CartState) =>
  Object.values(state.items).reduce((sum, quantity) => sum + quantity, 0);
