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
 * Werbefläche (Ende von hero-rise, danach Standbild ad-*). Desktop: Die Sektion hält an, Linie und Klammer
 * (WhyAdsBracket) verbinden die Werbefläche im Diagramm mit dem Werbeblock der Flasche, beides
 * steht ohne Animation fertig da. Satz und Button sind sofort da.
 * Mobil: ohne Flasche und ohne Klammer, Donut gestapelt (WhyAdsChart).
 */
export function WhyAds() {
  const section = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLSpanElement>(null);
  const figures = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bracket = useRef<HTMLDivElement>(null);

  // Desktop: Der Inhalt steht --why-stick früher fest und ragt dadurch in den Hero. Er blendet
  // deshalb erst ein, während die Flasche anfliegt (unsichtbar = nicht klickbar), und am Ende der
  // Sektion kurz vor der nächsten wieder aus. Linie und Klammer blenden mit, damit sie nicht an der drehenden
  // Flasche hängen
  useEffect(() => {
    const trigger = section.current;
    const block = content.current;
    const lines = bracket.current;
    if (!trigger || !block || !lines) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
      const targets = [block, lines];
      const stick = readNumberToken("--why-stick", 0);
      // Ein- und Ausblenden über dieselbe Scroll-Strecke (Anteil der Fensterhöhe)
      const fade = 50 - stick;
      gsap.fromTo(
        targets,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: { trigger, start: "top 50%", end: `top ${stick}%`, scrub: true },
        },
      );
      // Spiegelbildlich am Ende, aber spät: erst wenn die nächste Sektion fast da ist (Unterkante
      // der Sektion bei --why-fade-out-end Prozent der Fensterhöhe)
      const fadeOutEnd = readNumberToken("--why-fade-out-end", 35);
      gsap.fromTo(
        targets,
        { autoAlpha: 1 },
        {
          autoAlpha: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger,
            start: `bottom ${fadeOutEnd + fade}%`,
            end: `bottom ${fadeOutEnd}%`,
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
          className="pointer-events-auto flex w-fit flex-col gap-[calc(var(--spacing-stack)*1.75)]"
        >
          <Heading level={2} className="text-hero">
            <span className="block">{whyAds.heading[0]}</span>
            <span className="block">{whyAds.heading[1]}</span>
          </Heading>

          <WhyAdsChart origin={origin} figures={figures} />

          {/* Mobil: in der linken Spalte unter 0,99 €, rechts daneben steht die Werbeseite der Flasche */}
          <div className="-mt-[calc(var(--spacing-stack)*0.4)] flex flex-col items-start gap-6 max-md:-mt-[calc(var(--spacing-stack)*0.75)] max-md:pr-(--why-ad-bottle-space)">
            <p className="text-lead text-text-muted">
              {text.lead}{" "}
              <Link
                href={text.link.href}
                className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {text.link.label}
              </Link>
            </p>
            <Button
              href={cta.href}
              className="max-md:min-h-10 max-md:gap-1.5 max-md:px-4 max-md:text-small"
            >
              {cta.label}
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
                <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Gleiche Box wie der Container, damit die Klammer an denselben Koordinaten misst */}
        <div ref={bracket} className="pointer-events-none absolute inset-0">
          <WhyAdsBracket container={container} origin={origin} figures={figures} />
        </div>
      </div>
    </section>
  );
}
