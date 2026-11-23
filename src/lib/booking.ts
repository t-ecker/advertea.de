"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { adFormats, circulation, durations, type AdFormat } from "@/content/advertisers";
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
    {
      name: "advertea-booking",
      skipHydration: true,
      // Gespeicherte Auswahl prüfen: Alte oder kaputte Werte (andere Version, von Hand geändert)
      // dürfen das Buchungstool nicht abstürzen lassen, ungültige Felder fallen auf den Start zurück
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<Record<keyof typeof initial, unknown>>;
        const slugs = new Set(flavors.map((flavor) => flavor.slug));
        const savedFlavors = Array.isArray(saved.flavors)
          ? saved.flavors.filter(
              (slug): slug is string => typeof slug === "string" && slugs.has(slug),
            )
          : null;
        const { quantity, startOffset, weeks, format } = saved;
        return {
          ...current,
          format: adFormats.some((f) => f.id === format)
            ? (format as AdFormat["id"])
            : current.format,
          flavors: savedFlavors && savedFlavors.length > 0 ? savedFlavors : current.flavors,
          quantity:
            typeof quantity === "number" &&
            quantity >= circulation.min &&
            quantity <= circulation.max
              ? quantity
              : current.quantity,
          startOffset:
            typeof startOffset === "number" && Number.isInteger(startOffset) && startOffset >= 1
              ? startOffset
              : current.startOffset,
          weeks: durations.some((d) => d === weeks) ? (weeks as number) : current.weeks,
        };
      },
    },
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
