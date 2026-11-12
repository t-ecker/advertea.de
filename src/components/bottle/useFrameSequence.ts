"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  coarseToFineOrder,
  frameUrl,
  manifestUrl,
  pickTier,
  type SequenceId,
  type SequenceManifest,
} from "./sequences";

/** Wie viele Frames gleichzeitig laden */
const CONCURRENCY = 6;

export type FrameSequenceOptions = {
  /** Erst laden, wenn true (z. B. wenn die Sektion näher kommt). Standard: true */
  enabled?: boolean;
  /** Angezeigte Bildbreite in CSS-Pixeln für die Wahl der Größe. Standard: Fensterbreite */
  displayWidth?: number;
  /** Reduced Motion: nur das letzte Frame laden und immer zeigen */
  stillOnly?: boolean;
};

export type FrameSequence = {
  id: SequenceId;
  /** Anzahl Frames der gewählten Größe, 0 solange das Manifest fehlt */
  count: number;
  /** Erstes Frame (bzw. bei stillOnly das letzte) ist geladen */
  ready: boolean;
  /** Nächstliegendes geladenes Frame für einen Fortschritt von 0 bis 1 */
  frameAt: (progress: number) => HTMLImageElement | null;
  /** Wird aufgerufen, wenn ein weiteres Frame fertig geladen ist */
  subscribe: (onFrameLoaded: () => void) => () => void;
};

export function useFrameSequence(
  id: SequenceId,
  { enabled = true, displayWidth, stillOnly = false }: FrameSequenceOptions = {},
): FrameSequence {
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const listenersRef = useRef(new Set<() => void>());
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const { signal } = controller;
    const notify = () => listenersRef.current.forEach((listener) => listener());

    async function load() {
      const response = await fetch(manifestUrl(id), { signal });
      if (!response.ok) throw new Error(`Manifest fehlt: ${manifestUrl(id)}`);
      const manifest = (await response.json()) as SequenceManifest;

      const tier = pickTier(manifest, displayWidth ?? window.innerWidth, window.devicePixelRatio);
      const total = tier ? (manifest.tiers[tier]?.count ?? 0) : 0;
      if (!tier || total === 0 || signal.aborted) return;

      framesRef.current = new Array<HTMLImageElement | null>(total).fill(null);
      setCount(total);

      const queue = stillOnly ? [total - 1] : coarseToFineOrder(total);
      const firstIndex = queue[0];

      const loadFrame = async (index: number) => {
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrl(id, tier, index);
        try {
          await img.decode();
        } catch {
          return; // fehlendes Frame: nächstliegendes geladenes Frame springt ein
        }
        if (signal.aborted) return;
        framesRef.current[index] = img;
        if (index === firstIndex) setReady(true);
        notify();
      };

      const worker = async () => {
        while (queue.length > 0 && !signal.aborted) {
          const index = queue.shift();
          if (index !== undefined) await loadFrame(index);
        }
      };

      // Erstes Frame zuerst, dann parallel weiter
      const first = queue.shift();
      if (first !== undefined) await loadFrame(first);
      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    }

    load().catch((error: unknown) => {
      if (!signal.aborted) console.warn(`[bottle] ${id}:`, error);
    });

    return () => {
      controller.abort();
      framesRef.current = [];
      setCount(0);
      setReady(false);
    };
  }, [id, enabled, displayWidth, stillOnly]);

  return useMemo<FrameSequence>(
    () => ({
      id,
      count,
      ready,
      frameAt: (progress: number) => {
        const frames = framesRef.current;
        const total = frames.length;
        if (total === 0) return null;
        const clamped = Math.min(Math.max(progress, 0), 1);
        const target = stillOnly ? total - 1 : Math.round(clamped * (total - 1));
        for (let offset = 0; offset < total; offset++) {
          const before = frames[target - offset];
          if (before) return before;
          const after = frames[target + offset];
          if (after) return after;
        }
        return null;
      },
      subscribe: (onFrameLoaded: () => void) => {
        listenersRef.current.add(onFrameLoaded);
        return () => listenersRef.current.delete(onFrameLoaded);
      },
    }),
    [id, count, ready, stillOnly],
  );
}
