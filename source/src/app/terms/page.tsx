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
          Last updated: December 2026
        </p>
        <h2>1. Ethical Academic Support Scope</h2>
        <p>{SITE.ethicalPromise}</p>
        <h2>2. Student Responsibility</h2>
        <p>
          You are responsible for ensuring your use of tutoring, proofreading, or
          feedback complies with your institution&apos;s academic integrity policy
          (including TEQSA guidance in Australia and QAA guidance in the UK).
        </p>
        <h2>3. Pricing Estimates</h2>
        <p>
          Quotes produced by the on-site calculator represent transparent baseline
          estimates. Final scope and turnaround windows are confirmed in writing before
          work begins.
        </p>
        <h2>4. Contact</h2>
        <p>
          Questions about these terms may be sent to{" "}
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
        </p>
      </div>
    </section>
  );
}
