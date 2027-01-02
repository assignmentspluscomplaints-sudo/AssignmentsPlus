import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/contact/`;

export const metadata: Metadata = {
  title: "Contact & Book Support (AU & UK)",
  description:
    "Send your rubric, draft, or referencing question to our AU & UK academic desk. Confidential HTTPS enquiries with fast AEST and GMT replies.",
  alternates: { canonical: PAGE_URL },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "ContactPage",
        "@id": `${PAGE_URL}#contactpage`,
        url: PAGE_URL,
        name: "Contact & Book Academic Support — AssignmentsPlus",
        description:
          "Confidential HTTPS enquiry desk for Australian (AUD) and UK (GBP) university tutoring, draft feedback, proofreading, and referencing coaching.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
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

      <section className={styles.hero}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">Contact</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Confidential Enquiry Desk · AU &amp; UK
          </span>
          <h1 className={styles.title}>
            Start your <span className="serifItalic">feedback</span> session.
          </h1>
          <p className={styles.lead}>
            Start your feedback session by sharing your topic, referencing style, and
            deadline — if you used the{" "}
            <Link href="/calculator/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              price calculator
            </Link>
            , your estimate is pre-filled automatically.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.contactGrid}>
            <Suspense fallback={<div style={{ padding: "2rem" }}>Loading enquiry form...</div>}>
              <ContactForm />
            </Suspense>

            <div className={styles.contactSide}>
              <div className={styles.card}>
                <span className={styles.cardTag}>Direct Channels</span>
                <h2 className={styles.cardTitle}>Reach the Desk Directly</h2>
                <p className={styles.cardText} style={{ marginBottom: "0.85rem" }}>
                  <strong>Phone / WhatsApp:</strong>{" "}
                  <a href={SITE.phoneHref} style={{ textDecoration: "underline" }}>{SITE.phone}</a>
                </p>
                <p className={styles.cardText} style={{ marginBottom: "0.85rem", overflowWrap: "anywhere" }}>
                  <strong>Support Email:</strong>{" "}
                  <a href={`mailto:${SITE.supportEmail}`} style={{ textDecoration: "underline" }}>{SITE.supportEmail}</a>
                </p>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnPrimary"
                  style={{ width: "100%" }}
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>

              <div className={styles.card}>
                <span className={styles.cardTag}>Time Zones</span>
                <h3 className={styles.cardTitle}>24/7 Dual-Country Coverage</h3>
                <p className={styles.cardText}>
                  <strong>Australia:</strong> AEST / AEDT / ACST / AWST<br />
                  <strong>United Kingdom:</strong> GMT / BST
                </p>
                <p className={styles.cardText} style={{ marginTop: "0.65rem" }}>
                  Share your brief, rubric, or draft in .docx, .pdf, or .pptx format. We confirm
                  your upfront AUD or GBP quote in writing, keep every submission confidential,
                  and include 7 days of free clarification on tutor margin notes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Before You Send
          </span>
          <h2 className={styles.h2}>How our ethical booking workflow works.</h2>
          <p className={styles.prodLead} style={{ maxWidth: "70ch" }}>
            Every enquiry submitted to AssignmentsPlus is handled privately over HTTPS
            by our Australia and United Kingdom academic coordination desk. Whether you
            are preparing an undergraduate essay, an Honours or Masters dissertation
            chapter, a law problem question under AGLC4 or OSCOLA, a nursing reflection
            using Gibbs or Driscoll, or a presentation slide deck, sending clear context
            helps us match your draft with the right tutor faster.
          </p>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <span className={styles.cardTag}>Checklist</span>
              <h3 className={styles.cardTitle}>What to Include in Your Message</h3>
              <ul className={styles.prodList}>
                <li>Your degree level (Year 12/A-Level, Undergraduate, Masters, or PhD) and unit discipline.</li>
                <li>Exact word count or slide count, plus your target submission date and time zone.</li>
                <li>Required referencing system: AGLC4, OSCOLA, APA 7th, Australian Harvard, Cite Them Right Harvard, MHRA, IEEE, or Vancouver.</li>
                <li>The specific marking rubric criteria you want reviewed — such as critical analysis, counter-arguments, thesis clarity, or English proofreading.</li>
              </ul>
            </div>

            <div className={styles.card}>
              <span className={styles.cardTag}>Four-Step Process</span>
              <h3 className={styles.cardTitle}>What Happens After You Submit</h3>
              <ul className={styles.prodList}>
                <li><strong>1. Brief Confirmation:</strong> We review your scope, confirm the transparent AUD or GBP quote, and verify turnaround availability in writing.</li>
                <li><strong>2. Specialist Match:</strong> Your draft is assigned to a reviewer familiar with Australian TEQSA or UK QAA ethical feedback guidelines.</li>
                <li><strong>3. Detailed Margin Feedback:</strong> Receive actionable structural comments, language edits, and referencing checks you apply in your own voice.</li>
                <li><strong>4. Free 7-Day Clarification:</strong> Follow up with any question on a tutor comment free of charge before submitting your final version.</li>
              </ul>
            </div>
          </div>

          <div className={styles.prodPanel}>
            <h3 className={styles.prodPanelH2}>Privacy, Authorship &amp; Response Standards</h3>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              AssignmentsPlus strictly provides tutoring, structural feedback, proofreading,
              study planning, and referencing coaching. We never complete or submit assessed
              work on behalf of students — you always remain the sole author of your
              coursework. Personal details, university briefs, and working drafts shared
              through this form are never sold, published, shared with third parties, or
              uploaded to public AI training datasets.
            </p>
            <p className={styles.prodPromise}>
              Students across Sydney, Melbourne, Brisbane, Perth, Adelaide, London,
              Manchester, Birmingham, Leeds, Nottingham, and Edinburgh typically receive
              an initial reply within a few hours across AEST, AEDT, AWST, GMT, and BST.
              To request deletion of past enquiry records at any time, email{" "}
              <a href={`mailto:${SITE.supportEmail}`} style={{ textDecoration: "underline" }}>
                {SITE.supportEmail}
              </a>
              . You can also review our{" "}
              <Link href="/refund-policy/" style={{ textDecoration: "underline" }}>
                Refund &amp; Revision Policy
              </Link>
              ,{" "}
              <Link href="/privacy-policy/" style={{ textDecoration: "underline" }}>
                Privacy Policy
              </Link>
              , or{" "}
              <Link href="/terms/" style={{ textDecoration: "underline" }}>
                Terms of Service
              </Link>{" "}
              before booking.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
