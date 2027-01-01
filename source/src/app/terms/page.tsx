import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export const metadata: Metadata = {
  title: "Terms of Service & Academic Integrity",
  description: "Terms of use and ethical academic support boundaries for AssignmentsPlus.",
  alternates: { canonical: `${SITE_URL}/terms/` },
};

export default function TermsPage() {
  return (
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
        <p>
          {SITE.ethicalPromise} All study plans, margin comments, structural critiques,
          proofreading suggestions, and citation audits (including AGLC4, OSCOLA, APA 7th,
          Australian Harvard, Cite Them Right Harvard, MHRA, IEEE, and Vancouver) are
          educational tools intended to help you strengthen your own independent drafting
          and critical evaluation skills.
        </p>
        <h2>2. Student Authorship &amp; Responsibility</h2>
        <p>
          By booking tutoring or draft review with {SITE.name}, you confirm that you remain
          the sole author of any work submitted for academic credit. You are responsible
          for verifying that your use of external tutoring, proofreading, or feedback
          aligns with your institution&apos;s academic integrity policy, including TEQSA
          guidance in Australia and QAA guidance in the United Kingdom.
        </p>
        <h2>3. Transparent Pricing Estimates &amp; Scope</h2>
        <p>
          Quotes produced by the interactive multi-currency price calculator and the 50
          catalogued coaching packages represent transparent baseline estimates derived from
          discipline, academic level, word or slide volume, and deadline urgency. Exact
          deliverables, turnaround windows, and fees in AUD, GBP, or another selected
          currency are confirmed in writing before any review session begins.
        </p>
        <h2>4. Intellectual Property &amp; Confidentiality</h2>
        <p>
          You retain full ownership and copyright over your drafts, research notes, and
          final revisions at all times. We do not reuse, publish, or resell student briefs
          or tutor feedback reports. For questions about these terms, email{" "}
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> or visit our{" "}
          <Link href="/contact/">Contact page</Link>.
        </p>
      </div>
    </section>
  );
}
