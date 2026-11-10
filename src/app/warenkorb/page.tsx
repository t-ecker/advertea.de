import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.cart);

export default function CartPage() {
  return <PagePlaceholder heading={pages.cart.heading} intro={pages.cart.intro} />;
}
