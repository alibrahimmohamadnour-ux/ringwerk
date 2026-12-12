// sitemap.xml – wird beim Build als statische Datei erzeugt (ohne Zusatzpaket)
import type { APIRoute } from "astro";
import { pages } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://ringwerk.vercel.app");
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
