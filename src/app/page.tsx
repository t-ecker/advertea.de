import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";
import { pages } from "@/content/pages";
import { Faq } from "@/sections/home/Faq";
import { Flavors } from "@/sections/home/Flavors";
import { Hero } from "@/sections/home/Hero";
import { HomeScroll } from "@/sections/home/HomeScroll";
import { Ingredients } from "@/sections/home/Ingredients";
import { Sustainability } from "@/sections/home/Sustainability";
import { WhyAds } from "@/sections/home/WhyAds";

export const metadata: Metadata = {
  title: { absolute: pages.home.title },
  description: pages.home.description,
};

export default function HomePage() {
  return (
    <>
      <HomeScroll backdrop={<Photo image={home.hero.image} fill priority />}>
        <Hero />
        <WhyAds />
        <Flavors />
        <Ingredients />
        <Sustainability />
      </HomeScroll>
      <Faq />
    </>
  );
}
