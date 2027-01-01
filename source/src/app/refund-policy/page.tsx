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

const PAGE_URL = `${SITE_URL}/refund-policy/`;

export const metadata: Metadata = {
  title: "Refunds & 7-Day Clarification Terms",
  description: "Clear revision, 7-day free clarification, cancellation, and refund terms for AssignmentsPlus tutoring and draft feedback bookings.",
  alternates: { canonical: PAGE_URL },
};

export default function RefundPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Refund & Revision Policy — AssignmentsPlus",
        description:
          "Clear revision, 7-day free clarification, cancellation, and refund terms for AssignmentsPlus tutoring and draft feedback bookings.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Refund & Revision Policy", path: "/refund-policy/" },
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
            <span className="breadcrumbCurrent">Refund &amp; Revision Policy</span>
          </nav>
          <h1>Refund &amp; Revision Policy</h1>
          <p className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
            Last updated: January 2027
          </p>
          <h2>1. Free 7-Day Clarification &amp; Follow-Up Revisions</h2>
          <p>
            If any margin comment, structural note, or referencing correction from{" "}
            {SITE.name} is unclear, you may request clarification free of charge within
            7 calendar days of delivery.
          </p>
          <p>
            Follow-up clarifications cover the original scope and submitted draft so you
            can revise confidently in your own voice with zero hidden follow-up fees.
          </p>
          <h2>2. Cancellations Before Review Begins</h2>
          <p>
            Bookings cancelled before a tutor starts reviewing your brief or draft are
            eligible for a full refund in the original payment currency (such as AUD, GBP,
            or INR).
          </p>
          <p>
            Once review work is underway, partial refunds reflect the proportion of the
            word or slide volume not yet audited against your confirmed written estimate.
          </p>
          <h2>3. Missed Agreed Turnaround Windows</h2>
          <p>
            If we miss the confirmed written turnaround window through our own delay, you
            may request a fair fee adjustment or refund proportional to the delay.
          </p>
          <p>
            We communicate proactively across AEST, AEDT, AWST, GMT, and BST so you never
            face unannounced surprises near university submission deadlines.
          </p>
          <h2>4. How to Request a Refund or Clarification</h2>
          <p>
            To start a review, email{" "}
            <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> with your
            booking date, package or word count, and a short note explaining the issue.
          </p>
          <p>
            Our coordination desk responds promptly across Australian and UK time zones,
            confirms approved adjustments in writing, and resolves every request fairly
            with zero hidden deductions.
          </p>
          <h2>5. Scope Changes &amp; Currency Fairness</h2>
          <p>
            If your lecturer updates a rubric, expands a word count, or shifts a deadline
            after booking, tell us right away so we can confirm any scope change in
            writing before continuing.
          </p>
          <p>
            All approved refunds return via the same payment method and original currency
            (AUD, GBP, NZD, USD, CAD, or INR) wherever supported by your bank or card
            provider. Processing times depend on your financial institution, and we email
            written confirmation as soon as a refund is issued.
          </p>
          <p>
            Keep your booking email handy whenever referencing a past session so our desk
            can locate your draft timeline, tutor comments, and currency receipt quickly.
            No restocking or administrative deduction is ever charged on eligible
            pre-review cancellations.
          </p>
          <p>
            For related rules, read our{" "}
            <Link href="/terms/">Terms of Service</Link>,{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>, or calculate a new
            estimate on our <Link href="/calculator/">Price Calculator</Link> anytime.
          </p>
        </div>
      </section>
    </>
  );
}
