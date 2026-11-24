import { JsonLd } from "@/components/JsonLd";
import { pages } from "@/content/pages";
import { websiteJsonLd } from "@/lib/jsonLd";
import { HomeCanonical, toMetadata } from "@/lib/metadata";
import { Community } from "@/sections/home/Community";
import { Faq } from "@/sections/home/Faq";
import { Flavors } from "@/sections/home/Flavors";
import { Hero } from "@/sections/home/Hero";
import { HomeScroll } from "@/sections/home/HomeScroll";
import { Sustainability } from "@/sections/home/Sustainability";
import { WhyAds } from "@/sections/home/WhyAds";

export const metadata = toMetadata(pages.home, { absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <HomeCanonical />
      <JsonLd data={websiteJsonLd} />
      <HomeScroll>
        <Hero />
        <WhyAds />
        <Flavors />
        <Sustainability />
      </HomeScroll>
      <Community />
      <Faq />
    </>
  );
}
