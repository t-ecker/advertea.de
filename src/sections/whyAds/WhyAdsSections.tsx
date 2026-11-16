import Link from "next/link";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { FactList } from "@/components/ui/FactList";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { StruckList } from "@/components/ui/StruckList";
import { flavors } from "@/content/flavors";
import { whyAdsPage } from "@/content/whyAds";

const { back, excluded, closing } = whyAdsPage;
const AD_SLUG = flavors[0]?.slug ?? "";

/** „Dreh die Flasche um“: die Rückseite mit der Werbefläche als Standbild, daneben die Regeln. */
export function BackSide() {
  return (
    <Section id={back.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <div className="flex flex-col gap-stack md:col-span-7">
          <Reveal className="flex flex-col gap-stack">
            <Heading level={2} size="h1" data-reveal>
              <Lines lines={back.heading} />
            </Heading>
            <p data-reveal className="max-w-prose text-lead text-text-muted">
              {back.lead}
            </p>
          </Reveal>
          <Reveal>
            <FactList items={back.items} />
          </Reveal>
        </div>
        <div className="flex justify-center md:order-none md:col-span-4 md:col-start-9 md:block">
          <div className="md:sticky md:top-[calc((100svh-var(--bottle-hero-height))/2)]">
            <FloatingBottle trigger="section" className="md:mx-auto md:w-fit">
              <BottleStill
                kind="ad"
                slug={AD_SLUG}
                alt={back.bottleAlt}
                sizes="(min-width: 48rem) 48rem, 34rem"
                className="h-[calc(var(--bottle-hero-height)*var(--bottle-aside-scale))] md:h-(--bottle-hero-height)"
              />
            </FloatingBottle>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Ausgeschlossene Branchen: drei große, durchgestrichene Wörter. */
export function Excluded() {
  return (
    <Section>
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col gap-stack md:col-span-5">
          <Heading level={2} data-reveal>
            <Lines lines={excluded.heading} />
          </Heading>
          <p data-reveal className="max-w-prose text-lead text-text-muted">
            {excluded.lead}
          </p>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <StruckList label={excluded.label} items={excluded.items} />
        </div>
      </div>
    </Section>
  );
}

/** Abschluss: eine Aktion in den Shop, daneben der Hinweis für Marken. */
export function WhyAdsClosing() {
  return (
    <Section>
      <Reveal className="flex flex-col items-start gap-stack">
        <Heading level={2} size="display" data-reveal>
          <Lines lines={closing.heading} />
        </Heading>
        <div data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={closing.cta.href}>
            {closing.cta.label}
            <ArrowIcon />
          </Button>
          <p className="text-body text-text-muted">
            {closing.brands.text}{" "}
            <Link
              href={closing.brands.link.href}
              className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {closing.brands.link.label}
            </Link>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
