"use client";

import { BottleTrio } from "@/components/ui/BottleTrio";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { MaskedLines, rise, riseIndex } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { trial } from "@/content/shop";
import { cn } from "@/lib/cn";
import { useTrialOffer } from "./useTrialOffer";

/**
 * Layout-Variante des Probierpakets (/probieren?v=a): Flaschen links (mobil oben), Text rechts,
 * der Preis steht als Textzeile unter dem Button. Inhalte, Bausteine und Bestellablauf wie in
 * TrialOffer.
 */
export function TrialOfferBottlesFirst() {
  const offer = useTrialOffer();
  if (!offer) return null;

  return (
    // overflow-x-clip: Die schwebenden, geneigten Flaschen ragen mobil sonst minimal hinaus
    <Section flush className="overflow-x-clip pt-page-top pb-section">
      <div className="grid items-center gap-section md:grid-cols-12 md:gap-x-gutter">
        <BottleTrio className="md:col-span-5" />
        <div className="flex flex-col items-start gap-stack md:col-span-7">
          <Heading level={1}>
            <MaskedLines lines={trial.heading} />
          </Heading>
          <p className={cn("max-w-lead text-lead text-text-muted", rise)} style={riseIndex(4)}>
            {trial.lead}
          </p>
          <div className={cn("flex flex-col items-start gap-3", rise)} style={riseIndex(5)}>
            <Button onClick={offer.order} disabled={!offer.ready}>
              {trial.cta}
              <ArrowIcon />
            </Button>
            <p className="text-small text-text-muted">{trial.code}</p>
          </div>
          <p className={cn("text-small text-text-muted", rise)} style={riseIndex(6)}>
            {offer.price} {offer.meta}
          </p>
        </div>
      </div>
    </Section>
  );
}
