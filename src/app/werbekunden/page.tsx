import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.advertisers);

export default function AdvertisersPage() {
  return <PagePlaceholder heading={pages.advertisers.heading} intro={pages.advertisers.intro} />;
}
