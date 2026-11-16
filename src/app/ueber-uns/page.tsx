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
          <Parallax className="rounded-lg bg-photo-placeholder">
            <Photo image={about.header.photo} sizes="(min-width: 48rem) 40vw, 100vw" priority />
          </Parallax>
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
