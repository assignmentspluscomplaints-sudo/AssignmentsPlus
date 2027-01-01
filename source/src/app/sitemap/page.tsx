import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { SHOPPING_PRODUCTS } from "@/data/products";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import SitemapDirectory from "@/components/SitemapDirectory";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/sitemap/`;

export const metadata: Metadata = {
  title: {
    absolute: "HTML Sitemap — All Pages & Guides | AssignmentsPlus",
  },
  description:
    "Complete directory of AssignmentsPlus pages: AU & UK hubs, founder profile, calculator, 16 services, 12 guides, 50 coaching packages & policies.",
  alternates: { canonical: PAGE_URL },
};

export default function HtmlSitemapPage() {
  const totalPages = 13 + SERVICES.length + STUDY_GUIDES.length + SHOPPING_PRODUCTS.length + 1;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "HTML Sitemap — AssignmentsPlus",
        description:
          "Complete directory of all AssignmentsPlus regional hubs, specialist desks, study guides, coaching packages, and policies.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap/" },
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
            <span className="breadcrumbCurrent">HTML Sitemap</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Complete Crawl Index · {totalPages} HTML Pages
          </span>
          <h1 className={styles.title}>
            Every page on <span className="serifItalic">AssignmentsPlus.</span>
          </h1>
          <p className={styles.lead}>
            Full human- and crawler-friendly directory so search engines and AI agents
            discover every regional hub, service, guide, and calculator-priced package.
            Machine-readable feeds are advertised via HTTP Link headers and robots.txt.
          </p>

          <div className={styles.pillRow}>
            <code className={styles.pill}>/sitemap.xml ({totalPages} URLs)</code>
            <code className={styles.pill}>/sitemap-images.xml</code>
            <code className={styles.pill}>/google-shopping.xml (AU)</code>
            <code className={styles.pill}>/google-shopping-uk.xml (UK)</code>
            <code className={styles.pill}>/llms.txt</code>
            <code className={styles.pill}>/rss.xml</code>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.smStack}`}>
          <SitemapDirectory />

          <div className={styles.prodPanel} style={{ marginTop: 0 }}>
            <h2 className={styles.prodPanelH2}>How to Navigate AssignmentsPlus</h2>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              Every public page listed above returns HTTP 200 with a self-referencing
              canonical URL, clean trailing-slash normalization, and zero query-string
              duplicates.
            </p>
            <h3 className={styles.cardTitle} style={{ marginTop: "1rem" }}>
              Australian &amp; United Kingdom Hubs
            </h3>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              Australian learners seeking AUD quotes, High Distinction feedback, AGLC4
              legal checks, or APA 7th and AU Harvard guides should start on the Australia
              Hub.
            </p>
            <p className={styles.prodPromise}>
              UK students preparing First-Class or 2:1 essays, Masters dissertations,
              OSCOLA problem questions, or Cite Them Right Harvard checks should begin on
              the UK Hub.
            </p>
            <h3 className={styles.cardTitle} style={{ marginTop: "1rem" }}>
              Pricing, Packages &amp; Confidentiality
            </h3>
            <p className={styles.prodPromise} style={{ marginTop: "0.35rem" }}>
              Use the live Price Calculator for custom counts from 250 to 50,000 words or
              1 to 200 PPTX slides across six currencies, or browse the 50 fixed Shop
              packages.
            </p>
            <p className={styles.prodPromise}>
              All guides are authored under founder Umesh Kumar with TEQSA and QAA ethics.
              Every Contact enquiry stays encrypted over HTTPS with 7 days of free
              clarification on margin comments.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
