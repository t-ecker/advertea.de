import { PageHeader } from "@/components/ui/PageHeader";
import { about } from "@/content/about";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { AboutClosing, Mission, Team, Values, Vision } from "@/sections/about/AboutSections";

export const metadata = toMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <PageHeader heading={about.header.heading} lead={about.header.lead} />
      <Vision />
      <Mission />
      <Values />
      <Team />
      <AboutClosing />
    </>
  );
}
