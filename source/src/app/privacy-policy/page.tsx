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

const PAGE_URL = `${SITE_URL}/privacy-policy/`;

export const metadata: Metadata = {
  title: "Student Privacy & Data Protection",
  description: "How AssignmentsPlus collects, protects, and deletes student enquiry data securely over HTTPS with strict confidentiality.",
  alternates: { canonical: PAGE_URL },
};

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Privacy Policy — AssignmentsPlus",
        description:
          "How AssignmentsPlus collects, protects, and deletes student enquiry data securely over HTTPS with strict confidentiality.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy/" },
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
            <span className="breadcrumbCurrent">Privacy Policy</span>
          </nav>
          <h1>Privacy Policy</h1>
          <p className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
            Last updated: January 2027
          </p>
          <h2>1. Information We Collect</h2>
          <p>
            When you submit a contact enquiry on {SITE.name}, we collect only the details
            you actively provide: your name, email address, optional phone or WhatsApp
            number, and preferred regional desk (Australia or United Kingdom).
          </p>
          <p>
            We also accept your chosen support discipline, deadline, and brief notes
            describing your rubric or draft questions. We do not collect unnecessary
            demographic data or track students across third-party advertising networks.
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
            affiliations, rubrics, or drafts to third parties, universities, repositories,
            or public AI-training datasets.
          </p>
          <p>
            All forms submit over encrypted HTTPS with HTTP Strict Transport Security
            (HSTS). Temporary calculator storage (<code>sessionStorage</code>) stays solely
            in your browser tab and clears automatically once read.
          </p>
          <h2>4. Data Retention &amp; Deletion Requests</h2>
          <p>
            We keep enquiry correspondence only while needed to deliver support, handle
            7-day clarification follow-ups, and meet basic legal record rules. Email{" "}
            <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> anytime to
            request a copy, correction, or permanent deletion of your records.
          </p>
          <h2>5. Cookies, Security &amp; Your Privacy Rights</h2>
          <p>
            Our static website serves pages without invasive advertising trackers or
            third-party remarketing pixels. Essential technical logs are used solely to
            keep hosting reliable, block automated abuse, and preserve fast HTTPS page
            delivery across Australia and the United Kingdom.
          </p>
          <p>
            Whether you write from Australia, the United Kingdom, or another region, you
            may ask which contact details we hold, request corrections, or ask us to erase
            your past enquiry correspondence.
          </p>
          <p>
            Please also review our{" "}
            <Link href="/terms/">Terms of Service</Link> and{" "}
            <Link href="/refund-policy/">Refund &amp; Revision Policy</Link> for full
            details on ethical authorship rules, transparent AUD/GBP estimates, and 7-day
            free tutor clarification protections.
          </p>
        </div>
      </section>
    </>
  );
}
