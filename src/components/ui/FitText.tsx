"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Passt die Schriftgröße so an, dass das Element mit [data-fit-text] genau so breit ist wie
 * dieser Container. Ergebnis als --fit-size (px) auf dem Container, damit weitere Texte dieselbe
 * Größe nutzen können. Das Element muss ohne Umbruch und mit Inhaltsbreite gesetzt sein
 * (w-max whitespace-nowrap) und seine font-size aus --fit-size beziehen. Rechnet bei Resize und
 * nach dem Laden der Schrift neu. Bis dahin gilt der Fallback aus CSS.
 */
export function FitText({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const text = box?.querySelector<HTMLElement>("[data-fit-text]");
    if (!box || !text) return;

    const fit = () => {
      const target = box.clientWidth;
      const width = text.getBoundingClientRect().width;
      const size = Number.parseFloat(getComputedStyle(text).fontSize);
      if (!target || !width || !size) return;
      box.style.setProperty("--fit-size", `${(size * target) / width}px`);
    };

    fit();
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) fit();
    });
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
