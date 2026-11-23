import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { CheckoutFlow } from "@/sections/checkout/CheckoutFlow";

export const metadata = toMetadata(pages.checkout, { noindex: true });

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
