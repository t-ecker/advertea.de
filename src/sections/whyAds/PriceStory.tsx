"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import { Heading, Lines } from "@/components/ui/Heading";
import { PriceBar } from "@/components/ui/PriceBar";
import { pricing } from "@/content/pricing";
import { whyAdsPage } from "@/content/whyAds";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { formatPrice } from "@/lib/format";
import { readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

const { story } = whyAdsPage;

/**
 * Die Rechnung einer Flasche als Scroll-Inszenierung. Vertieft das Diagramm aus Sektion 2 der
 * Startseite in derselben Sprache (Graustufen, gelb gestreifte Werbefläche), aber als Balken und
 * in drei Schritten statt auf einen Blick:
 * 1. Der Balken baut sich aus den Kosten auf: So viel würde die Flasche ohne Werbung kosten.
 * 2. Die Werbefläche fährt über das rechte Ende: Diesen Teil übernehmen die Marken.
 * 3. Was übrig bleibt, zahlst du.
 * Die Sektion hält an (sticky, Höhe über --price-story-scroll), der Aufbau ist an den Scroll
 * gekoppelt. Reduced Motion und ohne JS: kein Anhalten, alles steht fertig da.
 */
export function PriceStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const dim = readNumberToken("--statement-dim", 0.16);
      const out = easeFromToken("--ease-out");
      const inOut = easeFromToken("--ease-in-out");
      const step = (key: string) => q(`[data-story-step="${key}"]`);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section, start: "top 60%", end: "bottom bottom", scrub: true },
      });
      // 1. Kosten bauen sich auf, während die Sektion hereinkommt und anhält
      tl.fromTo(
        q("[data-bar-part]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.16, ease: inOut, stagger: 0.06 },
        0,
      )
        .fromTo(
          q("[data-story-legend]"),
          { opacity: 0 },
          { opacity: 1, duration: 0.1, stagger: 0.06 },
          0.06,
        )
        .fromTo(step("without"), { opacity: dim }, { opacity: 1, duration: 0.1 }, 0.2)
        // 2. Werbefläche
        .fromTo(
          q("[data-bar-ad]"),
          { xPercent: 101 },
          { xPercent: 0, duration: 0.22, ease: out },
          0.42,
        )
        .fromTo(step("ad"), { opacity: dim }, { opacity: 1, duration: 0.1 }, 0.5)
        // 3. Was du zahlst
        .fromTo(step("shelf"), { opacity: dim }, { opacity: 1, duration: 0.1 }, 0.74)
        .fromTo(
          q("[data-story-rule]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.14, ease: out },
          0.76,
        )
        // Rest der Strecke: Endzustand bleibt stehen
        .to({}, { duration: 0.08 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id={story.id}
      className="scroll-mt-8 motion-safe:h-[calc((var(--price-story-scroll)+1)*100svh)]"
    >
      <div className="px-gutter py-section motion-safe:sticky motion-safe:top-0 motion-safe:flex motion-safe:h-svh motion-safe:flex-col motion-safe:justify-center motion-safe:py-0">
        <div className="mx-auto flex w-full max-w-content flex-col gap-stack">
          <Heading level={2}>
            <Lines lines={story.heading} />
          </Heading>

          <div className="flex flex-col gap-4">
            <PriceBar
              parts={pricing.parts}
              adShare={pricing.adShareExact}
              label={story.barLabel}
              mode="manual"
            />
            <dl className="flex gap-0.5">
              {pricing.parts.map((part) => (
                <div
                  key={part.key}
                  data-story-legend
                  style={{ "--share": part.share } as CSSProperties}
                  className="flex min-w-0 flex-1 flex-col md:grow-(--share) md:basis-0"
                >
                  <dt className="flex items-start gap-2 text-small text-text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-1 size-3 shrink-0"
                      style={{ backgroundColor: `var(${part.color})` }}
                    />
                    <span className="min-w-0 hyphens-auto">{part.label}</span>
                  </dt>
                  <dd className="pl-5 text-small font-bold tabular-nums">
                    {formatPrice(part.amount)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mobil: gemeinsames Raster (subgrid), damit Zahlen und Texte aller Zeilen bündig stehen */}
          <ol className="grid grid-cols-[auto_1fr] gap-x-5 md:grid-cols-3 md:gap-x-gutter">
            {story.steps.map((item) => (
              <li
                key={item.key}
                data-story-step={item.key}
                className={cn(
                  "relative col-span-2 grid grid-cols-subgrid items-baseline border-t border-border py-3 md:col-span-1 md:flex md:flex-col md:gap-2 md:py-5",
                )}
              >
                {item.key === "shelf" && (
                  <span
                    data-story-rule
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-(--rule-width) origin-left bg-text"
                  />
                )}
                <span className="text-right text-(length:--text-figure) leading-(--text-figure--line-height) font-bold tracking-(--text-figure--letter-spacing) whitespace-nowrap tabular-nums md:text-left md:text-h1">
                  {item.value}
                </span>
                <span className="text-small text-text-muted md:max-w-[28ch] md:text-body">
                  {item.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
