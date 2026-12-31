import type { Metadata } from "next";
import Link from "next/link";
import StudioCalculator from "@/components/StudioCalculator";
import { ASSIGNMENT_TYPE_OPTIONS, PRICING_CONFIG } from "@/lib/pricing";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/calculator/`;

export const metadata: Metadata = {
  title: "Assignment Price Calculator (AUD & GBP) | Live Estimate Studio",
  description:
    "Calculate an instant transparent estimate for ethical academic tutoring, draft feedback, proofreading, dissertation coaching, and PPT slide coaching in AUD, GBP, NZD, USD, CAD, and INR.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AssignmentsPlus Live Price Calculator (AUD & GBP)",
    description:
      "Multi-currency academic support calculator covering 13 disciplines, 4 academic levels, and 7 turnaround windows.",
    url: PAGE_URL,
    type: "website",
  },
};

export default function CalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Calculator", path: "/calculator" },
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
            Select your currency (AUD, GBP, NZD, USD, CAD, or INR), support discipline,
            academic level, word or slide count, and deadline to see your live estimate.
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
        </div>
      </section>
    </>
  );
}
