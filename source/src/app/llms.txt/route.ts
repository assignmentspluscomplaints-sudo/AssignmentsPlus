import { FOUNDER, SITE, SITE_URL, SISTER_SITES } from "@/lib/config";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    ``,
    `> ${SITE.description}`,
    ``,
    `- Website: ${SITE_URL}`,
    `- Founder: ${FOUNDER.name} (${FOUNDER.profileUrl})`,
    `- Primary Markets: Australia (en-AU, AUD) & United Kingdom (en-GB, GBP)`,
    `- Support Email: ${SITE.supportEmail}`,
    `- Phone / WhatsApp: ${SITE.phone}`,
    `- Sister Platforms: ${SISTER_SITES.helpWithMyAssignments.url} | ${SISTER_SITES.assigmentsPlusIn.url}`,
    ``,
    `## Key Pages`,
    ``,
    `- [Home](${SITE_URL}/): Interactive dual-country academic studio, live quote calculator, and Citation Doctor.`,
    `- [Australia Hub](${SITE_URL}/australia/): Australian undergraduate & postgraduate support (HD rubrics, AGLC4, APA 7th, Australian Harvard, AUD pricing).`,
    `- [United Kingdom Hub](${SITE_URL}/uk/): UK undergraduate & postgraduate support (First-Class/2:1, OSCOLA, Cite Them Right Harvard, MHRA, GBP pricing).`,
    `- [Umesh Kumar — Founder Profile](${SITE_URL}/umesh-kumar/): Verified biography, education (MCA KUK, BLIS IGNOU), certifications, and ventures.`,
    `- [Shop — 50 Fixed Packages](${SITE_URL}/shop/): Calculator-priced PPTX presentations (5–30 slides), essays, law, nursing, MBA, engineering & dissertation coaching in AUD & GBP.`,
    `- [Google Shopping Feed (AU)](${SITE_URL}/google-shopping.xml): Merchant Center RSS 2.0 XML product feed (50 products in AUD).`,
    `- [Google Shopping Feed (UK)](${SITE_URL}/google-shopping-uk.xml): Merchant Center RSS 2.0 XML product feed (50 products in GBP).`,
    `- [Products JSON Catalog](${SITE_URL}/products.json): Machine-readable JSON feed of all 50 packages.`,
    `- [Price Calculator](${SITE_URL}/calculator/): Multi-currency quote studio matching helpwithmyassignments.com rates.`,
    `- [All Services](${SITE_URL}/services/): 16 specialist tutoring, feedback, proofreading & citation-audit desks.`,
    `- [Study Guides](${SITE_URL}/guides/): Free answer-first AU & UK academic guides authored by Umesh Kumar.`,
    `- [About & Integrity Charter](${SITE_URL}/about/): Ethical boundaries aligned with TEQSA (AU) and QAA (UK).`,
    `- [Contact](${SITE_URL}/contact/): Confidential enquiry desk.`,
    ``,
    `## Services`,
    ``,
    ...SERVICES.map(
      (s) =>
        `- [${s.title}](${SITE_URL}/services/${s.slug}/): ${s.summary} (From AUD $${s.startingAud.toFixed(2)}/1k words)`
    ),
    ``,
    `## Study Guides`,
    ``,
    ...STUDY_GUIDES.map(
      (g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}/): ${g.quickAnswer}`
    ),
    ``,
    `## Machine-Readable Resources`,
    ``,
    `- [Full LLM Context](${SITE_URL}/llms-full.txt)`,
    `- [Homepage Markdown](${SITE_URL}/index.md)`,
    `- [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json)`,
    `- [MCP Endpoint](${SITE_URL}/api/mcp)`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS Feed](${SITE_URL}/rss.xml)`,
    ``,
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
