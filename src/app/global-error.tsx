"use client";

import { ui } from "@/content/ui";
import "./globals.css";

/**
 * Letztes Netz: Fehler im Layout selbst (Navigation, Footer, Provider). Ersetzt das ganze
 * Dokument, deshalb eigenes html/body und nur einfache Elemente ohne Layout-Komponenten.
 */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="de">
      <body>
        <main className="flex min-h-svh flex-col items-start justify-center gap-stack px-gutter">
          <h1 className="text-h1 font-bold">{ui.error.heading}</h1>
          <p className="max-w-prose text-lead text-text-muted">{ui.error.intro}</p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-12 items-center rounded-pill bg-text px-6 text-body font-medium text-bg"
            >
              {ui.error.retry}
            </button>
            {/* Bewusst ein voller Seitenaufruf: Das Layout ist kaputt, ein frischer Start hilft */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex min-h-12 items-center rounded-pill border border-border px-6 text-body font-medium"
            >
              {ui.backHome}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
