"use client";

import { useRef, useState, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FlavorFacts } from "./FlavorFacts";

const { flavors: content } = home;
const { slider } = content;

const arrowClass =
  "absolute top-[calc(var(--flavor-slide-bottle)/2)] z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface " +
  "transition-[scale,opacity] duration-(--dur-fast) ease-out active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-0";

/**
 * Sektion 3 mobil: ein Slider, in dem jede Sorte oben ihre stehende Flasche (vor einem Kreis in
 * der Sortenfarbe) und unten ihre Infos hat. Wischen (Scroll-Snap) oder die Pfeile neben der
 * Flasche wechseln beides zusammen, die Punkte darunter springen direkt zu einer Sorte.
 * Die Flasche steht still, nur der Slider bewegt sich. Reduced Motion: Springen ohne Gleiten.
 */
export function FlavorSlider({ className }: { className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const total = flavors.length;

  const goTo = (index: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, index));
    el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={slider.label}
      className={cn("relative pt-section pb-section", className)}
    >
      <p aria-hidden="true" className="px-gutter pb-6 text-body font-bold">
        {content.heading}
      </p>

      <div className="relative">
        <button
          type="button"
          aria-label={slider.prev}
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          className={cn(arrowClass, "left-gutter")}
        >
          <ArrowIcon className="rotate-180" />
        </button>
        <button
          type="button"
          aria-label={slider.next}
          onClick={() => goTo(active + 1)}
          disabled={active === total - 1}
          className={cn(arrowClass, "right-gutter")}
        >
          <ArrowIcon />
        </button>

        <ul
          ref={track}
          onScroll={onScroll}
          className="relative flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {flavors.map((flavor, index) => (
            <li
              key={flavor.slug}
              aria-roledescription="slide"
              aria-label={slider.slide(index + 1, total)}
              className="w-full shrink-0 snap-center"
              style={{ "--flavor": `var(${flavor.colorToken})` } as CSSProperties}
            >
              <div className="relative flex h-(--flavor-slide-bottle) items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute size-(--flavor-slide-disc) rounded-full bg-(--flavor)"
                />
                <BottleStill
                  kind={flavor.stageStill === "flavor" ? "flavor" : "front"}
                  slug={flavor.slug}
                  alt=""
                  sizes="40vw"
                  className="relative h-full drop-shadow-md"
                />
              </div>

              <div className="flex flex-col items-start gap-4 px-gutter pt-14">
                <h3 className="text-h2 font-bold">{flavor.name}</h3>
                <p className="max-w-prose text-body text-text-muted">{flavor.description}</p>
                <FlavorFacts flavor={flavor} />
                <Button href={`/shop/${flavor.slug}`}>
                  {content.linkLabel}
                  <ArrowIcon />
                </Button>
              </div>
            </li>
          ))}
        </ul>

        {/* Punkte unter der Flasche: zeigen die Sorte und springen direkt hin */}
        <div className="absolute inset-x-0 top-(--flavor-slide-bottle) flex justify-center gap-1 pt-1">
          {flavors.map((flavor, index) => (
            <button
              key={flavor.slug}
              type="button"
              onClick={() => goTo(index)}
              aria-label={slider.goTo(flavor.name)}
              aria-current={index === active ? "true" : undefined}
              className="group grid size-11 place-items-center"
            >
              <span
                className={cn(
                  "size-2 rounded-full bg-text transition-opacity duration-(--dur-fast) ease-out",
                  index === active ? "opacity-100" : "opacity-30",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
