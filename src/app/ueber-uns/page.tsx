import { PageHeader } from "@/components/ui/PageHeader";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { about } from "@/content/about";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { Company, Mission, Values, Vision } from "@/sections/about/AboutSections";
import { TryClosing } from "@/sections/shared/TryClosing";

export const metadata = toMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        heading={about.header.heading}
        lead={about.header.lead}
        aside={
          // Schräg erst ab md: mobil füllt das Foto die Breite, gedreht gäbe es seitliches Scrollen
          <div className="md:rotate-[calc(var(--about-photo-tilt)*1deg)]">
            <Parallax className="rounded-lg bg-photo-placeholder">
              <Photo image={about.header.photo} sizes="(min-width: 48rem) 40vw, 100vw" priority />
            </Parallax>
          </div>
        }
      />
      <Vision />
      <Mission />
      <Values />
      <Company />
      <TryClosing />
    </>
  );
}
