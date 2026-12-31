import { SITE, SITE_URL } from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const items = STUDY_GUIDES.map(
    (g) => `    <item>
      <title>${esc(g.title)}</title>
      <link>${SITE_URL}/guides/${g.slug}/</link>
      <guid isPermaLink="true">${SITE_URL}/guides/${g.slug}/</guid>
      <pubDate>${new Date(g.publishedAt).toUTCString()}</pubDate>
      <description>${esc(g.excerpt)}</description>
      <category>${esc(g.category)}</category>
    </item>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)} — AU &amp; UK Study Guides</title>
    <link>${SITE_URL}/guides/</link>
    <description>${esc(SITE.description)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
