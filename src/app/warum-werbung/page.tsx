import { PageHeader } from "@/components/ui/PageHeader";
import { pages } from "@/content/pages";
import { whyAdsPage } from "@/content/whyAds";
import { toMetadata } from "@/lib/metadata";
import { PriceStory } from "@/sections/whyAds/PriceStory";
import { BackSide, Excluded, WhyAdsClosing } from "@/sections/whyAds/WhyAdsSections";

export const metadata = toMetadata(pages.whyAds);

export default function WhyAdsPage() {
  return (
    <>
      <PageHeader
        heading={whyAdsPage.header.heading}
        lead={whyAdsPage.header.lead}
        size="display"
      />
      <PriceStory />
      <BackSide />
      <Excluded />
      <WhyAdsClosing />
    </>
  );
}
