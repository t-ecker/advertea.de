import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.about);

export default function AboutPage() {
  return <PagePlaceholder heading={pages.about.heading} intro={pages.about.intro} />;
}
