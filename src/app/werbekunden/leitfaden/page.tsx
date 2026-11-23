import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.guide, { noindex: true });

export default function GuidePage() {
  return <PagePlaceholder heading={pages.guide.heading} intro={pages.guide.intro} />;
}
