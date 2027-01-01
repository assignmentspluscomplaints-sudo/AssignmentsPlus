import { FOUNDER, SITE, SITE_URL } from "@/lib/config";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { SHOPPING_PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

interface SitemapImage {
  loc: string;
  title: string;
  caption?: string;
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
  alternates?: { hreflang: string; href: string }[];
  images?: SitemapImage[];
}

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const today = new Date().toISOString().split("T")[0];

  const regionalAlternates = [
    { hreflang: "en-AU", href: `${SITE_URL}/australia/` },
    { hreflang: "en-GB", href: `${SITE_URL}/uk/` },
    { hreflang: "x-default", href: `${SITE_URL}/` },
  ];

  const entries: SitemapEntry[] = [
    // Core Hubs
    {
      loc: `${SITE_URL}/`,
      lastmod: today,
      changefreq: "daily",
      priority: "1.0",
      alternates: regionalAlternates,
      images: [
        {
          loc: `${SITE_URL}/logo.png`,
          title: `${SITE.name} Official Logo`,
          caption: "AssignmentsPlus transparent Swiss orange plus logo",
        },
        {
          loc: `${SITE_URL}/images/blog/campus.webp`,
          title: "AssignmentsPlus Australia & UK Academic Studio",
        },
      ],
    },
    {
      loc: `${SITE_URL}/australia/`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: regionalAlternates,
      images: [
        {
          loc: `${SITE_URL}/auuniversities/melbourne.webp`,
          title: "University of Melbourne formatting reference",
        },
        {
          loc: `${SITE_URL}/auuniversities/usyd.webp`,
          title: "University of Sydney formatting reference",
        },
        {
          loc: `${SITE_URL}/auuniversities/unsw.webp`,
          title: "UNSW Sydney formatting reference",
        },
        {
          loc: `${SITE_URL}/auuniversities/Monash.webp`,
          title: "Monash University formatting reference",
        },
      ],
    },
    {
      loc: `${SITE_URL}/uk/`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: regionalAlternates,
      images: [
        {
          loc: `${SITE_URL}/ukuniversities/${encodeURIComponent("University of Manchester.webp")}`,
          title: "University of Manchester formatting reference",
        },
        {
          loc: `${SITE_URL}/ukuniversities/${encodeURIComponent("University of Birmingham.webp")}`,
          title: "University of Birmingham formatting reference",
        },
        {
          loc: `${SITE_URL}/ukuniversities/${encodeURIComponent("University of Nottingham.webp")}`,
          title: "University of Nottingham formatting reference",
        },
      ],
    },
    {
      loc: `${SITE_URL}/umesh-kumar/`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.95",
      images: [
        {
          loc: FOUNDER.imageUrl,
          title: "Umesh Kumar — Founder of AssignmentsPlus & Help With My Assignments",
          caption: "Official founder portrait of Umesh Kumar (Umesh Kumar Malik), Bhiwani, Haryana, India",
        },
      ],
    },
    { loc: `${SITE_URL}/shop/`, lastmod: today, changefreq: "daily", priority: "0.95" },
    { loc: `${SITE_URL}/calculator/`, lastmod: today, changefreq: "weekly", priority: "0.92" },
    { loc: `${SITE_URL}/services/`, lastmod: today, changefreq: "weekly", priority: "0.92" },
    { loc: `${SITE_URL}/guides/`, lastmod: today, changefreq: "weekly", priority: "0.92" },
    { loc: `${SITE_URL}/contact/`, lastmod: today, changefreq: "monthly", priority: "0.88" },
    { loc: `${SITE_URL}/about/`, lastmod: today, changefreq: "monthly", priority: "0.80" },
    { loc: `${SITE_URL}/sitemap/`, lastmod: today, changefreq: "weekly", priority: "0.60" },
    { loc: `${SITE_URL}/privacy-policy/`, lastmod: today, changefreq: "yearly", priority: "0.35" },
    { loc: `${SITE_URL}/terms/`, lastmod: today, changefreq: "yearly", priority: "0.35" },
    { loc: `${SITE_URL}/refund-policy/`, lastmod: today, changefreq: "yearly", priority: "0.40" },

    // All 16 Service Desks
    ...SERVICES.map((s) => ({
      loc: `${SITE_URL}/services/${s.slug}/`,
      lastmod: today,
      changefreq: "weekly" as const,
      priority: "0.88",
    })),

    // All 12 Authored Study Guides (with image metadata!)
    ...STUDY_GUIDES.map((g) => ({
      loc: `${SITE_URL}/guides/${g.slug}/`,
      lastmod: g.updatedAt,
      changefreq: "monthly" as const,
      priority: "0.86",
      images: [
        {
          loc: `${SITE_URL}${g.image}`,
          title: g.title,
          caption: g.imageAlt,
        },
      ],
    })),

    // All 50 Google Shopping Packages (with image metadata!)
    ...SHOPPING_PRODUCTS.map((p) => ({
      loc: `${SITE_URL}/shop/${p.slug}/`,
      lastmod: today,
      changefreq: "weekly" as const,
      priority: p.category === "PPTX Presentations" ? "0.88" : "0.84",
      images: [
        {
          loc: `${SITE_URL}${p.image}`,
          title: `${p.name} (${p.sku})`,
          caption: `${p.shortDesc} — AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}`,
        },
      ],
    })),
  ];

  // Guarantee zero duplicates
  const seen = new Set<string>();
  const unique = entries.filter((e) => {
    if (seen.has(e.loc)) return false;
    seen.add(e.loc);
    return true;
  });

  const body = unique
    .map((e) => {
      const altXml = (e.alternates || [])
        .map(
          (a) =>
            `    <xhtml:link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}" />`
        )
        .join("\n");
      const imgXml = (e.images || [])
        .map(
          (im) =>
            `    <image:image>\n      <image:loc>${esc(im.loc)}</image:loc>\n      <image:title>${esc(im.title)}</image:title>${im.caption ? `\n      <image:caption>${esc(im.caption)}</image:caption>` : ""}\n    </image:image>`
        )
        .join("\n");
      return `  <url>\n    <loc>${esc(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>${altXml ? `\n${altXml}` : ""}${imgXml ? `\n${imgXml}` : ""}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
