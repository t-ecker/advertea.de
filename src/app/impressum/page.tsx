import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.imprint);

export default function ImprintPage() {
  return <PagePlaceholder heading={pages.imprint.heading} intro={pages.imprint.intro} />;
}
