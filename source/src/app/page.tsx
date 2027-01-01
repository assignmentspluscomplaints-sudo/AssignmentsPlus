import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import Reveal from "@/components/Reveal";
import {
  CitationDoctor,
  DualMarquee,
  FaqAccordion,
  HemisphereSwitcher,
  KineticHero,
  ScrollProcessStory,
  ScrollScaleStage,
  ScrollSpine,
} from "@/components/HomeInteractive";
import {
  FOUNDER,
  HOME_FAQS,
  SITE_URL,
  SISTER_SITES,
  buildOrganizationJsonLd,
} from "@/lib/config";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "./page.module.css";

const baseOrgGraph = buildOrganizationJsonLd()["@graph"];

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...baseOrgGraph,
    {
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
    },
  ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <ScrollSpine />

      {/* 01 KINETIC CLOTH HERO */}
      <KineticHero />

      <DualMarquee />

      {/* 02 3D SCROLL-ZOOM HEMISPHERE SWITCHER */}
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
          </Reveal>
          <ScrollScaleStage>
            <HemisphereSwitcher />
          </ScrollScaleStage>
        </div>
      </section>

      {/* 03 LASER-SCRUBBED PROCESS WALKTHROUGH */}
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
                Scroll down to scrub the glowing rail through each stage and see how
                AssignmentsPlus guides your thinking ethically from brief decode to
                Turnitin-ready polish.
              </p>
            </div>
          </Reveal>
          <ScrollProcessStory />
        </div>
      </section>

      {/* 04 LIVE QUOTE STUDIO */}
      <section id="quote" className={styles.sectionDark}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                04 · Live Quote Studio
              </span>
              <h2 className={styles.sectionTitle}>
                Instant transparent pricing in <span className="serifItalic" style={{ color: "var(--brand-ink)" }}>AUD &amp; GBP.</span>
              </h2>
              <p className={styles.sectionDesc}>
                Powered by the exact same multi-currency formula used across our sister
                platform{" "}
                <a
                  href={SISTER_SITES.helpWithMyAssignments.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--brand-ink)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  Help With My Assignments pricing engine
                </a>{" "}
                — slide your word or slide count and lock your estimate directly into
                your booking request.
              </p>
            </div>
            <StudioCalculator theme="dark" defaultCurrency="AUD" />
          </Reveal>
        </div>
      </section>

      {/* 05 HIGH-CONTRAST CHALK CITATION DOCTOR ROOM */}
      <section id="citations" className={styles.sectionChalk}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <span className="eyebrow" style={{ color: "#4b4b56" }}>
                <span className="eyebrowDot" />
                05 · Interactive Referencing Lab
              </span>
              <h2 className={styles.sectionTitle}>
                The <span className="serifItalic" style={{ color: "var(--brand-ink)" }}>Citation Doctor</span> clinic.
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

      {/* 06 3D TILT SPOTLIGHT SERVICES BENTO */}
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
                Hover any card to feel the 3D spotlight tilt — from AGLC4 and OSCOLA
                law reviews to nursing reflections, MBA analytics, Python walkthroughs,
                and doctoral chapters. Every review focuses on rubric clarity, critical
                reasoning, and elevated academic writing while keeping authorship yours.
              </p>
            </div>

            <div className={styles.bento}>
              {featuredServices.map((svc, idx) => (
                <article
                  key={svc.slug}
                  data-tilt
                  className={`${styles.bentoCard} ${idx === 0 ? styles.bentoWide : ""}`}
                >
                  <div>
                    <span className={styles.bentoCat}>{svc.category}</span>
                    <h3 className={styles.bentoTitle}>
                      <Link href={`/services/${svc.slug}/`} className={styles.stretchedLink}>
                        {svc.title}
                      </Link>
                    </h3>
                    <p className={styles.bentoDesc}>{svc.summary}</p>
                  </div>
                  <div className={styles.bentoFoot}>
                    <span>
                      From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)}
                    </span>
                    <span style={{ fontWeight: 700, color: "var(--brand-ink)" }} aria-hidden="true">Explore &rarr;</span>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: "1.85rem" }}>
              <Link href="/services" className="btnAccent">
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
            <div className={styles.founderCard} data-tilt>
              <div className={styles.founderImgWrap}>
                <img
                  src={FOUNDER.imagePath}
                  alt="Umesh Kumar — Founder of AssignmentsPlus and Help With My Assignments"
                  width={800}
                  height={1200}
                  loading="lazy"
                />
              </div>
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="eyebrow">
                  <span className="eyebrowDot" />
                  07 · Meet the Founder
                </span>
                <h2 className={styles.sectionTitle} style={{ marginTop: "0.65rem" }}>
                  Built by <span className="serifItalic" style={{ color: "var(--brand-ink)" }}>Umesh Kumar</span>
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
                  Uniting Management, Commerce, Business Analytics (Power BI), and
                  ethical academic coaching across{" "}
                  <strong style={{ color: "var(--ink)" }}>AssignmentsPlus</strong> (assigmentsplus.in)
                  and sister platform{" "}
                  <a
                    href={SISTER_SITES.helpWithMyAssignments.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--brand-ink)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    Help With My Assignments global study hub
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
                    Umesh on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 GUIDES */}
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
                <article
                  key={g.slug}
                  data-tilt
                  className={styles.guideCard}
                >
                  <div className={styles.guideThumb}>
                    <img src={g.image} alt={g.imageAlt} width={1200} height={675} loading="lazy" />
                  </div>
                  <div className={styles.guideBody}>
                    <span className={styles.guideMeta}>
                      {g.region} · {g.category} · {g.readTime}
                    </span>
                    <p className={styles.guideTitle}>
                      <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                        {g.metaTitle}
                      </Link>
                    </p>
                    <p className={styles.guideExcerpt}>{g.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: "1.75rem" }}>
              <Link href="/guides" className="btnOutline">
                Read All 12 Study Guides &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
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
            <div className={styles.ctaBanner}>
              <div style={{ minWidth: 0, flex: "1 1 240px" }}>
                <p className={styles.ctaBannerTitle}>
                  Ready to sharpen your next draft?
                </p>
                <p className={styles.ctaBannerDesc}>
                  Get a transparent AUD or GBP quote in seconds and submit confidentially.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                <Link
                  href="/contact"
                  style={{
                    background: "#07070a",
                    color: "#fff",
                    padding: "0.88rem 1.45rem",
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    borderRadius: "999px",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                  }}
                >
                  Book Tutoring / Feedback &rarr;
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
