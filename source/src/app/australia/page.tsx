import type { Metadata } from "next";
import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import { FaqAccordion } from "@/components/HomeInteractive";
import { SITE, SITE_URL, SISTER_SITES, buildBreadcrumbJsonLd } from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/australia/`;

export const metadata: Metadata = {
  title: {
    absolute: "Assignment Help & Ethical Academic Support Australia | AssignmentsPlus",
  },
  description:
    "Ethical university assignment support, 1-on-1 tutoring, draft feedback, proofreading, and AGLC4 / APA 7th / Australian Harvard referencing help across Sydney, Melbourne, Brisbane, Perth & Adelaide. Live AUD calculator.",
  keywords: [
    "assignment help Australia",
    "academic writing support Australia",
    "university tutoring Sydney Melbourne",
    "AGLC4 referencing help",
    "APA 7th referencing help Australia",
    "nursing assignment feedback Australia",
    "TAFE coursework support",
    "Australian Harvard referencing",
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
    title: "Assignment Help & Academic Support Australia | AssignmentsPlus",
    description:
      "AUD pricing calculator, AGLC4/APA 7th/Australian Harvard coaching, and 24/7 AEST/AEDT/AWST support for Australian university students.",
    url: PAGE_URL,
    locale: "en_AU",
    type: "website",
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
    q: "What are the starting rates in AUD?",
    a: "Coursework support starts at AUD $16.50 per 1,000 words on a 14-day undergraduate baseline, essays from AUD $18.15, law from AUD $24.00, and dissertations from AUD $30.25. Presentations use a ₹120 INR base per slide converted to AUD.",
  },
  {
    q: "Which Australian time zones and cities do you support?",
    a: "24/7 coverage across AEST, AEDT, ACST, and AWST — supporting students in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, and Hobart.",
  },
];

const AU_LOGOS = [
  "melbourne.png", "usyd.png", "unsw.png", "Monash.png",
  "uq.png", "anu.png", "uwa.png", "adelaide.png",
  "uts.png", "rmit.png", "deakin.png", "curtin.png",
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
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "AssignmentsPlus Australia — Ethical Academic Support & Tutoring",
        description: SITE.ethicalPromise,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Australia" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${SITE_URL}/contact`,
          availableLanguage: "English",
        },
        url: PAGE_URL,
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Australia", path: "/australia" },
      ]),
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
            Australian Harvard citation coaching for students across Sydney, Melbourne,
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
            Australian Institution Familiarity
          </span>
          <h2 className={styles.h2}>Formatting aligned with major AU campuses.</h2>
          <div className={styles.uniGrid}>
            {AU_LOGOS.map((file) => (
              <div key={file} className={styles.uniTile}>
                <img
                  src={`/auuniversities/${file}`}
                  alt={`Australian university formatting reference ${file.replace(".png", "")}`}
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
              <Link key={g.slug} href={`/guides/${g.slug}`} className={styles.card}>
                <span className={styles.cardTag}>{g.category} · {g.readTime}</span>
                <h3 className={styles.cardTitle}>{g.title}</h3>
                <p className={styles.cardText}>{g.excerpt}</p>
              </Link>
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
