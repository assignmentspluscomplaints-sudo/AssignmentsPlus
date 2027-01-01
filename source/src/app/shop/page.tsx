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
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/shop/`;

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
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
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
            <Link href="/calculator" className="btnPrimary">
              Open Custom Calculator &rarr;
            </Link>
            <code className={styles.pill}>Feed AU: /google-shopping.xml</code>
            <code className={styles.pill}>Feed UK: /google-shopping-uk.xml</code>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <ShopCatalog
            products={SHOPPING_PRODUCTS.map((p) => ({
              slug: p.slug,
              sku: p.sku,
              name: p.name,
              category: p.category,
              shortDesc: p.shortDesc,
              image: p.image,
              priceAud: p.priceAud,
              priceGbp: p.priceGbp,
              originalPriceAud: p.originalPriceAud,
              originalPriceGbp: p.originalPriceGbp,
              discountPercent: p.discountPercent,
              wordCount: p.wordCount,
              unit: p.unit,
              deadlineLabel: p.deadlineLabel,
              levelLabel: p.levelLabel,
            }))}
          />
          <div className={styles.prodPanel} style={{ marginTop: "2.25rem" }}>
            <h2 className={styles.prodPanelH2}>How Fixed-Price Coaching Packages Work</h2>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Every package listed in the AssignmentsPlus Shop is priced directly from our
              published multi-currency formula so there are never hidden markups or surprise
              surcharges. Whether you select a 5- to 30-slide PPTX presentation coaching
              deck (starting from ₹120 INR per slide base), an undergraduate essay feedback
              and proofreading pack, an AGLC4 or OSCOLA law citation audit, a nursing
              Gibbs or Driscoll reflection review, an MBA strategy or analytics report, a
              STEM lab report check, or an Honours, Masters, or PhD dissertation chapter
              coaching block, each listing clearly displays both AUD and GBP pricing
              alongside turnaround time and included deliverables.
            </p>
            <p className={styles.prodPromise}>
              Clicking any package opens its dedicated overview page with a complete
              breakdown of what is reviewed, ethical authorship guarantees under TEQSA
              (Australia) and QAA (United Kingdom) guidance, and a confidential booking
              button that carries your selected package, academic level, word or slide
              count, and estimate straight into our HTTPS enquiry form. Every digital
              review carries $0.00 shipping cost, 7 days of free follow-up clarification on
              margin comments, and transparent cancellation protections before review
              begins under our Refund &amp; Revision Policy. If your exact word count,
              deadline, or currency differs from the 50 catalogued options above, use our
              interactive Price Calculator to customize an instant estimate in AUD, GBP,
              NZD, USD, CAD, or INR — including optional +5% referral or returning-student
              savings.
            </p>
            <p className={styles.prodPromise}>
              AssignmentsPlus supports learners across Sydney, Melbourne, Brisbane, Perth,
              Adelaide, London, Manchester, Birmingham, Leeds, Nottingham, Leicester, and
              Edinburgh 24/7 across AEST, AEDT, AWST, GMT, and BST time zones. We never
              complete or submit assessed coursework on behalf of students — every session
              is designed to sharpen your critical evaluation, thesis clarity, academic
              tone, and referencing precision so you submit stronger work in your own voice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
