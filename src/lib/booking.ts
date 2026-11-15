"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { circulation, durations, type AdFormat } from "@/content/advertisers";
import { flavors } from "@/content/flavors";

/**
 * Auswahl im Buchungstool (Demo). Liegt nur im localStorage des Besuchers, nichts wird gesendet.
 * Das Motiv gehört bewusst nicht dazu: Es bleibt als Object-URL im Speicher der Seite
 * (BookingTool) und ist nach dem Neuladen weg.
 */
type BookingState = {
  format: AdFormat["id"];
  /** Slugs der gewählten Sorten */
  flavors: string[];
  /** Auflage in Flaschen */
  quantity: number;
  /** Startmonat als Abstand zum aktuellen Monat (1 = nächster Monat) */
  startOffset: number;
  weeks: number;
  setFormat: (format: AdFormat["id"]) => void;
  toggleFlavor: (slug: string) => void;
  setQuantity: (quantity: number) => void;
  setStartOffset: (offset: number) => void;
  setWeeks: (weeks: number) => void;
  reset: () => void;
};

const initial = {
  format: "half" as AdFormat["id"],
  flavors: flavors.slice(0, 1).map((flavor) => flavor.slug),
  quantity: circulation.initial as number,
  startOffset: 1,
  weeks: durations[0] as number,
};

export const useBooking = create<BookingState>()(
  persist(
    (set) => ({
      ...initial,
      setFormat: (format) => set({ format }),
      toggleFlavor: (slug) =>
        set((state) => ({
          flavors: state.flavors.includes(slug)
            ? state.flavors.filter((other) => other !== slug)
            : [...state.flavors, slug],
        })),
      setQuantity: (quantity) => set({ quantity }),
      setStartOffset: (startOffset) => set({ startOffset }),
      setWeeks: (weeks) => set({ weeks }),
      reset: () => set(initial),
    }),
    { name: "advertea-booking", skipHydration: true },
  ),
);

/** true, sobald die Auswahl aus dem localStorage gelesen ist. Auf dem Server false. */
export function useBookingReady(): boolean {
  return useSyncExternalStore(
    (onChange) => useBooking.persist.onFinishHydration(onChange),
    () => useBooking.persist.hasHydrated(),
    () => false,
  );
}
