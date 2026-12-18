import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { TrialOffer } from "@/sections/trial/TrialOffer";
import { TrialOfferBottlesFirst } from "@/sections/trial/TrialOfferBottlesFirst";

// Nur für die Instagram-Kampagne: erreichbar über Bio, DM und Story-Links, nicht in Navigation,
// Sitemap und Suchindex
export const metadata = toMetadata(pages.trial, { noindex: true });

type TrialPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** ?v=a zeigt die Layout-Variante mit den Flaschen zuerst */
export default async function TrialPage({ searchParams }: TrialPageProps) {
  const { v } = await searchParams;
  return v === "a" ? <TrialOfferBottlesFirst /> : <TrialOffer />;
}
