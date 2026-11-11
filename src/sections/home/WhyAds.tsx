"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { home } from "@/content/home";
import { readNumberToken } from "@/lib/tokens";
import { WhyAdsBracket } from "./WhyAdsBracket";

gsap.registerPlugin(ScrollTrigger);

const { whyAds } = home;
const { price, priceLabels: labels, text, cta } = whyAds;
const youCents = price.full - price.ad;

const format = (cents: number) =>
  `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, "0")} ${price.currency}`;

const summary = labels.summary
  .replace("{full}", format(price.full))
  .replace("{ad}", format(price.ad))
  .replace("{you}", format(youCents));

/**
 * Sektion 2. Links Headline, Rechnung (ohne Werbung − Werbung = Preis an der Kasse), Text und
 * Button. Rechts die Bühnen-Flasche mit Werbefläche (turn-ad, danach Standbild). Desktop: Die
 * Sektion hält an, und Linie und Klammer (WhyAdsBracket) verbinden den Werbebetrag mit dem
 * Werbeblock. Der richtige Preis steht immer da, animiert wird nur das Zeichnen.
 * Mobil: Text läuft über die Flasche (data-overlap), ohne Klammer.
 */
export function WhyAds() {
  const section = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLSpanElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // Desktop: Der Inhalt steht --why-stick früher fest und ragt dadurch in den Hero. Er blendet
  // deshalb erst ein, während die Flasche anfliegt (unsichtbar = nicht klickbar)
  useEffect(() => {
    const trigger = section.current;
    const block = content.current;
    if (!trigger || !block) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        block,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top 50%",
            end: `top ${readNumberToken("--why-stick", 0)}%`,
            scrub: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id={whyAds.id}
      data-scene="why"
      className="relative flow-root scroll-mt-8 motion-safe:md:h-[calc(var(--why-hold)*100dvh)]"
    >
      <div
        ref={container}
        className="relative z-20 flex min-h-dvh flex-col justify-center px-gutter py-16 md:pointer-events-none md:sticky md:top-0 md:z-0 md:h-dvh md:min-h-0 motion-safe:md:-mt-[calc(var(--why-stick)*1dvh)]"
      >
        <div
          ref={content}
          data-overlap
          className="pointer-events-auto flex flex-col gap-[calc(var(--spacing-stack)*1.75)] md:w-(--why-text-width)"
        >
          <Heading level={2}>
            <span className="block">{whyAds.heading[0]}</span>
            <span className="block">{whyAds.heading[1]}</span>
          </Heading>

          <div>
            <p className="sr-only">{summary}</p>
            <div
              aria-hidden="true"
              className="grid grid-cols-[auto_auto_auto_1fr] items-baseline gap-x-3 gap-y-2 font-bold tabular-nums md:grid-cols-[auto_auto_auto_auto_auto] md:gap-x-5"
            >
              <span className="text-h2 text-text-muted line-through decoration-(length:--rule-width)">
                {format(price.full)}
              </span>
              <span className="text-h2">−</span>
              <span className="text-h2">
                <span
                  ref={amount}
                  className="bg-[linear-gradient(transparent_55%,var(--color-accent)_55%)] [box-decoration-break:clone] px-[0.08em]"
                >
                  {format(price.ad)}
                </span>
              </span>
              <span className="text-h2">=</span>
              <span className="col-span-4 row-start-3 text-(length:--text-price) leading-none tracking-(--text-price--letter-spacing) md:col-span-1 md:col-start-5 md:row-start-1">
                {format(youCents)}
              </span>

              <span className="row-start-2 self-start text-small font-regular text-text-muted">
                {labels.full}
              </span>
              <span className="col-start-3 row-start-2 flex max-w-(--why-label-width) flex-col gap-3 self-start text-small font-regular text-text-muted">
                {labels.ad}
                <span ref={anchor} className="hidden size-(--rule-dot-size) md:block" />
              </span>
              <span className="col-span-4 row-start-4 self-start text-small md:col-span-1 md:col-start-5 md:row-start-2">
                {labels.you}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-stack">
            <p className="max-w-prose text-lead text-text-muted">
              <Link
                href={text.link.href}
                className="font-medium text-text underline decoration-text-muted underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {text.link.label}
              </Link>
              {text.afterLink}
              {text.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <Button href={cta.href}>
              {cta.label}
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
                <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </Button>
          </div>
        </div>

        <WhyAdsBracket
          section={section}
          container={container}
          anchor={anchor}
          amount={amount}
          content={content}
        />
      </div>
    </section>
  );
}
