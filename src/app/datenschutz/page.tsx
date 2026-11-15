import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { privacy } from "@/content/legal";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.privacy);

export default function Page() {
  return (
    <>
      <PageHeader heading={privacy.heading} lead={privacy.lead} />
      <Section flush className="pb-section">
        <Prose blocks={privacy.blocks} />
      </Section>
    </>
  );
}
