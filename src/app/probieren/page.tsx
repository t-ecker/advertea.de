import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { TrialOffer } from "@/sections/trial/TrialOffer";

// Nur für die Instagram-Kampagne: erreichbar über Bio, DM und Story-Links, nicht in Navigation,
// Sitemap und Suchindex
export const metadata = toMetadata(pages.trial, { noindex: true });

export default function TrialPage() {
  return <TrialOffer />;
}
