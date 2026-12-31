import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AssignmentsPlus collects, protects, and deletes student enquiry data.",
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
          Last updated: December 2026
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          When you submit a contact enquiry on {SITE.name}, we collect only the details
          you choose to provide: your name, email address, optional phone/WhatsApp
          number, region desk, support type, target deadline, and message details.
        </p>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To respond to your tutoring, proofreading, or feedback request.</li>
          <li>To prepare accurate AUD, GBP, or multi-currency estimates.</li>
          <li>To maintain service security and prevent abuse.</li>
        </ul>
        <h2>3. Confidentiality &amp; Non-Disclosure</h2>
        <p>
          We never sell, rent, or share student identities or draft files with third
          parties, universities, or public AI-training datasets. Form submissions are
          encrypted in transit over HTTPS.
        </p>
        <h2>4. Data Deletion Requests</h2>
        <p>
          Email <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> at any
          time to request deletion of your enquiry records.
        </p>
      </div>
    </section>
  );
}
