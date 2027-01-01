import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export const metadata: Metadata = {
  title: "Student Privacy & Data Protection",
  description: "How AssignmentsPlus collects, protects, and deletes student enquiry data securely over HTTPS with strict confidentiality.",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <section className={styles.section}>
      <div className="container prose">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="breadcrumbCurrent">Privacy Policy</span>
        </nav>
        <h1>Privacy Policy</h1>
        <p className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
          Last updated: January 2027
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          When you submit a contact enquiry or request a tutoring estimate on {SITE.name},
          we collect only the details you actively choose to provide: your full name,
          email address, optional phone or WhatsApp number, preferred regional desk
          (Australia or United Kingdom), academic support discipline, target deadline,
          and project notes describing your rubric or draft questions. We do not collect
          unnecessary demographic records or track students across third-party ad networks.
        </p>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To respond promptly to your tutoring, proofreading, referencing audit, or draft feedback enquiry across AEST, AEDT, AWST, GMT, and BST time zones.</li>
          <li>To prepare accurate AUD, GBP, NZD, USD, CAD, or INR estimates aligned with our published calculator formula.</li>
          <li>To match your brief with an appropriate subject specialist familiar with Australian or British marking descriptors.</li>
          <li>To maintain website security, prevent spam submissions, and honour follow-up clarification requests within 7 days of feedback delivery.</li>
        </ul>
        <h2>3. Confidentiality &amp; Non-Disclosure</h2>
        <p>
          We never sell, rent, trade, publish, or disclose student identities, university
          affiliations, rubrics, or working drafts to third parties, educational institutions,
          repositories, or public AI-training datasets. All form submissions are transmitted
          over encrypted HTTPS connections protected with HTTP Strict Transport Security (HSTS).
          Local browser storage (such as sessionStorage used to pass an estimate from the
          price calculator to the contact form) remains exclusively in your browser tab and
          is cleared immediately once read.
        </p>
        <h2>4. Data Retention &amp; Deletion Requests</h2>
        <p>
          We retain enquiry correspondence only as long as reasonably required to deliver
          confirmed academic support, handle clarification follow-ups, and satisfy basic
          accounting or legal record obligations. You may email{" "}
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> at any time to
          request a copy, correction, or permanent deletion of your enquiry records. Requests
          are processed promptly and confirmed in writing.
        </p>
      </div>
    </section>
  );
}
