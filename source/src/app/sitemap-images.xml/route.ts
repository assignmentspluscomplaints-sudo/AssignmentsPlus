import { FOUNDER, SITE, SITE_URL } from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";
import { SHOPPING_PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const AU_UNIS = [
  "melbourne.png", "usyd.png", "unsw.png", "Monash.png",
  "uq.png", "anu.png", "uwa.png", "adelaide.png",
  "uts.png", "rmit.png", "deakin.png", "curtin.png",
];

const UK_UNIS = [
  "University of Manchester.png", "University of Birmingham.png",
  "University of Nottingham.png", "University of Leicester.png",
  "University of Greenwich.png", "University of Westminster.png",
  "University of Hertfordshire.png", "University of East London.png",
  "Coventry University.png", "De Montfort University.png",
  "Northumbria University.png", "Middlesex University.png",
];

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <image:image>
      <image:loc>${SITE_URL}/logo.png</image:loc>
      <image:title>${esc(SITE.name)} Official Backgroundless Logo</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/images/blog/campus.webp</image:loc>
      <image:title>AssignmentsPlus Australia and UK Academic Support Studio</image:title>
    </image:image>
  </url>
  <url>
    <loc>${SITE_URL}/umesh-kumar/</loc>
    <image:image>
      <image:loc>${FOUNDER.imageUrl}</image:loc>
      <image:title>Umesh Kumar Official Founder Portrait</image:title>
      <image:caption>Umesh Kumar — Founder of AssignmentsPlus and Help With My Assignments</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${SITE_URL}/australia/</loc>
${AU_UNIS.map((f) => `    <image:image><image:loc>${SITE_URL}/auuniversities/${encodeURIComponent(f)}</image:loc><image:title>${esc(f.replace(".png", ""))} formatting reference</image:title></image:image>`).join("\n")}
  </url>
  <url>
    <loc>${SITE_URL}/uk/</loc>
${UK_UNIS.map((f) => `    <image:image><image:loc>${SITE_URL}/ukuniversities/${encodeURIComponent(f)}</image:loc><image:title>${esc(f.replace(".png", ""))} formatting reference</image:title></image:image>`).join("\n")}
  </url>
${STUDY_GUIDES.map((g) => `  <url><loc>${SITE_URL}/guides/${g.slug}/</loc><image:image><image:loc>${SITE_URL}${g.image}</image:loc><image:title>${esc(g.title)}</image:title><image:caption>${esc(g.imageAlt)}</image:caption></image:image></url>`).join("\n")}
${SHOPPING_PRODUCTS.map((p) => `  <url><loc>${SITE_URL}/shop/${p.slug}/</loc><image:image><image:loc>${SITE_URL}${p.image}</image:loc><image:title>${esc(p.name)}</image:title></image:image></url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
