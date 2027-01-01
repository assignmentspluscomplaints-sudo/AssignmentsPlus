import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDER, SITE, SITE_URL, SISTER_SITES, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/about/`;

export const metadata: Metadata = {
  title: {
    absolute: "About AssignmentsPlus — Academic Integrity Charter",
  },
  description:
    "Learn about AssignmentsPlus, our TEQSA & QAA-aligned Academic Integrity Charter, founder Umesh Kumar, and our sister platforms Help With My Assignments and Assigments Plus.",
  alternates: { canonical: PAGE_URL },
};

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className={styles.hero}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">About</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Ethical Academic Integrity Charter
          </span>
          <h1 className={styles.title}>
            Built to make you a <span className="serifItalic">stronger</span> author.
          </h1>
          <p className={styles.lead}>
            {SITE.ethicalPromise}
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid3}>
            <div className={styles.card}>
              <span className={styles.cardTag}>01 · Authorship First</span>
              <h2 className={styles.cardTitle}>TEQSA &amp; QAA Aligned</h2>
              <p className={styles.cardText}>
                We coach, critique, proofread, and verify references. You always research,
                write, revise, and submit your own university work.
              </p>
            </div>
            <div className={styles.card}>
              <span className={styles.cardTag}>02 · Dual-Country Craft</span>
              <h2 className={styles.cardTitle}>AU &amp; UK Conventions</h2>
              <p className={styles.cardText}>
                No generic templates: AGLC4 vs. OSCOLA, Australian vs. Cite Them Right
                Harvard, AU vs. UK spelling, and live AUD/GBP pricing.
              </p>
            </div>
            <div className={styles.card}>
              <span className={styles.cardTag}>03 · Transparency</span>
              <h2 className={styles.cardTitle}>Clear Rates &amp; Privacy</h2>
              <p className={styles.cardText}>
                Every multiplier in our quote studio is published openly. Drafts and
                contact submissions stay encrypted and strictly confidential.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Connected Founder Network
          </span>
          <h2 className={styles.h2}>Sister platforms founded by Umesh Kumar</h2>
          <p style={{ color: "var(--graphite)", maxWidth: "66ch" }}>
            AssignmentsPlus operates as part of an independent academic-support network
            founded and directed by{" "}
            <Link href="/umesh-kumar" style={{ textDecoration: "underline", textUnderlineOffset: "3px", color: "var(--vermilion-deep)" }}>
              Umesh Kumar
            </Link>
            . Each platform serves a distinct audience with shared ethical standards and
            transparent pricing formulas:
          </p>

          <div className={styles.grid2}>
            <article className={styles.card}>
              <span className={styles.cardTag}>Sister Platform · Global</span>
              <h3 className={styles.cardTitle}>{SISTER_SITES.helpWithMyAssignments.name}</h3>
              <p className={styles.cardText}>
                Our flagship global hub featuring 20+ Australian and UK working-student
                guides, referencing walkthroughs, and multi-region study desks.
              </p>
              <a
                href={SISTER_SITES.helpWithMyAssignments.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btnOutline"
                style={{ marginTop: "1rem", display: "inline-flex" }}
              >
                Visit helpwithmyassignments.com &rarr;
              </a>
            </article>

            <article className={styles.card}>
              <span className={styles.cardTag}>Sister Platform · India &amp; Global</span>
              <h3 className={styles.cardTitle}>{SISTER_SITES.assigmentsPlusIn.name}</h3>
              <p className={styles.cardText}>
                Focused on subject clarity, structured research resources, commerce,
                management, and business analytics guidance.
              </p>
              <a
                href={SISTER_SITES.assigmentsPlusIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btnOutline"
                style={{ marginTop: "1rem", display: "inline-flex" }}
              >
                Visit assigmentsplus.in &rarr;
              </a>
            </article>
          </div>

          <div className={styles.prodPanel} style={{ marginTop: "2rem" }}>
            <h2 className={styles.prodPanelH2}>How We Deliver Ethical Feedback Across Australia &amp; the UK</h2>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Every tutoring and proofreading enquiry at AssignmentsPlus follows four
              published standards: transparent upfront pricing in AUD or GBP, named
              authorship and oversight under founder Umesh Kumar (MCA, Kurukshetra
              University; BLIS, IGNOU Delhi), strict alignment with TEQSA (Australia) and
              QAA (United Kingdom) academic integrity guidance, and encrypted HTTPS
              confidentiality for student briefs and working drafts.
            </p>
            <p className={styles.prodPromise}>
              We support undergraduate, Honours, Masters, and doctoral students across
              Sydney, Melbourne, Brisbane, Perth, Adelaide, London, Manchester,
              Birmingham, Leeds, Nottingham, Leicester, and Edinburgh. Specialists review
              argument clarity, thesis structure, paragraph-level evidence balance,
              counter-arguments, Australian or British English spelling, and referencing
              accuracy in AGLC4, OSCOLA, APA 7th, Australian Harvard, Cite Them Right
              Harvard, MHRA, IEEE, and Vancouver. You always remain the sole author of
              your assessed work, and every review includes 7 days of free follow-up
              clarification on tutor margin notes.
            </p>
          </div>

          <div style={{ marginTop: "2.25rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link href="/umesh-kumar" className="btnPrimary">
              Meet Founder {FOUNDER.name} &rarr;
            </Link>
            <Link href="/contact" className="btnAccent">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
