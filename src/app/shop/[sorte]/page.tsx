import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { flavors, getFlavor } from "@/content/flavors";
import { pages, productMeta } from "@/content/pages";
import { site } from "@/content/site";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonLd";
import { formatPrice } from "@/lib/format";
import { toMetadata } from "@/lib/metadata";
import { ProductDetail } from "@/sections/product/ProductDetail";

type Props = { params: Promise<{ sorte: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flavors.map((flavor) => ({ sorte: flavor.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sorte } = await params;
  const flavor = getFlavor(sorte);
  return toMetadata({
    path: `${pages.shop.path}/${sorte}`,
    title: flavor ? productMeta.title(flavor.name, formatPrice(flavor.price)) : pages.product.title,
    description: flavor
      ? productMeta.description(flavor.name, flavor.taste, flavor.volume, formatPrice(flavor.price))
      : pages.product.description,
  });
}

export default async function ProductPage({ params }: Props) {
  const { sorte } = await params;
  const flavor = getFlavor(sorte);
  if (!flavor) notFound();

  const path = `${pages.shop.path}/${flavor.slug}`;
  return (
    <>
      <JsonLd
        data={[
          productJsonLd(flavor),
          breadcrumbJsonLd([
            { name: site.name, path: pages.home.path },
            { name: pages.shop.heading, path: pages.shop.path },
            { name: flavor.name, path },
          ]),
        ]}
      />
      <ProductDetail flavor={flavor} />
    </>
  );
}
