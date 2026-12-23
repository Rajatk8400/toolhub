import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sitemap from "../app/sitemap";
import { CANONICAL_SITE_ORIGIN } from "../lib/config/site";

// Use the same entries as the Next.js route. Never shadow it with public/sitemap.xml.
process.env.NEXT_PUBLIC_SITE_URL = CANONICAL_SITE_ORIGIN;
const allEntries = sitemap();
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function buildXml(entries: ReturnType<typeof sitemap>): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const entry of entries) {
    xml += `  <url>\n`;
    xml += `    <loc>${entry.url.replaceAll("&", "&amp;")}</loc>\n`;
    if (entry.lastModified) {
      const dateStr =
        entry.lastModified instanceof Date
          ? entry.lastModified.toISOString()
          : entry.lastModified;
      xml += `    <lastmod>${dateStr}</lastmod>\n`;
    }
    if (entry.changeFrequency) {
      xml += `    <changefreq>${entry.changeFrequency}</changefreq>\n`;
    }
    if (entry.priority !== undefined) {
      xml += `    <priority>${entry.priority}</priority>\n`;
    }
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;
  return xml;
}

const sitemapXml = buildXml(allEntries);

// 1. Write to root directory
const rootSitemapPath = path.join(rootDir, "sitemap.xml");
fs.writeFileSync(rootSitemapPath, sitemapXml, "utf-8");
console.log(`Generated sitemap in root folder: ${rootSitemapPath} (${allEntries.length} URLs)`);
