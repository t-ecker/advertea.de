import { PageHeader } from "@/components/ui/PageHeader";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/content/images";
import { pages } from "@/content/pages";
import { whyAdsPage } from "@/content/whyAds";
import { toMetadata } from "@/lib/metadata";
import { PriceStory } from "@/sections/whyAds/PriceStory";
import { BackSide, Excluded } from "@/sections/whyAds/WhyAdsSections";
import { TryClosing } from "@/sections/shared/TryClosing";

export const metadata = toMetadata(pages.whyAds);

export default function WhyAdsPage() {
  return (
    <>
      <PageHeader
        heading={whyAdsPage.header.heading}
        lead={whyAdsPage.header.lead}
        size="display"
        asideFit
        aside={
          // Desktop: so hoch wie Headline und Lead (Flasche und Bon liegen in der Bildmitte),
          // schräg erst ab md (mobil gäbe es seitliches Scrollen)
          <div className="md:absolute md:inset-0 md:rotate-[calc(var(--why-ads-photo-tilt)*1deg)]">
            <Parallax className="aspect-4/3 rounded-lg bg-photo-placeholder md:aspect-auto md:h-full">
              <Photo
                image={images.whyAdsCheckout}
                fill
                sizes="(min-width: 48rem) 40vw, 100vw"
                priority
              />
            </Parallax>
          </div>
        }
      />
      <PriceStory />
      <BackSide />
      <Excluded />
      <TryClosing />
    </>
  );
}
