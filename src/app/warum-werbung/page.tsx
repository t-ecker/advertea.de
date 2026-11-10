import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.whyAds);

export default function WhyAdsPage() {
  return <PagePlaceholder heading={pages.whyAds.heading} intro={pages.whyAds.intro} />;
}
