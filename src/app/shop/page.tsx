import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.shop);

export default function ShopPage() {
  return <PagePlaceholder heading={pages.shop.heading} intro={pages.shop.intro} />;
}
