import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.privacy);

export default function PrivacyPage() {
  return <PagePlaceholder heading={pages.privacy.heading} intro={pages.privacy.intro} />;
}
