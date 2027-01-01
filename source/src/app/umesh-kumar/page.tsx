import type { Metadata } from "next";
import Link from "next/link";
import {
  FOUNDER,
  SITE,
  SITE_URL,
  SISTER_SITES,
  buildBreadcrumbJsonLd,
  buildCompactWebsiteNode,
} from "@/lib/config";
import { STUDY_GUIDES } from "@/data/guides";
import { FaqAccordion } from "@/components/HomeInteractive";
import CopyBioButton from "./CopyBioButton";
import styles from "./page.module.css";

const PAGE_URL = FOUNDER.profileUrl;

export const metadata: Metadata = {
  title: {
    absolute: "Umesh Kumar — Founder Profile | AssignmentsPlus",
  },
  description:
    "Umesh Kumar (Umesh Kumar Malik), Bhiwani, India — Founder of AssignmentsPlus, Help With My Assignments & Assigments Plus. Power BI, Management & SEO.",
  keywords: [
    "Umesh Kumar",
    "Umesh Kumar Malik",
    "Umesh Kumar founder",
    "Umesh Kumar AssignmentsPlus",
    "Umesh Kumar Help With My Assignments",
    "Umesh Kumar Assigments Plus",
    "Umesh Kumar Bhiwani",
    "Umesh Kumar Power BI",
    "Umesh Kumar SEO",
    "Umesh Kumar content writer",
  ],
  authors: [{ name: FOUNDER.name, url: PAGE_URL }],
  creator: FOUNDER.name,
  publisher: SITE.name,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    firstName: "Umesh",
    lastName: "Kumar",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "Umesh Kumar — Official Founder & Personal Brand Profile",
    description: FOUNDER.shortBio,
    images: [
      {
        url: FOUNDER.imageUrl,
        width: 800,
        height: 1200,
        alt: "Umesh Kumar — Founder of AssignmentsPlus, Help With My Assignments, and Assigments Plus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Umesh Kumar — Founder of AssignmentsPlus",
    description: FOUNDER.shortBio,
    images: [FOUNDER.imageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const FAQS = [
  {
    q: "Who is Umesh Kumar?",
    a: "Umesh Kumar (also known as Umesh Kumar Malik) is an entrepreneur and Senior Content Writer based in Bhiwani, Haryana, India. He founded AssignmentsPlus, Help With My Assignments (helpwithmyassignments.com), and Assigments Plus (assigmentsplus.in), focusing on ethical academic support, Management, Commerce, Business Analytics (Power BI), SEO, and web technologies.",
  },
  {
    q: "Which platforms were founded by Umesh Kumar?",
    a: `Umesh Kumar founded AssignmentsPlus (${SITE_URL}/), Help With My Assignments (${SISTER_SITES.helpWithMyAssignments.url}/), and Assigments Plus (${SISTER_SITES.assigmentsPlusIn.url}/).`,
  },
  {
    q: "What are Umesh Kumar's academic qualifications and certifications?",
    a: "He holds a Master of Computer Applications (MCA) from Kurukshetra University (KUK) and a Bachelor of Library Science (BLIS) from Indira Gandhi National Open University (IGNOU), Delhi (Jun 2024, Grade: 60.5%). His certifications include Generative AI Overview for Project Managers (Project Management Institute, Sep 2026) and Getting Started with Microsoft Excel AI Automation (Coursera, Oct 2026, Credential ID: ZNIKCA818U7U).",
  },
  {
    q: "What subjects and tools does Umesh Kumar specialize in?",
    a: "His core expertise spans Management, Commerce, Business Analytics, Power BI, Microsoft Excel AI Automation, Search Engine Optimization (SEO), WordPress, HTML/CSS/JavaScript, Python, C++, information management, and ethical academic research guidance.",
  },
  {
    q: "How can I contact or connect with Umesh Kumar?",
    a: `Connect directly on LinkedIn at ${FOUNDER.linkedinUrl} or submit an inquiry via ${SITE_URL}/contact.`,
  },
];

const PRESS_BIO =
  "Umesh Kumar (Umesh Kumar Malik) is a Bhiwani-based Senior Content Writer, Business Analytics specialist, and founder of AssignmentsPlus, Help With My Assignments (helpwithmyassignments.com), and Assigments Plus (assigmentsplus.in). He holds an MCA from Kurukshetra University (KUK) and a BLIS from IGNOU, Delhi, along with certifications from PMI and Coursera (Microsoft Excel AI Automation, 2026).";

export default function UmeshKumarPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactWebsiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${PAGE_URL}#profilepage`,
        url: PAGE_URL,
        name: "Umesh Kumar — Founder of AssignmentsPlus, Help With My Assignments & Assigments Plus",
        description: FOUNDER.shortBio,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${PAGE_URL}#person` },
        inLanguage: "en",
        dateCreated: "2026-12-31T00:00:00+11:00",
        dateModified: "2026-12-31T00:00:00+11:00",
      },
      {
        "@type": "Person",
        "@id": `${PAGE_URL}#person`,
        name: FOUNDER.name,
        alternateName: [FOUNDER.alternateName],
        givenName: "Umesh",
        familyName: "Kumar",
        jobTitle: FOUNDER.role,
        description: FOUNDER.shortBio,
        url: PAGE_URL,
        image: {
          "@type": "ImageObject",
          url: FOUNDER.imageUrl,
          width: 800,
          height: 1200,
          caption: "Umesh Kumar — Official Portrait",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: FOUNDER.locality,
          addressRegion: FOUNDER.region,
          addressCountry: FOUNDER.country,
        },
        homeLocation: {
          "@type": "Place",
          name: FOUNDER.location,
        },
        knowsLanguage: ["English"],
        knowsAbout: [...FOUNDER.skills],
        worksFor: {
          "@type": "Organization",
          name: "Stellar Consultancy 17",
        },
        alumniOf: FOUNDER.education.map((e) => ({
          "@type": "CollegeOrUniversity",
          name: e.institution,
        })),
        hasCredential: FOUNDER.certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          ...(c.credential ? { identifier: c.credential } : {}),
          recognizedBy: { "@type": "Organization", name: c.issuer },
          dateCreated: c.dateCreated,
        })),
        founderOf: [
          { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE.name, url: SITE_URL },
          { "@type": "Organization", name: SISTER_SITES.helpWithMyAssignments.name, url: SISTER_SITES.helpWithMyAssignments.url },
          { "@type": "Organization", name: SISTER_SITES.assigmentsPlusIn.name, url: SISTER_SITES.assigmentsPlusIn.url },
        ],
        sameAs: [...FOUNDER.sameAs],
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Umesh Kumar", path: "/umesh-kumar" },
        ],
        "",
        false
      ),
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({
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

      {/* Hero Dossier */}
      <section className={styles.hero}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">Umesh Kumar</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Official Personal Brand &amp; Founder Profile
              </span>
              <h1 className={styles.h1}>
                Umesh <span className="serifItalic">Kumar</span>
              </h1>
              <p className={styles.roleLine}>
                Founder of AssignmentsPlus, Help With My Assignments &amp; Assigments Plus · Senior Content Writer &amp; Business Analytics Specialist
              </p>

              <div className={styles.metaPills}>
                <span className={styles.metaPill}>{FOUNDER.location}</span>
                <span className={styles.metaPill}>MCA (KUK) · BLIS (IGNOU)</span>
                <span className={styles.metaPill}>Power BI · SEO · AI Automation</span>
              </div>

              <p className={styles.bio}>
                <strong>Umesh Kumar</strong> (also known as Umesh Kumar Malik) works at the
                intersection of <strong>Management, Commerce, Business Analytics</strong>,
                and modern web publishing. He founded{" "}
                <Link href="/">AssignmentsPlus</Link>,{" "}
                <a
                  href={SISTER_SITES.helpWithMyAssignments.founderUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  Help With My Assignments
                </a>
                , and{" "}
                <Link href="/">
                  Assigments Plus
                </Link>{" "}
                to deliver clear, structured, ethical academic support and study resources
                for university students across Australia, the United Kingdom, and worldwide.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <a
                  href={FOUNDER.linkedinUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btnPrimary"
                >
                  Connect on LinkedIn &rarr;
                </a>
                <Link href="/contact" className="btnAccent">
                  Message Umesh&apos;s Team
                </Link>
                <a
                  href={SISTER_SITES.helpWithMyAssignments.founderUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btnOutline"
                >
                  Sister Founder Profile
                </a>
              </div>
            </div>

            <div className={styles.portraitBox}>
              <div className={styles.portraitFrame}>
                <img
                  src={FOUNDER.imagePath}
                  alt="Umesh Kumar — Founder of AssignmentsPlus, Help With My Assignments, and Assigments Plus"
                  width={800}
                  height={1200}
                />
              </div>
              <div className={styles.portraitCap}>
                <span>Umesh Kumar · {FOUNDER.pronouns}</span>
                <span className={styles.verified}>Verified Founder Entity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founded Platforms Network */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Founded Ventures
          </span>
          <h2 className={styles.h2}>Platforms Built by Umesh Kumar</h2>
          <div className={styles.ventureGrid}>
            <article className={styles.ventureCard}>
              <div>
                <span className={styles.ventureTag}>Australia &amp; UK Studio</span>
                <p className={styles.ventureTitle}>AssignmentsPlus</p>
                <p className={styles.ventureText}>
                  Dedicated ethical tutoring, draft feedback, proofreading, and AGLC4 / OSCOLA / APA 7th citation coaching studio tailored to Australian (AUD) and UK (GBP) university learners.
                </p>
              </div>
              <Link href="/" className={styles.ventureLink}>
                Explore AssignmentsPlus &rarr;
              </Link>
            </article>

            <article className={styles.ventureCard}>
              <div>
                <span className={styles.ventureTag}>Global Platform</span>
                <p className={styles.ventureTitle}>Help With My Assignments</p>
                <p className={styles.ventureText}>
                  Comprehensive academic guidance hub with 20+ AU &amp; UK working-student guides, subject hubs, referencing tutorials, and ethical study resources.
                </p>
              </div>
              <a
                href={SISTER_SITES.helpWithMyAssignments.url}
                target="_blank"
                rel="me noopener noreferrer"
                className={styles.ventureLink}
              >
                Visit helpwithmyassignments.com &rarr;
              </a>
            </article>

            <article className={styles.ventureCard}>
              <div>
                <span className={styles.ventureTag}>India &amp; Global</span>
                <p className={styles.ventureTitle}>Assigments Plus</p>
                <p className={styles.ventureText}>
                  Academic guidance and study-resource platform supporting subject clarity, research organization, and analytical writing across business, commerce, and technology.
                </p>
              </div>
              <Link
                href="/"
                className={styles.ventureLink}
              >
                Visit assigmentsplus.in &rarr;
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Career Timeline
          </span>
          <h2 className={styles.h2}>Professional Experience</h2>
          <div className={styles.timeline}>
            {FOUNDER.experience.map((item) => (
              <article key={`${item.org}-${item.period}`} className={styles.timeCard}>
                <div className={styles.timeTop}>
                  <p className={styles.timeRole}>
                    {item.role} — {item.org}
                  </p>
                  <span className={styles.timePeriod}>{item.period}</span>
                </div>
                <p className={styles.timeMeta}>{item.location}</p>
                <p style={{ margin: 0, color: "var(--graphite)", fontSize: "0.96rem" }}>
                  {item.summary}
                </p>
                <div className={styles.chipRow}>
                  {item.skills.map((s) => (
                    <span key={s} className={styles.chip}>{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Academic Foundation
              </span>
              <h2 className={styles.h2}>Education</h2>
              {FOUNDER.education.map((edu) => (
                <div key={edu.degree} className={styles.credCard}>
                  <p className={styles.credTitle}>{edu.degree}</p>
                  <p className={styles.credIssuer}>{edu.institution}</p>
                  <p className={styles.credPeriod}>{edu.period}</p>
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--graphite)" }}>
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Verified Credentials
              </span>
              <h2 className={styles.h2}>Licenses &amp; Certifications</h2>
              {FOUNDER.certifications.map((cert) => (
                <div key={cert.title} className={styles.credCard}>
                  <p className={styles.credTitle}>{cert.title}</p>
                  <p className={styles.credIssuer}>{cert.issuer}</p>
                  <p className={styles.credPeriod}>
                    {cert.issued}
                    {cert.credential ? ` · Credential ID: ${cert.credential}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills, Causes & Press Bio */}
      <section className={styles.section}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Core Capabilities
          </span>
          <h2 className={styles.h2}>Expertise &amp; Technical Skills</h2>
          <div className={styles.skillCloud}>
            {FOUNDER.skills.map((s) => (
              <span key={s} className={styles.skillTag}>{s}</span>
            ))}
          </div>

          <p style={{ marginTop: "1.5rem", fontSize: "0.94rem", color: "var(--graphite)" }}>
            <strong>Causes supported:</strong> {FOUNDER.causes.join(" · ")}
          </p>

          <div className={styles.pressBox}>
            <div style={{ maxWidth: "64ch" }}>
              <span className="eyebrow" style={{ color: "var(--graphite)" }}>
                <span className="eyebrowDot" />
                Short Speaker / Press Bio
              </span>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.92rem", color: "var(--ink-soft)" }}>
                {PRESS_BIO}
              </p>
            </div>
            <CopyBioButton text={PRESS_BIO} />
          </div>
        </div>
      </section>

      {/* Authored Guides */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Editorial Authorship
          </span>
          <h2 className={styles.h2}>Guides Authored by Umesh Kumar</h2>
          <div className={styles.guideList}>
            {STUDY_GUIDES.map((g) => (
              <article key={g.slug} className={styles.guideLinkCard}>
                <div>
                  <span className="mono" style={{ fontSize: "0.68rem", color: "var(--vermilion)", textTransform: "uppercase" }}>
                    {g.region} · {g.category}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: "0.98rem", marginTop: "0.2rem" }}>
                    <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                      {g.metaTitle}
                    </Link>
                  </div>
                </div>
                <span aria-hidden="true">&rarr;</span>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "2rem", padding: "1.35rem", background: "#fff", border: "1px solid var(--rule-strong)", borderRadius: "var(--r-md)" }}>
            <h3 style={{ margin: "0 0 0.55rem", fontSize: "1.1rem" }}>Editorial Standards &amp; Academic Integrity Oversight</h3>
            <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65 }}>
              Every study guide, citation clinic example, service rubric checklist, and
              pricing formula across AssignmentsPlus (assigmentsplus.in) and sister hub
              Help With My Assignments (helpwithmyassignments.com) is overseen by Umesh
              Kumar to uphold strict authorship-first ethics. Content is written specifically
              for Australian (TEQSA-aligned, Go8/ATN/TAFE, High Distinction, AGLC4, APA 7th,
              Australian Harvard) and British (QAA-aligned, Russell Group/Post-92/HND,
              First-Class/2:1, OSCOLA, Cite Them Right Harvard) higher-education expectations.
              By pairing technical precision in Business Analytics (Power BI), Microsoft
              Excel AI Automation, SEO, and modern web publishing with structured academic
              information management from his BLIS training at IGNOU Delhi and MCA foundation
              from Kurukshetra University (KUK), Umesh ensures students receive accurate,
              clear, and actionable learning guidance — never generic boilerplate or
              contract-cheating templates. Guides are updated periodically as referencing
              editions (such as AGLC4, OSCOLA 4th, and APA 7th) and marking rubrics evolve,
              and students can reach the coordination desk confidentially anytime across
              AEST, AEDT, AWST, GMT, and BST time zones.
            </p>
            <p style={{ margin: "0.75rem 0 0", fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65 }}>
              For editorial collaborations, referencing-guide corrections, academic
              partnerships, or speaking enquiries, verify Umesh Kumar&apos;s official
              profile links directly on LinkedIn, Help With My Assignments, and this
              canonical founder page at assigmentsplus.in/umesh-kumar/. All published
              credentials, degrees, and certifications listed above — including Kurukshetra
              University (KUK), IGNOU Delhi, Project Management Institute (PMI), and
              Coursera Microsoft Excel AI Automation (Credential ID ZNIKCA818U7U) — are
              maintained accurately to support transparent author attribution across the
              entire AssignmentsPlus study library.
            </p>
            <p style={{ margin: "0.75rem 0 0", fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.65 }}>
              Every published resource is checked against four practical review criteria
              before going live: answer-first clarity for busy working students, verified
              referencing examples matching current university handbooks, explicit
              academic-integrity boundaries that keep students as the sole authors of
              assessed work, and clear cross-referencing between Australian (AUD) and
              United Kingdom (GBP) degree classifications, English spelling rules, and
              submission workflows.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className={styles.section}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Profile FAQ
          </span>
          <h2 className={styles.h2}>Frequently Asked Questions About Umesh Kumar</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
