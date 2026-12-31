import { FOUNDER, HOME_FAQS, SITE, SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export async function GET() {
  const md = `# ${SITE.name}

> ${SITE.description}

- **Australia Hub:** ${SITE_URL}/australia/ (AUD, HD rubrics, AGLC4, APA 7th, Australian Harvard)
- **UK Hub:** ${SITE_URL}/uk/ (GBP, First-Class/2:1, OSCOLA, Cite Them Right Harvard, MHRA)
- **Calculator:** ${SITE_URL}/calculator/
- **Founder:** [${FOUNDER.name}](${FOUNDER.profileUrl})
- **Guides:** ${SITE_URL}/guides/
- **Contact:** ${SITE_URL}/contact/

## Frequently Asked Questions

${HOME_FAQS.map((f) => `### ${f.q}\n\n${f.a}\n`).join("\n")}
`;

  return new Response(md, {
    status: 200,
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
