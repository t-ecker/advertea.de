import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { advertisers } from "@/content/advertisers";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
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
      <PageHeader
        heading={header.heading}
        lead={header.lead}
        aside={
          // Schräg erst ab md: mobil füllt das Foto die Breite, gedreht gäbe es seitliches Scrollen
          <div className="md:rotate-[calc(var(--advertisers-photo-tilt)*1deg)]">
            <Parallax className="rounded-lg bg-photo-placeholder">
              <Photo image={header.photo} sizes="(min-width: 48rem) 40vw, 100vw" priority />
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
      <Process />
      <AdvertisersFaq />
      <References />
      <Closing />
    </>
  );
}
