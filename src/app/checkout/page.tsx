import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.checkout);

export default function CheckoutPage() {
  return <PagePlaceholder heading={pages.checkout.heading} intro={pages.checkout.intro} />;
}
