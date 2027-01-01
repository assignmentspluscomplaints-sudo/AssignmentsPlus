import type { Metadata } from "next";
import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import { FaqAccordion } from "@/components/HomeInteractive";
import {
  SITE,
  SITE_URL,
  SISTER_SITES,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
} from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/australia/`;

export const metadata: Metadata = {
  title: {
    absolute: "Assignment Help Australia — Feedback | AssignmentsPlus",
  },
  description:
    "Ethical undergraduate assignment help, HD essay feedback, proofreading & AGLC4, APA 7th & AU Harvard coaching in Sydney, Melbourne & Brisbane (AUD).",
  keywords: [
    "assignment help Australia",
    "undergraduate assignment help Australia",
    "university assignment support Australia",
    "High Distinction essay feedback",
    "HD rubric breakdown Australia",
    "essay proofreading Australia",
    "academic writing support Australia",
    "university tutoring Sydney Melbourne",
    "AGLC4 referencing help",
    "APA 7th referencing help Australia",
    "Australian Harvard referencing",
    "nursing assignment feedback Australia",
    "law IRAC assignment help Australia",
    "honours thesis editing Australia",
    "TAFE coursework support",
    "TEQSA ethical academic support",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-AU": PAGE_URL,
      "en-GB": `${SITE_URL}/uk/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Assignment Help Australia — Essay Feedback & Tutoring | AssignmentsPlus",
    description:
      "Live AUD calculator, High Distinction (HD) rubric coaching, AGLC4/APA 7th/Australian Harvard checks, and 24/7 AEST/AEDT/AWST support for Australian undergraduates.",
    url: PAGE_URL,
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus Australia — Undergraduate assignment feedback and tutoring",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assignment Help Australia | AssignmentsPlus",
    description:
      "Ethical undergraduate essay feedback, proofreading & AGLC4 / APA 7th / AU Harvard coaching in AUD.",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
  other: {
    "geo.region": "AU",
    "geo.placename": "Australia",
  },
};

const AU_FAQS = [
  {
    q: "Do you cover Australian referencing styles like AGLC4 and Australian Harvard?",
    a: "Yes. Every draft feedback and proofreading booking in Australia covers AGLC4 (law), APA 7th (nursing, psychology, education, business), Australian Harvard, Chicago, and Vancouver — with strict Australian English spelling.",
  },
  {
    q: "How does AssignmentsPlus align with TEQSA academic integrity guidelines?",
    a: "We deliver 1-on-1 tutoring, rubric decoding, margin feedback, proofreading, and citation audits. We never complete or submit assessed work on your behalf — you retain 100% authorship.",
  },
  {
    q: "What is the difference between Credit, Distinction, and High Distinction in Australia?",
    a: "Most Australian universities score Pass (50–64%), Credit (65–74%), Distinction (75–84%), and High Distinction (80%+ or 85%+ depending on institution). Moving from Credit to HD requires critical synthesis, precise peer-reviewed evidence, counter-arguments, and flawless AGLC4/APA 7th/Harvard referencing — the exact levers our draft feedback targets.",
  },
  {
    q: "What are the starting rates in AUD?",
    a: "Coursework support starts at AUD $16.50 per 1,000 words on a 14-day undergraduate baseline, essays from AUD $18.15, law from AUD $24.00, and dissertations from AUD $30.25. Presentations use a ₹120 INR base per slide converted to AUD.",
  },
  {
    q: "Which Australian time zones and cities do you support?",
    a: "24/7 coverage across AEST, AEDT, ACST, and AWST — supporting students in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, and Hobart.",
  },
];

const AU_GRADE_BANDS = [
  {
    band: "High Distinction (HD)",
    range: "80–100%*",
    expectation: "Original synthesis of peer-reviewed literature, sharp thesis, nuanced critique, zero referencing drift.",
    focus: "Rubric edge audit, counter-argument stress test & final Australian English polish.",
  },
  {
    band: "Distinction (D)",
    range: "70–79%*",
    expectation: "Strong analytical structure with well-chosen evidence and consistent discipline terminology.",
    focus: "Upgrading descriptive paragraphs into critical evaluation to push into HD.",
  },
  {
    band: "Credit (C)",
    range: "60–69%*",
    expectation: "Accurate lecture summary and sound structure, but limited evaluation or uneven citation formatting.",
    focus: "Paragraph-level PEEL/TEEL coaching + AGLC4 / APA 7th / AU Harvard footnote check.",
  },
  {
    band: "Pass (P)",
    range: "50–59%*",
    expectation: "Meets baseline prompt requirements with heavy reliance on textbook descriptions.",
    focus: "Brief decode, word-budget outline & source search strategy for rapid WAM recovery.",
  },
];

const AU_LOGOS = [
  { file: "melbourne.webp", w: 160, h: 160 },
  { file: "usyd.webp", w: 176, h: 160 },
  { file: "unsw.webp", w: 160, h: 160 },
  { file: "Monash.webp", w: 320, h: 128 },
  { file: "uq.webp", w: 160, h: 160 },
  { file: "anu.webp", w: 320, h: 138 },
  { file: "uwa.webp", w: 160, h: 160 },
  { file: "adelaide.webp", w: 320, h: 87 },
  { file: "uts.webp", w: 308, h: 160 },
  { file: "rmit.webp", w: 160, h: 160 },
  { file: "deakin.webp", w: 320, h: 109 },
  { file: "curtin.webp", w: 160, h: 160 },
];

const AU_FEATURES = [
  {
    tag: "Law · LLB & JD",
    title: "AGLC4 Footnote & IRAC Audits",
    text: "High Court, appellate, and Commonwealth/state statute citation checks plus IRAC legal reasoning coaching.",
    href: "/services/law-aglc-oscola",
  },
  {
    tag: "Nursing & Health",
    title: "NMBA & Gibbs Reflection Support",
    text: "Balance description with critical clinical literature, PICOT frameworks, and APA 7th / Vancouver compliance.",
    href: "/services/nursing-healthcare",
  },
  {
    tag: "Working Students",
    title: "48 hrs/Fortnight Study Pacing",
    text: "Backwards deadline maps tailored to Australian semesters, trimesters, and late-night Canvas turn-ins.",
    href: "/services/coursework-guidance",
  },
  {
    tag: "Business & MBA",
    title: "ASX Case Studies & Power BI",
    text: "Executive report structure, strategic frameworks, financial interpretation, and clear data storytelling.",
    href: "/services/mba-strategy",
  },
  {
    tag: "Editing",
    title: "Australian English Proofreading",
    text: "Fix subtle US-spellcheck drift (‘analyse’, ‘organisation’, ‘colour’) while preserving your authentic voice.",
    href: "/services/editing-proofreading",
  },
  {
    tag: "Express",
    title: "24–48h AEST/AWST Triage",
    text: "High-impact rubric and citation checks when your Canvas deadline is approaching fast.",
    href: "/services/urgent-draft-review",
  },
];

export default function AustraliaPage() {
  const auGuides = STUDY_GUIDES.filter(
    (g) => g.region === "Australia" || g.region === "AU & UK"
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "AssignmentsPlus Australia — Undergraduate Assignment Feedback & Tutoring",
        description: SITE.ethicalPromise,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Australia" },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: "Australian undergraduate and postgraduate university students",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "AUD",
          price: "16.50",
          url: `${SITE_URL}/calculator/`,
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${SITE_URL}/contact/`,
          availableLanguage: "English",
        },
        url: PAGE_URL,
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Australia", path: "/australia/" },
        ],
        "",
        false
      ),
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: AU_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className={`${styles.hero} ${styles.heroAu}`}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">Australia (en-AU)</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Australia Academic Desk · AUD · AEST / AEDT / AWST
          </span>
          <h1 className={styles.title}>
            Academic support built for <span className="serifItalic">Australian</span> universities.
          </h1>
          <p className={styles.lead}>
            Ethical 1-on-1 tutoring, draft feedback, proofreading, and AGLC4 / APA 7th /
            Australian Harvard citation coaching built for students across Sydney, Melbourne,
            Brisbane, Perth, and Adelaide. You always keep authorship.
          </p>

          <div className={styles.pillRow}>
            <span className={styles.pill}>Go8, ATN &amp; TAFE Rubrics</span>
            <span className={styles.pill}>AGLC4 · APA 7th · AU Harvard</span>
            <span className={styles.pill}>From AUD $16.50 / 1,000 words</span>
            <span className={styles.pill}>TEQSA-Aligned Ethics</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a href="#au-calc" className="btnAccent">
              Calculate AUD Quote &darr;
            </a>
            <Link href="/contact" className="btnPrimary">
              Book Draft Feedback &rarr;
            </Link>
            <Link href="/uk" className="btnOutline">
              Switch to UK Hub (GBP)
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Australian Subject Desks
          </span>
          <h2 className={styles.h2}>Targeted coaching across AU faculties.</h2>
          <div className={styles.grid3}>
            {AU_FEATURES.map((f) => (
              <article key={f.title} className={styles.card}>
                <span className={styles.cardTag}>{f.tag}</span>
                <p className={styles.cardTitle}>
                  <Link href={`${f.href}/`} className={styles.stretchedLink}>
                    {f.title}
                  </Link>
                </p>
                <p className={styles.cardText}>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Undergraduate Grade-Goal Guide (Australia)
          </span>
          <h2 className={styles.h2}>How draft feedback moves Credit to High Distinction (HD).</h2>
          <p className={styles.swipeHint}>&larr; Swipe table horizontally to view all columns &rarr;</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Grade Band</th>
                  <th>Typical Mark</th>
                  <th>What AU Markers Look For</th>
                  <th>How AssignmentsPlus Helps</th>
                </tr>
              </thead>
              <tbody>
                {AU_GRADE_BANDS.map((row) => (
                  <tr key={row.band}>
                    <td style={{ fontWeight: 700 }}>{row.band}</td>
                    <td className="mono">{row.range}</td>
                    <td style={{ color: "var(--graphite)" }}>{row.expectation}</td>
                    <td>{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.75rem" }}>
            *Exact HD/D/C/P cut-offs vary slightly by institution (some Australian universities start HD at 85%).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Australian Institution Familiarity
          </span>
          <h2 className={styles.h2}>Formatting aligned with major AU campuses.</h2>
          <div className={styles.uniGrid}>
            {AU_LOGOS.map((logo) => (
              <div key={logo.file} className={styles.uniTile}>
                <img
                  src={`/auuniversities/${logo.file}`}
                  alt={`Australian university formatting reference ${logo.file.replace(".webp", "")}`}
                  width={logo.w}
                  height={logo.h}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.9rem" }}>
            *Independent educational support — AssignmentsPlus is not affiliated with or endorsed by any university listed above.
          </p>
          <p style={{ fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65, maxWidth: "74ch", marginTop: "1rem" }}>
            Whether your unit follows Group of Eight (Go8), ATN, regional university, or
            TAFE briefs, our reviewers check Australian English spelling, critical
            synthesis, counter-arguments, and AGLC4, APA 7th, Australian Harvard, Chicago,
            or Vancouver referencing.
          </p>
          <p style={{ fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65, maxWidth: "74ch", marginTop: "0.65rem" }}>
            You retain full authorship while receiving practical, rubric-mapped margin
            feedback built to move Credit and Distinction drafts toward High Distinction
            (HD) expectations across AEST, AEDT, ACST, and AWST.
          </p>
        </div>
      </section>

      <section id="au-calc" className={styles.sectionDark}>
        <div className="container">
          <div style={{ maxWidth: "60ch", marginBottom: "2rem" }}>
            <span className="eyebrow" style={{ color: "rgba(246,242,234,0.65)" }}>
              <span className="eyebrowDot" />
              AUD Quote Studio
            </span>
            <h2 className={styles.h2}>Instant Australian Dollar (AUD) estimate.</h2>
          </div>
          <StudioCalculator defaultCurrency="AUD" theme="dark" />
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Free Australian Guides
          </span>
          <h2 className={styles.h2}>Recommended reading for AU students.</h2>
          <div className={styles.grid2}>
            {auGuides.map((g) => (
              <article key={g.slug} className={styles.card}>
                <span className={styles.cardTag}>{g.category} · {g.readTime}</span>
                <p className={styles.cardTitle}>
                  <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                    {g.metaTitle}
                  </Link>
                </p>
                <p className={styles.cardText}>{g.excerpt}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem", fontSize: "0.92rem", color: "var(--graphite)" }}>
            Also explore our sister Australian hub on{" "}
            <a
              href={SISTER_SITES.helpWithMyAssignments.auUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", color: "var(--vermilion-deep)" }}
            >
              Help With My Assignments Australia
            </a>{" "}
            for additional unit guides and AGLC4 study checklists.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Australia FAQ
          </span>
          <h2 className={styles.h2} style={{ marginBottom: "1.5rem" }}>
            Common questions from AU students.
          </h2>
          <FaqAccordion items={AU_FAQS} />
        </div>
      </section>
    </>
  );
}
