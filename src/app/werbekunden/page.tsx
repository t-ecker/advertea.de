import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { adFormats, advertisers } from "@/content/advertisers";
import { pages } from "@/content/pages";
import { adServiceJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { toMetadata } from "@/lib/metadata";
import { Comparison } from "@/sections/advertisers/Comparison";
import { Formats } from "@/sections/advertisers/Formats";
import { Model } from "@/sections/advertisers/Model";
import { AdvertisersFaq, Closing, Process } from "@/sections/advertisers/Process";
import { Reach } from "@/sections/advertisers/Reach";
import { References } from "@/sections/advertisers/References";

export const metadata = toMetadata(pages.advertisers);

const { header } = advertisers;

export default function AdvertisersPage() {
  return (
    <>
      <JsonLd data={adServiceJsonLd(adFormats)} />
      <JsonLd data={faqJsonLd(advertisers.faq.items)} />
      <PageHeader
        heading={header.heading}
        lead={header.lead}
        asideFit
        aside={
          // Desktop: so hoch wie Headline und Lead, schräg erst ab md (mobil gäbe es seitliches Scrollen)
          <div className="md:absolute md:inset-0 md:rotate-[calc(var(--advertisers-photo-tilt)*1deg)]">
            <Parallax className="aspect-4/3 rounded-lg bg-photo-placeholder md:aspect-auto md:h-full">
              <Photo image={header.photo} fill sizes="(min-width: 48rem) 40vw, 100vw" priority />
            </Parallax>
          </div>
        }
      >
        <Button href={header.cta.href}>
          {header.cta.label}
          <ArrowIcon />
        </Button>
      </PageHeader>
      {/* Erst „warum die Flasche“ (Fotos, ohne Gelb), dann Preis und Formate mit der Etikettfarbe */}
      <Reach />
      <Model />
      <Formats />
      <Comparison />
      {/* Der Beleg (Marken, Case nochmal.) folgt direkt auf den Preis */}
      <References />
      <Process />
      <AdvertisersFaq />
      <Closing />
    </>
  );
}
