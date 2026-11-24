import { BottleStill } from "@/components/ui/BottleStill";
import { TiltCard } from "@/components/ui/TiltCard";
import { Photo } from "@/components/ui/Photo";
import { FactList } from "@/components/ui/FactList";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SideBottle } from "@/components/ui/SideBottle";
import { StruckList } from "@/components/ui/StruckList";
import { flavors } from "@/content/flavors";
import { whyAdsPage } from "@/content/whyAds";

const { back, excluded } = whyAdsPage;
const AD_SLUG = flavors[0]?.slug ?? "";

/**
 * „Dreh die Flasche um“: die Rückseite mit der Werbefläche als Standbild, daneben die Regeln.
 * Mobil: Regeln links, die Werbeseite geneigt rechts daneben (SideBottle).
 */
export function BackSide() {
  return (
    // overflow-x-clip: Die schwebende, geneigte Flasche ragt auf Tablets sonst minimal rechts hinaus
    <Section id={back.id} className="scroll-mt-8 overflow-x-clip">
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
          <Reveal className="relative max-md:flex max-md:min-h-(--side-bottle-height) max-md:flex-col max-md:justify-center max-md:pr-(--side-bottle-space)">
            <FactList items={back.items} />
            <SideBottle kind="ad" slug={AD_SLUG} alt={back.bottleAlt} />
          </Reveal>
        </div>
        <div className="hidden md:col-span-4 md:col-start-9 md:block">
          <div className="md:sticky md:top-[calc((100svh-var(--bottle-aside-height))/2)]">
            <FloatingBottle trigger="section" className="md:mx-auto md:w-fit">
              <BottleStill
                kind="ad"
                slug={AD_SLUG}
                alt={back.bottleAlt}
                sizes="(min-width: 48rem) 48rem, 34rem"
                className="h-[calc(var(--bottle-hero-height)*var(--bottle-aside-scale))] md:h-(--bottle-aside-height)"
              />
            </FloatingBottle>
          </div>
        </div>
      </div>
    </Section>
  );
}

/**
 * Ausgeschlossene Branchen: große, durchgestrichene Wörter (Beispiele aus excluded.ts, keine
 * vollständige Liste). Links unter dem Text ein Foto der Prüfung (Probedrucke mit Haken und Strich).
 */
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
          {/* Die Prüfung vor dem Druck: freigegeben links, abgelehnt rechts */}
          <div data-reveal className="pt-stack">
            <TiltCard className="relative overflow-hidden rounded-lg">
              <Photo image={excluded.photo} sizes="(min-width: 48rem) 40vw, 100vw" />
            </TiltCard>
          </div>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <StruckList label={excluded.label} items={excluded.items} />
          <p className="pt-stack text-lead text-text-muted">{excluded.more}</p>
        </div>
      </div>
    </Section>
  );
}
