import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { PRODUCT_CATEGORIES, SHOPPING_PRODUCTS } from "@/data/products";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/sitemap/`;

export const metadata: Metadata = {
  title: {
    absolute: "HTML Sitemap — All Pages & Guides | AssignmentsPlus",
  },
  description:
    "Browse every single page indexed on AssignmentsPlus: Australia & UK hubs, Umesh Kumar founder profile, calculator, 16 services, 12 study guides, 50 Google Shopping packages, policies & XML feeds.",
  alternates: { canonical: PAGE_URL },
};

const CORE_LINKS = [
  { href: "/", label: "Home — Kinetic Academic Studio" },
  { href: "/australia/", label: "Australia Hub (en-AU · AUD)" },
  { href: "/uk/", label: "United Kingdom Hub (en-GB · GBP)" },
  { href: "/umesh-kumar/", label: "Umesh Kumar — Official Founder Profile" },
  { href: "/shop/", label: "Shop — 50 Fixed-Price Packages" },
  { href: "/calculator/", label: "Live Multi-Currency Price Calculator" },
  { href: "/services/", label: "All 16 Specialist Service Desks" },
  { href: "/guides/", label: "All 12 AU & UK Study Guides" },
  { href: "/about/", label: "About & Academic Integrity Charter" },
  { href: "/contact/", label: "Contact & Confidential Booking" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/refund-policy/", label: "Refund & Revision Policy" },
];

export default function HtmlSitemapPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Sitemap", path: "/sitemap" },
  ]);

  const totalPages = CORE_LINKS.length + SERVICES.length + STUDY_GUIDES.length + SHOPPING_PRODUCTS.length + 1;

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
          <div className={styles.grid2}>
            <div className={styles.card}>
              <span className={styles.cardTag}>Core Pages ({CORE_LINKS.length})</span>
              <h2 className={styles.cardTitle}>Main Hubs &amp; Policies</h2>
              <ul className={styles.smList}>
                {CORE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.smLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.card}>
              <span className={styles.cardTag}>Service Desks ({SERVICES.length})</span>
              <h2 className={styles.cardTitle}>All Academic Support Desks</h2>
              <ul className={styles.smList}>
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/`} className={styles.smLink}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.card}>
            <span className={styles.cardTag}>Study Guides ({STUDY_GUIDES.length})</span>
            <h2 className={styles.cardTitle}>Authored AU &amp; UK Guides (by Umesh Kumar)</h2>
            <ul className={styles.smGridList}>
              {STUDY_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}/`} className={styles.smLink}>
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">
              <span className="eyebrowDot" />
              Google Shopping Catalog ({SHOPPING_PRODUCTS.length} Packages)
            </span>
            <h2 className={styles.h2}>All 50 Fixed-Price Packages</h2>
            <div className={styles.grid2}>
              {PRODUCT_CATEGORIES.map((cat) => {
                const list = SHOPPING_PRODUCTS.filter((p) => p.category === cat);
                return (
                  <div key={cat} className={styles.card}>
                    <span className={styles.cardTag}>{cat} ({list.length})</span>
                    <ul className={styles.smList}>
                      {list.map((p) => (
                        <li key={p.sku}>
                          <Link href={`/shop/${p.slug}/`} className={styles.smLink}>
                            {p.name}
                          </Link>{" "}
                          <span className={`mono ${styles.smPrice}`}>
                            — ${p.priceAud.toFixed(2)} AUD / £{p.priceGbp.toFixed(2)} GBP
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={styles.prodPanel} style={{ marginTop: 0 }}>
            <h2 className={styles.prodPanelH2}>How to Navigate AssignmentsPlus</h2>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Every public page listed in this HTML sitemap returns a clean HTTP 200 status
              code with a self-referencing canonical URL, trailing-slash normalization, and
              no query-string duplicates. Australian university students looking for AUD
              estimates, High Distinction rubric feedback, AGLC4 legal citation audits, or
              APA 7th and Australian Harvard checklists should begin on the Australia Hub.
              United Kingdom learners preparing First-Class or 2:1 essays, Masters
              dissertations, OSCOLA problem questions, or Cite Them Right Harvard checks
              should start on the UK Hub. To calculate custom pricing from 250 to 50,000
              words or 1 to 200 PowerPoint slides across six currencies, visit the live
              Price Calculator or reserve one of our 50 fixed-price coaching packages in
              the Shop. All study guides are authored and reviewed under founder Umesh
              Kumar with strict TEQSA and QAA ethical authorship standards. Every enquiry
              submitted via our Contact page stays encrypted over HTTPS and strictly
              confidential, with 7 days of free follow-up clarification on any tutor
              margin comment delivered across Australian and British time zones.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
