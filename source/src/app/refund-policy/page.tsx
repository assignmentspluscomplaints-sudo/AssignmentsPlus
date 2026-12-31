import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export const metadata: Metadata = {
  title: "Refund & Revision Policy",
  description: "Clear revision, cancellation, and refund terms for AssignmentsPlus bookings.",
  alternates: { canonical: `${SITE_URL}/refund-policy/` },
};

export default function RefundPolicyPage() {
  return (
    <section className={styles.section}>
      <div className="container prose">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="breadcrumbCurrent">Refund Policy</span>
        </nav>
        <h1>Refund &amp; Revision Policy</h1>
        <p className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
          Last updated: December 2026
        </p>
        <h2>1. Clarification &amp; Follow-Up Revisions</h2>
        <p>
          If any margin comment, structural suggestion, or referencing note is unclear,
          request clarification free of charge within 7 days of delivery so you can
          revise confidently.
        </p>
        <h2>2. Cancellations Before Work Begins</h2>
        <p>
          Bookings cancelled before a tutor starts reviewing your draft are eligible
          for a full refund. Once review work is underway, partial refunds reflect the
          proportion of work not yet completed.
        </p>
        <h2>3. Missed Agreed Windows</h2>
        <p>
          If we fail to deliver feedback within the confirmed written turnaround window
          through our own delay, you may request a fee adjustment or refund proportional
          to the delay.
        </p>
        <h2>4. How to Request Review</h2>
        <p>
          Email <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> with
          your booking date and brief summary.
        </p>
      </div>
    </section>
  );
}
