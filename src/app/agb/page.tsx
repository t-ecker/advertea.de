import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { terms } from "@/content/legal";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.terms);

export default function Page() {
  return (
    <>
      <PageHeader heading={terms.heading} lead={terms.lead} />
      <Section flush className="pb-section">
        <Prose blocks={terms.blocks} />
      </Section>
    </>
  );
}
