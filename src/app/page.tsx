import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import Reveal from "@/components/Reveal";
import {
  CitationDoctor,
  DualMarquee,
  FaqAccordion,
  HemisphereSwitcher,
  ScrollProcessStory,
  ScrollSpine,
} from "@/components/HomeInteractive";
import { FOUNDER, HOME_FAQS, SITE, SITE_URL, SISTER_SITES } from "@/lib/config";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "./page.module.css";

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function HomePage() {
  const featuredServices = [
    SERVICES[0],
    SERVICES[3],
    SERVICES[4],
    SERVICES[2],
    SERVICES[5],
  ];
  const featuredGuides = STUDY_GUIDES.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <ScrollSpine />

      {/* 01 HERO */}
      <section id="hero" className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Australia &amp; United Kingdom · Ethical Academic Studio
              </span>

              <h1 className={styles.heroTitle}>
                Turn rough drafts into{" "}
                <span className="serifItalic">distinction</span>{" "}
                <span className={styles.heroTitleAccent}>thinking.</span>
              </h1>

              <p className={styles.heroSub}>
                Bespoke 1-on-1 tutoring, structural draft feedback, proofreading,
                and citation audits across <strong>AGLC4, OSCOLA, APA 7th</strong>{" "}
                and <strong>Harvard</strong> — crafted for Australian (AUD) and UK
                (GBP) university students. You always keep authorship.
              </p>

              <div className={styles.heroCtas}>
                <a href="#quote" className="btnAccent">
                  Open Price Calculator &darr;
                </a>
                <Link href="/australia" className="btnOutline">
                  Australia Hub (AUD)
                </Link>
                <Link href="/uk" className="btnOutline">
                  UK Hub (GBP)
                </Link>
              </div>

              <div className={styles.statStrip}>
                {SITE.highlights.map((h) => (
                  <div key={h.label}>
                    <span className={styles.statVal}>{h.value}</span>
                    <span className={styles.statLab}>{h.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.heroCardWrap}>
              <div className={styles.heroCard}>
                <div className={styles.cardStampRow}>
                  <span>Annotated Margin Preview</span>
                  <span className={styles.gradeBadge}>HD / 70%+ Lens</span>
                </div>
                <p className={styles.excerptPaper}>
                  &ldquo;Many scholars discuss workplace flexibility after 2020.{" "}
                  <span className={styles.redUnderline}>
                    It is proven that remote work always boosts output.
                  </span>{" "}
                  (Smith, p. 12).&rdquo;
                </p>
                <div className={styles.marginNote}>
                  <strong>Tutor note:</strong> Replace &ldquo;proven/always&rdquo; with
                  calibrated evidence. Contrast two peer-reviewed studies and add
                  the year + correct APA 7th / CTR Harvard punctuation.
                </div>
                <div className={styles.quickPriceBar}>
                  <span>From AUD $16.50 / GBP £8.58</span>
                  <Link
                    href="/calculator"
                    style={{ color: "var(--vermilion)", fontWeight: 700 }}
                  >
                    Estimate yours &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DualMarquee />

      {/* 02 HEMISPHERE SWITCHER */}
      <section id="hemispheres" className={styles.section}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                02 · Dual-Country Precision
              </span>
              <h2 className={styles.sectionTitle}>
                Two countries. <span className="serifItalic">Zero</span> generic advice.
              </h2>
              <p className={styles.sectionDesc}>
                Australian AGLC4 and UK OSCOLA aren&apos;t interchangeable — neither are
                Go8 HD rubrics and Russell Group First-Class descriptors. Switch desks
                below to inspect local pricing, spelling norms, and university coverage.
              </p>
            </div>
            <HemisphereSwitcher />
          </Reveal>
        </div>
      </section>

      {/* 03 STICKY PROCESS WALKTHROUGH */}
      <section id="process" className={styles.sectionAlt}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                03 · Inside the Studio Workflow
              </span>
              <h2 className={styles.sectionTitle}>
                Watch a blank prompt become a <span className="serifItalic">sharp</span> argument.
              </h2>
              <p className={styles.sectionDesc}>
                Scroll through each stage below to see how AssignmentsPlus guides your
                thinking ethically from brief decode to Turnitin-ready polish.
              </p>
            </div>
          </Reveal>
          <ScrollProcessStory />
        </div>
      </section>

      {/* 04 DARK CALCULATOR CHAPTER */}
      <section id="quote" className={styles.sectionDark}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow" style={{ color: "rgba(246,242,234,0.65)" }}>
                <span className="eyebrowDot" />
                04 · Live Quote Studio
              </span>
              <h2 className={styles.sectionTitle}>
                Instant transparent pricing in <span className="serifItalic">AUD &amp; GBP.</span>
              </h2>
              <p className={styles.sectionDesc}>
                Powered by the exact same multi-currency formula used across our sister
                platform{" "}
                <a
                  href={SISTER_SITES.helpWithMyAssignments.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  Help With My Assignments
                </a>{" "}
                — slide your word or slide count and lock your estimate directly into
                your booking request.
              </p>
            </div>
            <StudioCalculator theme="dark" defaultCurrency="AUD" />
          </Reveal>
        </div>
      </section>

      {/* 05 CITATION DOCTOR SANDBOX */}
      <section id="citations" className={styles.section}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                05 · Interactive Referencing Lab
              </span>
              <h2 className={styles.sectionTitle}>
                The <span className="serifItalic">Citation Doctor</span> clinic.
              </h2>
              <p className={styles.sectionDesc}>
                Spot the exact punctuation mistakes that quietly cost Australian and UK
                students 5–10% on essays and law problem questions. Toggle a style and
                copy the clean template.
              </p>
            </div>
            <CitationDoctor />
          </Reveal>
        </div>
      </section>

      {/* 06 SERVICES BENTO */}
      <section id="services" className={styles.sectionAlt}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                06 · Disciplines Covered
              </span>
              <h2 className={styles.sectionTitle}>
                16 specialist support desks.
              </h2>
              <p className={styles.sectionDesc}>
                From AGLC4 and OSCOLA law reviews to nursing reflections, MBA analytics,
                Python code walkthroughs, and doctoral chapters.
              </p>
            </div>

            <div className={styles.bento}>
              {featuredServices.map((svc, idx) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className={`${styles.bentoCard} ${idx === 0 ? styles.bentoWide : ""}`}
                >
                  <div>
                    <span className={styles.bentoCat}>{svc.category}</span>
                    <h3 className={styles.bentoTitle}>{svc.title}</h3>
                    <p className={styles.bentoDesc}>{svc.summary}</p>
                  </div>
                  <div className={styles.bentoFoot}>
                    <span>
                      From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)}
                    </span>
                    <span style={{ fontWeight: 700 }}>Explore &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: "1.75rem" }}>
              <Link href="/services" className="btnPrimary">
                Browse All 16 Support Services &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 FOUNDER SPOTLIGHT */}
      <section id="founder" className={styles.section}>
        <div className="container">
          <Reveal>
            <div className={styles.founderCard}>
              <div className={styles.founderImgWrap}>
                <img
                  src={FOUNDER.imagePath}
                  alt="Umesh Kumar — Founder of AssignmentsPlus, Help With My Assignments, and Assigments Plus"
                  width={800}
                  height={1200}
                  loading="lazy"
                />
              </div>
              <div>
                <span className="eyebrow">
                  <span className="eyebrowDot" />
                  07 · Meet the Founder
                </span>
                <h2 className={styles.sectionTitle} style={{ marginTop: "0.65rem" }}>
                  Built by <span className="serifItalic">Umesh Kumar</span>
                </h2>
                <p className={styles.sectionDesc} style={{ marginBottom: "1rem" }}>
                  {FOUNDER.shortBio} Based in Bhiwani, Haryana, India, he holds an{" "}
                  <strong>MCA from Kurukshetra University (KUK)</strong> and a{" "}
                  <strong>BLIS from IGNOU, Delhi</strong>, plus 2026 certifications from{" "}
                  <strong>PMI</strong> and <strong>Coursera</strong>.
                </p>
                <p
                  style={{
                    color: "var(--graphite)",
                    fontSize: "0.94rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  His mission unites Management, Commerce, Business Analytics (Power BI),
                  and ethical academic coaching across three connected platforms:
                  AssignmentsPlus,{" "}
                  <a
                    href={SISTER_SITES.helpWithMyAssignments.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    Help With My Assignments
                  </a>
                  , and{" "}
                  <a
                    href={SISTER_SITES.assigmentsPlusIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    Assigments Plus
                  </a>
                  .
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <Link href="/umesh-kumar" className="btnPrimary">
                    Read Umesh Kumar&apos;s Full Profile &rarr;
                  </Link>
                  <a
                    href={FOUNDER.linkedinUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btnOutline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 GUIDES & FAQ */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Free AU &amp; UK Study Library
              </span>
              <h2 className={styles.sectionTitle}>
                Answer-first guides authored by Umesh Kumar.
              </h2>
            </div>

            <div className={styles.guidesGrid}>
              {featuredGuides.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className={styles.guideCard}>
                  <div className={styles.guideThumb}>
                    <img src={g.image} alt={g.imageAlt} loading="lazy" />
                  </div>
                  <div className={styles.guideBody}>
                    <span className={styles.guideMeta}>
                      {g.region} · {g.category} · {g.readTime}
                    </span>
                    <h3 className={styles.guideTitle}>{g.title}</h3>
                    <p className={styles.guideExcerpt}>{g.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: "1.6rem" }}>
              <Link href="/guides" className="btnOutline">
                Read All 12 Study Guides &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                08 · Questions Answered
              </span>
              <h2 className={styles.sectionTitle}>
                Everything clear before you book.
              </h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
            <div
              style={{
                marginTop: "2.5rem",
                padding: "2rem",
                borderRadius: "var(--r-lg)",
                background: "var(--obsidian)",
                color: "var(--paper)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1.25rem",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 0.35rem", fontSize: "1.45rem" }}>
                  Ready to sharpen your next draft?
                </h3>
                <p style={{ margin: 0, color: "rgba(246,242,234,0.72)", fontSize: "0.95rem" }}>
                  Get a transparent AUD or GBP quote in seconds and submit your brief confidentially.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                <Link href="/contact" className="btnAccent">
                  Book Tutoring / Feedback &rarr;
                </Link>
                <Link href="/calculator" className="btnGhostLight">
                  Open Calculator
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
