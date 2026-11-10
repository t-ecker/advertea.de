import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { flavors, getFlavor } from "@/content/flavors";
import { pages } from "@/content/pages";

type Props = { params: Promise<{ sorte: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flavors.map((flavor) => ({ sorte: flavor.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sorte } = await params;
  const flavor = getFlavor(sorte);
  return {
    title: flavor?.name ?? pages.product.title,
    description: flavor?.description ?? pages.product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { sorte } = await params;
  const flavor = getFlavor(sorte);
  if (!flavor) notFound();

  return <PagePlaceholder heading={flavor.name} intro={pages.product.intro} />;
}
