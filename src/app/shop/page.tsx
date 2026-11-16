import { PageHeader } from "@/components/ui/PageHeader";
import { pages } from "@/content/pages";
import { shop } from "@/content/shop";
import { toMetadata } from "@/lib/metadata";
import { Bundles } from "@/sections/shop/Bundles";
import { Shelf } from "@/sections/shop/Shelf";
import { StoreFinder } from "@/sections/shop/StoreFinder";

export const metadata = toMetadata(pages.shop);

export default function ShopPage() {
  return (
    <>
      <PageHeader heading={shop.header.heading} lead={shop.header.lead} />
      <Shelf />
      <Bundles />
      <StoreFinder />
    </>
  );
}
