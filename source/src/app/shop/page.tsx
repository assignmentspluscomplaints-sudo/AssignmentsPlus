import type { Metadata } from "next";
import Link from "next/link";
import { SHOPPING_PRODUCTS } from "@/data/products";
import { SITE, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import ShopCatalog from "@/components/ShopCatalog";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/shop/`;

export const metadata: Metadata = {
  title: "Academic Support Shop — 50 Fixed Packages (PPTX, Essays, Law, Nursing, MBA)",
  description:
    "Browse 50 transparent, calculator-priced ethical academic support packages in AUD and GBP — including 5 to 30 slide PPTX presentation coaching (₹120/slide base), essays, AGLC4/OSCOLA law, nursing, MBA, programming & dissertations.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AssignmentsPlus Shop — 50 Calculator-Priced Packages (AUD & GBP)",
    description:
      "50 transparent academic tutoring, PPTX coaching, essay feedback & dissertation review packages synced directly with our live calculator.",
    url: PAGE_URL,
    type: "website",
  },
};

export default function ShopPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
      ]),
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

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
            <Link href="/calculator" className="btnPrimary">
              Open Custom Calculator &rarr;
            </Link>
            <a href="/google-shopping.xml" className="btnOutline">
              Google Merchant XML (AU · AUD)
            </a>
            <a href="/google-shopping-uk.xml" className="btnOutline">
              Google Merchant XML (UK · GBP)
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <ShopCatalog products={SHOPPING_PRODUCTS} />
        </div>
      </section>
    </>
  );
}
