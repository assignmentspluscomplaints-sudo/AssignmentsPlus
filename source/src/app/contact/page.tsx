import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { SITE, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/contact/`;

export const metadata: Metadata = {
  title: "Contact & Book Ethical Academic Support (AU & UK)",
  description:
    "Send your rubric, draft, or referencing question to the AssignmentsPlus Australia & United Kingdom desk. Confidential HTTPS enquiries with fast response across AEST and GMT.",
  alternates: { canonical: PAGE_URL },
};

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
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
            Share your topic, referencing style, and deadline — if you used the{" "}
            <Link href="/calculator" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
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

            <div style={{ display: "grid", gap: "1rem" }}>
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
