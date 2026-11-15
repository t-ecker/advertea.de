import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { CartView } from "@/sections/cart/CartView";

export const metadata = toMetadata(pages.cart);

export default function CartPage() {
  return <CartView />;
}
