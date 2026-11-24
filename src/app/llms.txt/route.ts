import { flavors } from "@/content/flavors";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

// llms.txt (llmstxt.org): Kurzüberblick für KI-Systeme, docs/seo-geo-plan.md 4.2.
// Alle Texte kommen aus src/content, damit nichts von der Website abweicht.

export const dynamic = "force-static";

const link = (title: string, path: string, description: string) =>
  `- [${title}](${site.url}${path === "/" ? "" : path}): ${description}`;

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.defaultDescription}`,
    "",
    pages.home.description,
    "",
    "## Seiten",
    "",
    ...[pages.home, pages.shop, pages.whyAds, pages.advertisers, pages.booking, pages.about].map(
      (page) => link(page.title, page.path, page.description),
    ),
    "",
    `## ${pages.shop.heading}`,
    "",
    ...flavors.map((flavor) =>
      link(flavor.name, `${pages.shop.path}/${flavor.slug}`, flavor.description),
    ),
    "",
    "## Optional",
    "",
    ...[pages.imprint, pages.privacy, pages.terms].map((page) =>
      link(page.title, page.path, page.description),
    ),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
