import { PageHeader } from "@/components/ui/PageHeader";
import { about } from "@/content/about";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { Mission, Values, Vision } from "@/sections/about/AboutSections";
import { TryClosing } from "@/sections/shared/TryClosing";

export const metadata = toMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <PageHeader heading={about.header.heading} lead={about.header.lead} />
      <Vision />
      <Mission />
      <Values />
      <TryClosing />
    </>
  );
}
