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

const PAGE_URL = `${SITE_URL}/uk/`;

export const metadata: Metadata = {
  title: {
    absolute: "Assignment Help UK — Essays & Tutoring | AssignmentsPlus",
  },
  description:
    "Ethical UK undergraduate assignment help, First-Class & 2:1 essay feedback, coursework tutoring & OSCOLA / Harvard proofreading. Live GBP quotes.",
  keywords: [
    "assignment help UK",
    "undergraduate assignment help UK",
    "coursework help UK",
    "essay feedback UK",
    "2:1 to First-Class essay feedback",
    "academic proofreading UK",
    "academic writing support UK",
    "OSCOLA referencing help UK",
    "Cite Them Right Harvard guide",
    "dissertation coaching UK",
    "dissertation proofreading UK",
    "essay feedback London Manchester",
    "nursing NMC reflection UK",
    "HND coursework support UK",
    "QAA ethical study support",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-GB": PAGE_URL,
      "en-AU": `${SITE_URL}/australia/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Assignment Help UK — Coursework, Essay & Dissertation Help | AssignmentsPlus",
    description:
      "Live GBP calculator, First-Class (70%+) & 2:1 rubric coaching, OSCOLA/Cite Them Right Harvard/MHRA checks, and GMT/BST support for British undergraduates.",
    url: PAGE_URL,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus UK — Undergraduate coursework, essay feedback and dissertation coaching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assignment Help UK | AssignmentsPlus",
    description:
      "Ethical UK undergraduate coursework feedback, British English proofreading & OSCOLA / CTR Harvard coaching in GBP.",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
  other: {
    "geo.region": "GB",
    "geo.placename": "United Kingdom",
  },
};

const UK_FAQS = [
  {
    q: "Do you cover UK referencing styles including OSCOLA and Cite Them Right Harvard?",
    a: "Yes. We audit OSCOLA (UK law), Cite Them Right Harvard, MHRA (humanities), APA 7th, and Vancouver — enforcing consistent British English spelling and punctuation.",
  },
  {
    q: "How can I move a UK undergraduate essay or dissertation from a 2:1 (60–69%) to a First-Class (70%+)?",
    a: "UK examiners separate a 2:1 from a First-Class mark by consistent critical evaluation, original thematic synthesis, nuanced counter-arguments, primary or peer-reviewed depth, and clean referencing. Our margin feedback flags descriptive sections and shows exactly how to elevate your argument in your own voice.",
  },
  {
    q: "How does AssignmentsPlus align with QAA academic integrity standards?",
    a: "We provide tutoring, structural feedback, proofreading, and referencing coaching only. We do not write or submit assessed coursework for you — you remain the sole author.",
  },
  {
    q: "How much does support cost in GBP (£)?",
    a: "Coursework guidance starts from GBP £8.58 equivalent per 1,000 words (14-day undergraduate baseline), essays from £9.44, law from £12.48, and dissertations from £15.73. Switch currencies anytime in the live calculator.",
  },
  {
    q: "Do you support Russell Group, Post-92, and HND programmes?",
    a: "Yes — covering undergraduate (2:1/First-Class descriptors), HND, Masters dissertations, and doctoral feedback across London, Manchester, Birmingham, Leeds, Nottingham, Leicester, and Edinburgh.",
  },
];

const UK_GRADE_BANDS = [
  {
    band: "First-Class (1st)",
    range: "70%+",
    expectation: "Independent critical argument, nuanced evaluation of competing sources, crisp structure & British English.",
    focus: "Counter-argument stress test, flow tightening & OSCOLA / CTR Harvard pinpoint audit.",
  },
  {
    band: "Upper Second (2:1)",
    range: "60–69%",
    expectation: "Good understanding and sound evidence, though some paragraphs slip into descriptive summary.",
    focus: "Claim–Evidence–Critique–Link coaching to push coursework and dissertations toward 70%+.",
  },
  {
    band: "Lower Second (2:2)",
    range: "50–59%",
    expectation: "Answers the question partially with limited journal depth or inconsistent citation conventions.",
    focus: "Source quality review, essay architecture outline & referencing error sweep.",
  },
  {
    band: "Third-Class (3rd)",
    range: "40–49%",
    expectation: "Basic pass standard; often lacks thesis clarity, structure, or academic register.",
    focus: "Rubric command-word decode, word-budget plan & 1-on-1 tutoring foundations.",
  },
];

const UK_LOGOS = [
  { file: "University of Manchester.png", w: 2400, h: 2400 },
  { file: "University of Birmingham.png", w: 1875, h: 1235 },
  { file: "University of Nottingham.png", w: 650, h: 250 },
  { file: "University of Leicester.png", w: 1284, h: 459 },
  { file: "University of Greenwich.png", w: 593, h: 150 },
  { file: "University of Westminster.png", w: 600, h: 379 },
  { file: "University of Hertfordshire.png", w: 590, h: 148 },
  { file: "University of East London.png", w: 1850, h: 563 },
  { file: "Coventry University.png", w: 425, h: 119 },
  { file: "De Montfort University.png", w: 1742, h: 747 },
  { file: "Northumbria University.png", w: 1320, h: 419 },
  { file: "Middlesex University.png", w: 5000, h: 1972 },
];

const UK_FEATURES = [
  {
    tag: "Law · LLB & GDL",
    title: "OSCOLA Footnotes & Tables",
    text: "Supreme Court, Court of Appeal, neutral citations, statute formatting, and alphabetical tables of authorities.",
    href: "/services/law-aglc-oscola",
  },
  {
    tag: "First-Class 70%+",
    title: "Critical Analysis Feedback",
    text: "Move past 2:2/2:1 summary paragraphs with Claim–Evidence–Critique–Link synthesis coaching.",
    href: "/services/essay-feedback",
  },
  {
    tag: "Masters · 12k–15k",
    title: "UK Dissertation Sprints",
    text: "Structured chapter coaching from proposal and ethics form through literature matrix, findings, and viva notes.",
    href: "/services/dissertation-coaching",
  },
  {
    tag: "Nursing & NHS",
    title: "NMC Code & Driscoll Reflection",
    text: "Evidence-led care plans, NICE guidelines, confidentiality checks, and Cite Them Right Harvard verification.",
    href: "/services/nursing-healthcare",
  },
  {
    tag: "British English",
    title: "UK Academic Proofreading",
    text: "Consistent UK spelling (‘analyse’, ‘colour’, ‘programme’), quotation marks, and clear scholarly tone.",
    href: "/services/editing-proofreading",
  },
  {
    tag: "Term-Time Balance",
    title: "20 hrs/Week Work-Study Plans",
    text: "Practical GMT/BST schedules built for UK undergraduates, Masters, and Student-route cohorts.",
    href: "/services/coursework-guidance",
  },
];

export default function UkPage() {
  const ukGuides = STUDY_GUIDES.filter(
    (g) => g.region === "United Kingdom" || g.region === "AU & UK"
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "AssignmentsPlus United Kingdom — Undergraduate Coursework & Essay Feedback",
        description: SITE.ethicalPromise,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: "UK undergraduate and postgraduate university students",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "GBP",
          price: "8.58",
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
          { name: "United Kingdom", path: "/uk/" },
        ],
        "",
        false
      ),
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: UK_FAQS.map((f) => ({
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

      <section className={`${styles.hero} ${styles.heroUk}`}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">United Kingdom (en-GB)</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            United Kingdom Academic Desk · GBP · GMT / BST
          </span>
          <h1 className={styles.title}>
            Built for <span className="serifItalic">First-Class</span> UK university work.
          </h1>
          <p className={styles.lead}>
            Ethical tutoring, essay draft feedback, British English proofreading, and
            OSCOLA / Cite Them Right Harvard / MHRA citation coaching built for First-Class
            university work across London, Manchester, Birmingham, Leeds, and Edinburgh. You always keep authorship.
          </p>

          <div className={styles.pillRow}>
            <span className={styles.pill}>Russell Group, Post-92 &amp; HND</span>
            <span className={styles.pill}>OSCOLA · CTR Harvard · MHRA</span>
            <span className={styles.pill}>From GBP £8.58 / 1,000 words</span>
            <span className={styles.pill}>QAA-Aligned Ethics</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a href="#uk-calc" className="btnAccent">
              Calculate GBP Quote &darr;
            </a>
            <Link href="/contact/" className="btnPrimary">
              Book Draft Feedback &rarr;
            </Link>
            <Link href="/australia/" className="btnOutline">
              Switch to Australia Hub (AUD)
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            UK Specialist Desks
          </span>
          <h2 className={styles.h2}>Tailored to British marking descriptors.</h2>
          <div className={styles.grid3}>
            {UK_FEATURES.map((f) => (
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
            Undergraduate Degree-Classification Guide (UK)
          </span>
          <h2 className={styles.h2}>How draft feedback moves a 2:1 toward First-Class (70%+).</h2>
          <p className={styles.swipeHint}>&larr; Swipe table horizontally to view all columns &rarr;</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>UK Classification</th>
                  <th>Typical Mark</th>
                  <th>What UK Examiners Look For</th>
                  <th>How AssignmentsPlus Helps</th>
                </tr>
              </thead>
              <tbody>
                {UK_GRADE_BANDS.map((row) => (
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
            *Masters degrees typically grade Pass (50–59%), Merit (60–69%), and Distinction (70%+).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            UK Institution Familiarity
          </span>
          <h2 className={styles.h2}>Formatting aligned with British universities.</h2>
          <div className={styles.uniGrid}>
            {UK_LOGOS.map((logo) => (
              <div key={logo.file} className={styles.uniTile}>
                <img
                  src={`/ukuniversities/${logo.file}`}
                  alt={`UK university formatting reference ${logo.file.replace(".png", "")}`}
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
            Whether your module follows Russell Group, Post-92, or HND briefs, our
            reviewers check British English spelling, critical evaluation,
            counter-arguments, and OSCOLA, Cite Them Right Harvard, MHRA, APA 7th, or
            Vancouver referencing.
          </p>
          <p style={{ fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65, maxWidth: "74ch", marginTop: "0.65rem" }}>
            You keep full authorship while gaining clear, rubric-aligned revision notes
            built to help move 2:1 work toward First-Class (70%+) standards before your
            deadline across GMT and BST. Every completed review includes 7 days of free
            clarification on tutor margin comments so you can edit with total confidence
            under QAA academic integrity standards.
          </p>
        </div>
      </section>

      <section id="uk-calc" className={styles.sectionDark}>
        <div className="container">
          <div style={{ maxWidth: "60ch", marginBottom: "2rem" }}>
            <span className="eyebrow" style={{ color: "rgba(246,242,234,0.65)" }}>
              <span className="eyebrowDot" />
              GBP Quote Studio
            </span>
            <h2 className={styles.h2}>Instant British Pound (GBP) estimate.</h2>
          </div>
          <StudioCalculator defaultCurrency="GBP" theme="dark" />
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Free UK Guides
          </span>
          <h2 className={styles.h2}>Recommended reading for UK learners.</h2>
          <div className={styles.grid2}>
            {ukGuides.map((g) => (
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
            Also browse our sister UK resource hub on{" "}
            <a
              href={SISTER_SITES.helpWithMyAssignments.ukUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", color: "var(--vermilion-deep)" }}
            >
              Help With My Assignments UK
            </a>{" "}
            for additional OSCOLA and mitigating-circumstances guides.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <span className="eyebrow">
            <span className="eyebrowDot" />
            UK FAQ
          </span>
          <h2 className={styles.h2} style={{ marginBottom: "1.5rem" }}>
            Common questions from UK students.
          </h2>
          <FaqAccordion items={UK_FAQS} />
        </div>
      </section>
    </>
  );
}
