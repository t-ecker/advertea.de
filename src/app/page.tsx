import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: pages.home.title },
  description: pages.home.description,
};

export default function HomePage() {
  return <PagePlaceholder heading={pages.home.heading} intro={pages.home.intro} />;
}
