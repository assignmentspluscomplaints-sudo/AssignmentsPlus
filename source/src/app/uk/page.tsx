import type { Metadata } from "next";
import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import { FaqAccordion } from "@/components/HomeInteractive";
import { SITE, SITE_URL, SISTER_SITES, buildBreadcrumbJsonLd } from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/uk/`;

export const metadata: Metadata = {
  title: {
    absolute: "Assignment Help & Academic Support UK | AssignmentsPlus",
  },
  description:
    "Ethical university assignment support, 1-on-1 tutoring, draft feedback, British English proofreading, and OSCOLA / Cite Them Right Harvard / MHRA referencing across London, Manchester, Birmingham, Leeds & Edinburgh. Live GBP calculator.",
  keywords: [
    "assignment help UK",
    "academic writing support UK",
    "OSCOLA referencing help UK",
    "Cite Them Right Harvard guide",
    "dissertation coaching UK",
    "essay feedback London Manchester",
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
    title: "Assignment Help & Academic Support UK | AssignmentsPlus",
    description:
      "GBP pricing calculator, OSCOLA/Cite Them Right Harvard/MHRA coaching, and GMT/BST support for British university students.",
    url: PAGE_URL,
    locale: "en_GB",
    type: "website",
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

const UK_LOGOS = [
  "University of Manchester.png",
  "University of Birmingham.png",
  "University of Nottingham.png",
  "University of Leicester.png",
  "University of Greenwich.png",
  "University of Westminster.png",
  "University of Hertfordshire.png",
  "University of East London.png",
  "Coventry University.png",
  "De Montfort University.png",
  "Northumbria University.png",
  "Middlesex University.png",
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
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "AssignmentsPlus United Kingdom — Ethical Academic Support & Tutoring",
        description: SITE.ethicalPromise,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${SITE_URL}/contact`,
          availableLanguage: "English",
        },
        url: PAGE_URL,
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "United Kingdom", path: "/uk" },
      ]),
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
            OSCOLA / Cite Them Right Harvard / MHRA citation coaching for students across
            London, Manchester, Birmingham, Leeds, and Edinburgh. You always keep authorship.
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
            <Link href="/contact" className="btnPrimary">
              Book Draft Feedback &rarr;
            </Link>
            <Link href="/australia" className="btnOutline">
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
              <Link key={f.title} href={f.href} className={styles.card}>
                <span className={styles.cardTag}>{f.tag}</span>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <p className={styles.cardText}>{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            UK Institution Familiarity
          </span>
          <h2 className={styles.h2}>Formatting aligned with British universities.</h2>
          <div className={styles.uniGrid}>
            {UK_LOGOS.map((file) => (
              <div key={file} className={styles.uniTile}>
                <img
                  src={`/ukuniversities/${file}`}
                  alt={`UK university formatting reference ${file.replace(".png", "")}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.9rem" }}>
            *Independent educational support — AssignmentsPlus is not affiliated with or endorsed by any university listed above.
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
              <Link key={g.slug} href={`/guides/${g.slug}`} className={styles.card}>
                <span className={styles.cardTag}>{g.category} · {g.readTime}</span>
                <h3 className={styles.cardTitle}>{g.title}</h3>
                <p className={styles.cardText}>{g.excerpt}</p>
              </Link>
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
