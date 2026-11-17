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
        aside={
          // Schräg erst ab md: mobil füllt das Foto die Breite, gedreht gäbe es seitliches Scrollen
          <div className="md:rotate-[calc(var(--why-ads-photo-tilt)*1deg)]">
            <Parallax className="rounded-lg bg-photo-placeholder">
              <Photo
                image={images.whyAdsCheckout}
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
