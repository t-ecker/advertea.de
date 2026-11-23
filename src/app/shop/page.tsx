import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { shop } from "@/content/shop";
import { shopItemListJsonLd } from "@/lib/jsonLd";
import { toMetadata } from "@/lib/metadata";
import { Bundles, type BundleVariant } from "@/sections/shop/Bundles";
import { Shelf } from "@/sections/shop/Shelf";
import { StoreFinder } from "@/sections/shop/StoreFinder";

export const metadata = toMetadata(pages.shop);

type ShopPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** ?v=b zeigt Variante B der Pakete (A/B-Test, kein Tracking: nur die Anzeige ändert sich) */
export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { v } = await searchParams;
  const variant: BundleVariant = v === "b" ? "b" : "a";
  return (
    <>
      <JsonLd data={shopItemListJsonLd} />
      {/* Leise Überschrift, der Riesenpreis darunter (Shelf) trägt die Seite */}
      <Section flush className="pt-page-top">
        <h1 className="text-center text-lead font-medium text-text-muted motion-safe:animate-rise">
          {shop.header.heading}
        </h1>
      </Section>
      <Shelf />
      <Bundles variant={variant} />
      <StoreFinder />
    </>
  );
}
