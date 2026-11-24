// IndexNow (docs/seo-geo-plan.md 4.2): meldet alle URLs aus der Live-Sitemap an Bing und andere
// IndexNow-Suchmaschinen. Läuft nach jedem Production-Deploy (.github/workflows/indexnow.yml)
// oder von Hand: npm run indexnow
//
// Der Schlüssel ist öffentlich (liegt als public/<key>.txt auf der Seite), kein Geheimnis.

import { readdirSync } from "node:fs";

const SITE = "https://advertea.de";

const keyFile = readdirSync(new URL("../public/", import.meta.url)).find((name) =>
  /^[0-9a-f]{32}\.txt$/.test(name),
);
if (!keyFile) throw new Error("IndexNow-Schlüsseldatei fehlt in public/");
const key = keyFile.replace(".txt", "");

const sitemap = await fetch(`${SITE}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`Sitemap nicht erreichbar: ${res.status}`);
  return res.text();
});
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key,
    keyLocation: `${SITE}/${keyFile}`,
    urlList,
  }),
});

// 200 = angenommen, 202 = angenommen, Schlüssel wird noch geprüft
console.log(`IndexNow: ${res.status} für ${urlList.length} URLs`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
