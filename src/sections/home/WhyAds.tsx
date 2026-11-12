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
import { WhyAdsChart } from "./WhyAdsChart";

gsap.registerPlugin(ScrollTrigger);

const { whyAds } = home;
const { text, cta } = whyAds;

/**
 * Sektion 2. Links Headline, Donut „Preis ohne Werbung“ mit gelber Werbefläche (43 %) und den
 * Zahlen (WhyAdsChart), darunter Satz mit Link und Button. Rechts die Bühnen-Flasche mit
 * Werbefläche (Ende von hero-rise, danach Standbild ad-*). Desktop: Die Sektion hält an, das Diagramm baut sich
 * einmal auf, dann verbinden Linie und Klammer (WhyAdsBracket) die Werbefläche im Diagramm mit dem
 * Werbeblock der Flasche. Satz und Button sind sofort da.
 * Mobil: Text läuft über die Flasche (data-overlap), ohne Klammer.
 */
export function WhyAds() {
  const section = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLSpanElement>(null);
  const figures = useRef<HTMLDivElement>(null);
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
          className="pointer-events-auto flex w-fit flex-col gap-[calc(var(--spacing-stack)*1.75)]"
        >
          <Heading level={2} className="text-hero">
            <span className="block">{whyAds.heading[0]}</span>
            <span className="block">{whyAds.heading[1]}</span>
          </Heading>

          <WhyAdsChart section={section} origin={origin} figures={figures} />

          <div className="-mt-[calc(var(--spacing-stack)*0.4)] flex flex-col items-start gap-6">
            <p className="text-lead text-text-muted">
              {text.lead}{" "}
              <Link
                href={text.link.href}
                className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {text.link.label}
              </Link>
            </p>
            <Button href={cta.href}>
              {cta.label}
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
                <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </Button>
          </div>
        </div>

        <WhyAdsBracket section={section} container={container} origin={origin} figures={figures} />
      </div>
    </section>
  );
}
