import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ColdBrew } from "@/sections/home/ColdBrew";
import { Community } from "@/sections/home/Community";
import { Faq } from "@/sections/home/Faq";
import { Flavors } from "@/sections/home/Flavors";
import { Hero } from "@/sections/home/Hero";
import { HomeScroll } from "@/sections/home/HomeScroll";
import { Sustainability } from "@/sections/home/Sustainability";
import { WhyAds } from "@/sections/home/WhyAds";

export const metadata: Metadata = {
  title: { absolute: pages.home.title },
  description: pages.home.description,
};

export default function HomePage() {
  return (
    <>
      <HomeScroll>
        <Hero />
        <WhyAds />
        <Flavors />
        <ColdBrew />
        <Sustainability />
      </HomeScroll>
      <Community />
      <Faq />
    </>
  );
}
