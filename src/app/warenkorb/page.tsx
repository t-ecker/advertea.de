import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { CartView } from "@/sections/cart/CartView";

export const metadata = toMetadata(pages.cart, { noindex: true });

export default function CartPage() {
  return <CartView />;
}
