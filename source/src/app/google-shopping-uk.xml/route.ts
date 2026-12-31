import { SITE, SITE_URL } from "@/lib/config";
import { SHOPPING_PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const items = SHOPPING_PRODUCTS.map(
    (p) => `    <item>
      <g:id>${esc(p.sku)}-UK</g:id>
      <g:title>${esc(p.name)}</g:title>
      <g:description>${esc(p.longDesc)}</g:description>
      <g:link>${SITE_URL}/shop/${p.slug}/</g:link>
      <g:image_link>${SITE_URL}${p.image}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${p.originalPriceGbp.toFixed(2)} GBP</g:price>
      <g:sale_price>${p.priceGbp.toFixed(2)} GBP</g:sale_price>
      <g:brand>${esc(SITE.name)}</g:brand>
      <g:mpn>${esc(p.sku)}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>784</g:google_product_category>
      <g:product_type>${esc(`Academic Support & Tutoring > ${p.category}`)}</g:product_type>
      <g:custom_label_0>${esc(p.category)}</g:custom_label_0>
      <g:custom_label_1>${esc(p.deadlineLabel)}</g:custom_label_1>
      <g:custom_label_2>${esc(p.levelLabel)}</g:custom_label_2>
      <g:shipping>
        <g:country>GB</g:country>
        <g:service>Digital Delivery</g:service>
        <g:price>0.00 GBP</g:price>
      </g:shipping>
    </item>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(SITE.name)} — Google Shopping Product Feed (United Kingdom · GBP)</title>
    <link>${SITE_URL}/shop/</link>
    <description>50 calculator-priced ethical academic tutoring, PPTX coaching, essay feedback, proofreading &amp; dissertation review packages in GBP.</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
