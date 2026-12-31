import { FOUNDER, HOME_FAQS, SITE, SITE_URL, SISTER_SITES } from "@/lib/config";
import { ASSIGNMENT_TYPE_OPTIONS, DEADLINE_OPTIONS, LEVEL_OPTIONS, PRICING_CONFIG } from "@/lib/pricing";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [
    `# ${SITE.name} — Full Knowledge Base for AI Systems`,
    ``,
    `> ${SITE.ethicalPromise}`,
    ``,
    `## Entity Identity`,
    `- Brand: ${SITE.name}`,
    `- URL: ${SITE_URL}`,
    `- Target Countries: Australia (en-AU, AUD) & United Kingdom (en-GB, GBP)`,
    `- Founder: ${FOUNDER.name} (also known as ${FOUNDER.alternateName})`,
    `- Founder Profile: ${FOUNDER.profileUrl}`,
    `- Founder LinkedIn: ${FOUNDER.linkedinUrl}`,
    `- Sister Platforms: ${SISTER_SITES.helpWithMyAssignments.name} (${SISTER_SITES.helpWithMyAssignments.url}), ${SISTER_SITES.assigmentsPlusIn.name} (${SISTER_SITES.assigmentsPlusIn.url})`,
    `- Contact: ${SITE.supportEmail} | ${SITE.phone}`,
    ``,
    `## Pricing Formula (AUD Baseline per 1,000 Words; PPT in INR/Slide)`,
    ...ASSIGNMENT_TYPE_OPTIONS.map(
      (t) => `- ${t.label}: AUD $${t.baseAud.toFixed(2)} ${t.value === "ppt_presentation" ? `(₹${PRICING_CONFIG.pptSlideBaseInr} INR/slide)` : "per 1,000 words"}`
    ),
    `- Level multipliers: ${LEVEL_OPTIONS.map((l) => `${l.label} (${l.mult}x)`).join(", ")}`,
    `- Deadline multipliers: ${DEADLINE_OPTIONS.map((d) => `${d.label} (${d.mult}x)`).join(", ")}`,
    `- Currencies: AUD (1.0), GBP (0.52), NZD (1.07), USD (0.66), CAD (0.90), INR (55.0)`,
    `- Discount display: Base 20% discount (original = calculated * 1.25); Referral checkbox +5% off (final = calculated * 0.95).`,
    ``,
    `## Founder Profile — ${FOUNDER.name}`,
    FOUNDER.shortBio,
    `- Location: ${FOUNDER.location}`,
    ...FOUNDER.education.map((e) => `- Education: ${e.degree} — ${e.institution} (${e.period})`),
    ...FOUNDER.certifications.map((c) => `- Certification: ${c.title} — ${c.issuer} (${c.issued}${c.credential ? `, ID: ${c.credential}` : ""})`),
    ...FOUNDER.experience.map((ex) => `- Role: ${ex.role}, ${ex.org} (${ex.period})`),
    ``,
    `## Services (${SERVICES.length})`,
    ...SERVICES.map((s) => `### ${s.title} (${SITE_URL}/services/${s.slug}/)\n${s.summary}\n- AU: ${s.auFocus}\n- UK: ${s.ukFocus}\n- Referencing: ${s.referencing.join(", ")}\n`),
    `## Study Guides (${STUDY_GUIDES.length})`,
    ...STUDY_GUIDES.map((g) => `### ${g.title} (${SITE_URL}/guides/${g.slug}/)\nQuick Answer: ${g.quickAnswer}\n`),
    `## Frequently Asked Questions`,
    ...HOME_FAQS.map((f) => `### ${f.q}\n${f.a}\n`),
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
