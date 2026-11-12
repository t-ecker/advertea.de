"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { game } from "@/content/game";
import { useMediaQuery } from "@/lib/useMediaQuery";

const CatchGame = dynamic(() => import("./CatchGame").then((mod) => mod.CatchGame), {
  ssr: false,
});

/** Nur mit Maus und ab Tablet-Breite: auf Handys und reinen Touch-Geräten gibt es kein Spiel */
const DESKTOP = "(min-width: 48rem) and (hover: hover) and (pointer: fine)";

/**
 * Easter Egg unter dem Footer, nur auf der Startseite und nur am Desktop (docs/aufbau.md →
 * Mini-Game). Der Spiel-Code lädt erst, wenn der Footer in die Nähe kommt.
 */
export function FooterGame() {
  const pathname = usePathname();
  const desktop = useMediaQuery(DESKTOP);
  const sentinel = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const show = pathname === "/" && desktop;

  useEffect(() => {
    const el = sentinel.current;
    if (!show || near || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [show, near]);

  if (!show) return null;

  return (
    <section
      id={game.id}
      aria-labelledby="game-heading"
      className="flex flex-col items-center gap-6 px-gutter pt-20 pb-16 md:pt-28"
    >
      <div ref={sentinel} className="flex flex-col items-center gap-1 text-center">
        <h2 id="game-heading" className="max-w-[20ch] font-display text-h2 font-bold text-balance">
          {game.thanks}
        </h2>
        <p className="mt-3 text-lead font-medium">{game.heading}</p>
        <p className="text-body text-text-muted">{game.intro}</p>
      </div>
      {near && <CatchGame />}
    </section>
  );
}
