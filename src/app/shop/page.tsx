import { Section } from "@/components/ui/Section";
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
      {/* Leise Überschrift, der Riesenpreis darunter (Shelf) trägt die Seite */}
      <Section flush className="pt-page-top">
        <h1 className="text-center text-lead font-medium text-text-muted motion-safe:animate-rise">
          {shop.header.heading}
        </h1>
      </Section>
      <Shelf />
      <Bundles />
      <StoreFinder />
    </>
  );
}
