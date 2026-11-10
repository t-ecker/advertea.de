import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.references);

export default function ReferencesPage() {
  return <PagePlaceholder heading={pages.references.heading} intro={pages.references.intro} />;
}
