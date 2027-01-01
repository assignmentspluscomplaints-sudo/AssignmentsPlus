import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export const metadata: Metadata = {
  title: "Refunds & 7-Day Clarification Terms",
  description: "Clear revision, 7-day free clarification, cancellation, and refund terms for AssignmentsPlus tutoring and draft feedback bookings.",
  alternates: { canonical: `${SITE_URL}/refund-policy/` },
};

export default function RefundPolicyPage() {
  return (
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
          If any margin comment, structural recommendation, rubric note, or referencing
          correction delivered by {SITE.name} is unclear, you may request clarification
          free of charge within 7 calendar days of delivery. Follow-up clarifications
          cover the original scope and submitted draft so you can revise confidently in
          your own voice without hidden follow-up fees.
        </p>
        <h2>2. Cancellations Before Review Begins</h2>
        <p>
          Bookings cancelled before a tutor starts reviewing your brief or draft are
          eligible for a full refund in the original payment currency (such as AUD, GBP,
          or INR). Once review work is underway, partial refunds reflect the proportion
          of the word or slide volume not yet audited, calculated transparently against
          your confirmed written estimate.
        </p>
        <h2>3. Missed Agreed Turnaround Windows</h2>
        <p>
          If we fail to deliver feedback within the confirmed written turnaround window
          through our own delay (and not because additional files or clarifications were
          pending from you), you may request a fair fee adjustment or refund proportional
          to the delay. We communicate proactively across AEST, AEDT, AWST, GMT, and BST
          so you never face unannounced surprises near submission deadlines.
        </p>
        <h2>4. How to Request a Refund or Clarification</h2>
        <p>
          To initiate a review, email{" "}
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> with your
          booking date, package or word count, and a brief note explaining the issue. Our
          coordination desk responds promptly across Australian (AEST/AEDT/AWST) and UK
          (GMT/BST) time zones, confirms any approved adjustment in writing, and aims to
          resolve every request fairly and transparently with zero hidden deductions.
        </p>
      </div>
    </section>
  );
}
