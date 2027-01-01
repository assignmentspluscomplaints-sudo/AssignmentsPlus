import type { Metadata } from "next";
import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import { ASSIGNMENT_TYPE_OPTIONS, PRICING_CONFIG } from "@/lib/pricing";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/calculator/`;

export const metadata: Metadata = {
  title: "Price Calculator (AUD & GBP)",
  description:
    "Instant AUD & GBP estimates for AU & UK undergraduate essay feedback, proofreading, dissertation coaching & PPTX slides. Transparent rates, no hidden fees.",
  keywords: [
    "assignment help cost Australia",
    "assignment proofreading cost UK",
    "essay feedback price calculator AUD",
    "dissertation coaching price GBP",
    "PPTX presentation coaching price",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AssignmentsPlus Live Price Calculator (AUD & GBP)",
    description:
      "Multi-currency academic support calculator covering 13 disciplines, 4 academic levels, and 7 turnaround windows.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus Live Price Calculator for Australia and UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assignment Help Price Calculator (AUD & GBP) | AssignmentsPlus",
    description:
      "Instant transparent estimates for Australian & UK undergraduate essays, coursework, dissertations, and PPTX coaching.",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
};

export default function CalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        name: "AssignmentsPlus Multi-Currency Price Calculator",
        url: PAGE_URL,
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        description:
          "Free live quote estimator for Australian (AUD) and UK (GBP) undergraduate and postgraduate academic support.",
        mainEntity: {
          "@type": "Service",
          name: "Academic Support & Proofreading Quote Estimator",
          serviceType: "Academic Tutoring & Draft Feedback",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: [
            { "@type": "Country", name: "Australia" },
            { "@type": "Country", name: "United Kingdom" },
          ],
          offers: {
            "@type": "Offer",
            priceCurrency: "AUD",
            price: "16.50",
            url: PAGE_URL,
          },
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Calculator", path: "/calculator/" },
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
            <span className="breadcrumbCurrent">Price Calculator</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Live Multi-Currency Quote Studio
          </span>
          <h1 className={styles.title}>
            Transparent <span className="serifItalic">pricing</span> before you book.
          </h1>
          <p className={styles.lead}>
            See transparent pricing before you book: select your currency (AUD, GBP, NZD,
            USD, CAD, or INR), support discipline, academic level, word or slide count,
            and deadline for a live estimate.
          </p>
          <div style={{ marginTop: "1.2rem" }}>
            <Link href="/shop" className="btnOutline">
              Browse 50 Pre-Priced Packages (incl. 10 &amp; 12 Slide PPTX) &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <StudioCalculator defaultCurrency="AUD" theme="light" />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Base Rate Reference Table
          </span>
          <h2 className={styles.h2}>Baseline rates (Undergraduate · 14 Days).</h2>
          <p style={{ color: "var(--graphite)", maxWidth: "64ch" }}>
            All rates below scale with academic level (Year 12/A-Level 0.85×, Undergrad 1.0×,
            Masters 1.35×, PhD 1.7×) and turnaround window (21+ days 0.95× to 24 hours 1.6×).
            PPT presentations start at ₹{PRICING_CONFIG.pptSlideBaseInr} INR per slide.
          </p>

          <p className={styles.swipeHint}>&larr; Swipe table horizontally to view all columns &rarr;</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Discipline</th>
                  <th>Unit</th>
                  <th>AUD</th>
                  <th>GBP (0.52×)</th>
                  <th>Focus</th>
                </tr>
              </thead>
              <tbody>
                {ASSIGNMENT_TYPE_OPTIONS.map((row) => (
                  <tr key={row.value}>
                    <td style={{ fontWeight: 600 }}>{row.label}</td>
                    <td className="mono">
                      {row.value === "ppt_presentation" ? "per slide" : "per 1,000 words"}
                    </td>
                    <td className="mono">${row.baseAud.toFixed(2)}</td>
                    <td className="mono">£{(row.baseAud * 0.52).toFixed(2)}</td>
                    <td style={{ color: "var(--graphite)" }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.prodPanel}>
            <h3 className={styles.prodPanelH2}>How Your Instant Estimate Is Calculated</h3>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Every quote multiplies your discipline&apos;s base per-1,000-word rate (or
              ₹{PRICING_CONFIG.pptSlideBaseInr} INR per slide for PowerPoint coaching) by
              your academic level and turnaround window, then converts cleanly into AUD,
              GBP, NZD, USD, CAD, or INR.
            </p>
            <p className={styles.prodPromise}>
              Standard 14-day undergraduate bookings serve as the 1.00× baseline, 21+ day
              orders apply 0.95×, and urgent 24–48 hour reviews reserve priority tutor
              hours. Optional referral codes take an extra 5% off, with zero hidden fees.
            </p>
            <p className={styles.prodPromise}>
              When you click to book, your selected currency, academic level, word or
              slide count, and turnaround transfer securely to our confidential contact
              form via browser session storage. Every written quote covers tutoring,
              margin feedback, proofreading, citation checks, and 7 days of free
              clarification — keeping you in full authorship under TEQSA and QAA rules.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
