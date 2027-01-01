import type { Metadata } from "next";
import Link from "next/link";
import { SHOPPING_PRODUCTS } from "@/data/products";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactWebsiteNode,
} from "@/lib/config";
import ShopCatalog from "@/components/ShopCatalog";
import { FaqAccordion } from "@/components/HomeInteractive";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/shop/`;

const SHOP_FAQS = [
  {
    q: "How are the 50 coaching package prices calculated?",
    a: "Every package pulls directly from our published live calculator formula based on subject discipline, word or slide volume, academic level, and turnaround window. Presentations start from ₹120 INR per slide base converted transparently to AUD and GBP.",
  },
  {
    q: "Do these packages include shipping or hidden fees?",
    a: "No. Every package is delivered digitally with $0.00 shipping cost and includes 7 days of free follow-up clarification on any tutor margin comment before you submit your final revision.",
  },
  {
    q: "Can I book a word count or deadline not listed here?",
    a: "Yes. Open the interactive Price Calculator to adjust volume from 250 to 50,000 words or 1 to 200 PowerPoint slides across six currencies, including an optional +5% referral discount.",
  },
  {
    q: "Is every coaching package compliant with TEQSA and QAA rules?",
    a: "Yes. AssignmentsPlus provides tutoring, rubric feedback, proofreading, and citation audits only. We never write or submit assessed coursework for students — you always retain 100% authorship.",
  },
];

export const metadata: Metadata = {
  title: "Shop — 50 Fixed Coaching Packages",
  description:
    "50 calculator-priced ethical academic support packages in AUD & GBP: PPTX coaching, undergraduate essays, AGLC4/OSCOLA law, nursing, MBA & dissertations.",
  keywords: [
    "assignment feedback packages Australia",
    "essay proofreading price UK",
    "PPTX presentation coaching",
    "dissertation chapter review GBP",
    "AGLC4 law essay review AUD",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AssignmentsPlus Shop — 50 Calculator-Priced Packages (AUD & GBP)",
    description:
      "50 transparent academic tutoring, PPTX coaching, essay feedback & dissertation review packages synced directly with our live calculator.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus Shop — 50 Fixed-Price Coaching Packages",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AssignmentsPlus Shop — 50 Coaching Packages (AUD & GBP)",
    description: "Fixed-price PPTX, essay feedback, proofreading & dissertation review packages.",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
};

export default function ShopPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactWebsiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "AssignmentsPlus Academic Support Shop (50 Packages)",
        description: SITE.ethicalPromise,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: SHOPPING_PRODUCTS.length,
          itemListElement: SHOPPING_PRODUCTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/shop/${p.slug}/`,
            name: p.name,
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: SHOP_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop/" },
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
            <span className="breadcrumbCurrent">Shop (50 Packages)</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Google Shopping Ready · Synced With Live Calculator
          </span>
          <h1 className={styles.title}>
            50 fixed-price <span className="serifItalic">coaching</span> packages.
          </h1>
          <p className={styles.lead}>
            Every price below is calculated automatically from our live pricing engine —
            including 10 <strong>PPTX presentation coaching</strong> packages (5 to 30
            slides at ₹120 INR/slide base), essays, AGLC4/OSCOLA law, nursing, MBA,
            programming, engineering, and dissertations.
          </p>

          <div className={styles.pillRow}>
            <Link href="/calculator/" className="btnPrimary">
              Open Custom Calculator &rarr;
            </Link>
            <code className={styles.pill}>Feed AU: /google-shopping.xml</code>
            <code className={styles.pill}>Feed UK: /google-shopping-uk.xml</code>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.h2} style={{ marginTop: 0, marginBottom: "1.25rem" }}>
            Browse All 50 Coaching Packages
          </h2>
          <ShopCatalog />

          <div className={styles.prodPanel} style={{ marginTop: "2.25rem" }}>
            <h2 className={styles.prodPanelH2}>How Fixed-Price Coaching Packages Work</h2>

            <h3 className={styles.cardTitle} style={{ marginTop: "1rem" }}>
              Transparent Multi-Currency Pricing
            </h3>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              Every package uses our published pricing formula with zero hidden markups.
              Each card displays exact AUD and GBP rates alongside turnaround time and
              deliverables.
            </p>
            <p className={styles.prodPromise}>
              Choose from 5- to 30-slide PPTX coaching decks, essays, AGLC4 or OSCOLA law
              audits, nursing reflections, MBA reports, STEM labs, or dissertation chapter
              reviews.
            </p>

            <h3 className={styles.cardTitle} style={{ marginTop: "1.1rem" }}>
              Package Categories &amp; Starting Rates
            </h3>
            <div className={styles.tableWrap} style={{ marginTop: "0.6rem" }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Packages</th>
                    <th>From (AUD)</th>
                    <th>From (GBP)</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from(new Set(SHOPPING_PRODUCTS.map((p) => p.category))).map((cat) => {
                    const list = SHOPPING_PRODUCTS.filter((p) => p.category === cat);
                    const minAud = Math.min(...list.map((p) => p.priceAud));
                    const minGbp = Math.min(...list.map((p) => p.priceGbp));
                    return (
                      <tr key={cat}>
                        <td style={{ fontWeight: 600 }}>{cat}</td>
                        <td className="mono">{list.length}</td>
                        <td className="mono">${minAud.toFixed(2)}</td>
                        <td className="mono">£{minGbp.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h3 className={styles.cardTitle} style={{ marginTop: "1.1rem" }}>
              Digital Delivery &amp; 7-Day Clarification
            </h3>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              Select any package to inspect the full review checklist and ethical
              authorship guarantees under TEQSA (Australia) and QAA (UK) standards.
            </p>
            <ul className={styles.prodList} style={{ marginTop: "0.55rem" }}>
              <li><strong>$0.00 Digital Delivery:</strong> Encrypted HTTPS brief intake and feedback reports delivered worldwide.</li>
              <li><strong>Rubric-Mapped Margin Notes:</strong> Clear guidance aligned with HD (AU) and First-Class/2:1 (UK) criteria.</li>
              <li><strong>Referencing &amp; Language Audit:</strong> AGLC4, OSCOLA, APA 7th, Harvard, MHRA, and AU/UK spelling checks.</li>
              <li><strong>7-Day Free Clarification:</strong> Ask follow-up questions on any tutor comment before final submission.</li>
            </ul>

            <h3 className={styles.cardTitle} style={{ marginTop: "1.1rem" }}>
              Authorship-First Support Across AU &amp; UK
            </h3>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              We support students across Sydney, Melbourne, Brisbane, Perth, Adelaide,
              London, Manchester, Birmingham, Leeds, Nottingham, Leicester, and Edinburgh
              24/7 across AEST, AEDT, AWST, GMT, and BST.
            </p>
            <p className={styles.prodPromise}>
              We never write or submit assessed coursework for students. Need a custom
              count? Open our{" "}
              <Link href="/calculator/" style={{ textDecoration: "underline", color: "var(--vermilion-deep)" }}>
                Price Calculator
              </Link>{" "}
              for instant estimates in AUD, GBP, NZD, USD, CAD, or INR.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <span className="eyebrow">
            <span className="eyebrowDot" />
            Shop FAQ
          </span>
          <h2 className={styles.h2} style={{ marginBottom: "1.25rem" }}>
            Shop Frequently Asked Questions
          </h2>
          <FaqAccordion items={SHOP_FAQS} />
        </div>
      </section>
    </>
  );
}
