import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/terms/`;

export const metadata: Metadata = {
  title: "Terms of Service & Academic Integrity",
  description: "Terms of use, student authorship commitments, and ethical academic support boundaries for AssignmentsPlus AU & UK.",
  alternates: { canonical: PAGE_URL },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Terms of Service — AssignmentsPlus",
        description:
          "Terms of use, student authorship commitments, and ethical academic support boundaries for AssignmentsPlus AU & UK.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms/" },
        ],
        "",
        false
      ),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.section}>
        <div className="container prose">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">Terms of Service</span>
          </nav>
          <h1>Terms of Service</h1>
          <p className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
            Last updated: January 2027
          </p>
          <h2>1. Ethical Academic Support Scope</h2>
          <p>{SITE.ethicalPromise}</p>
          <p>
            All study plans, margin comments, proofreading suggestions, and citation
            audits (AGLC4, OSCOLA, APA 7th, Australian Harvard, Cite Them Right Harvard,
            MHRA, IEEE, and Vancouver) exist purely to strengthen your independent writing.
          </p>
          <h2>2. Student Authorship &amp; Responsibility</h2>
          <p>
            By booking tutoring or draft review with {SITE.name}, you confirm that you
            remain the sole author of any work submitted for academic credit.
          </p>
          <p>
            You are responsible for ensuring your use of external feedback complies with
            your institution&apos;s integrity policy, including TEQSA (Australia) and QAA
            (United Kingdom) guidance.
          </p>
          <h2>3. Transparent Pricing Estimates &amp; Scope</h2>
          <p>
            Quotes from the interactive price calculator and our 50 fixed coaching
            packages reflect baseline estimates derived from discipline, academic level,
            word or slide count, and deadline urgency.
          </p>
          <p>
            Exact deliverables, turnaround windows, and fees in AUD, GBP, or another
            selected currency are confirmed in writing before any review begins.
          </p>
          <h2>4. Intellectual Property &amp; Confidentiality</h2>
          <p>
            You retain full ownership and copyright over your drafts, research notes, and
            final revisions at all times. We never reuse, publish, or resell student
            briefs or tutor feedback reports.
          </p>
          <p>
            For questions about these terms, email{" "}
            <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> or visit our{" "}
            <Link href="/contact/">Contact page</Link>.
          </p>
          <h2>5. Prohibited Uses &amp; Related Policies</h2>
          <p>
            You may not use {SITE.name} to request completed assessments for submission,
            impersonate another student, upload unlawful material, or interfere with
            website security and availability.
          </p>
          <p>
            We reserve the right to decline any enquiry that conflicts with TEQSA
            (Australia) or QAA (United Kingdom) academic integrity guidance or asks us to
            bypass university authorship rules.
          </p>
          <p>
            These terms operate alongside our{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link> and{" "}
            <Link href="/refund-policy/">Refund &amp; Revision Policy</Link>. Continued
            use of this site indicates acceptance of the latest published version.
          </p>
        </div>
      </section>
    </>
  );
}
