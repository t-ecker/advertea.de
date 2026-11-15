import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { imprint } from "@/content/legal";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.imprint);

export default function Page() {
  return (
    <>
      <PageHeader heading={imprint.heading} lead={imprint.lead} />
      <Section flush className="pb-section">
        <Prose blocks={imprint.blocks} />
      </Section>
    </>
  );
}
