import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { PRODUCT_CATEGORIES, SHOPPING_PRODUCTS } from "@/data/products";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/sitemap/`;

export const metadata: Metadata = {
  title: "Complete HTML Sitemap — All Pages, Services, Guides & 50 Packages",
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
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            <a href="/sitemap.xml" className="btnPrimary">sitemap.xml ({totalPages} URLs)</a>
            <a href="/sitemap-images.xml" className="btnOutline">sitemap-images.xml</a>
            <a href="/google-shopping.xml" className="btnOutline">google-shopping.xml (AU)</a>
            <a href="/google-shopping-uk.xml" className="btnOutline">google-shopping-uk.xml (UK)</a>
            <a href="/llms.txt" className="btnOutline">llms.txt</a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container" style={{ display: "grid", gap: "2.75rem" }}>
          <div className={styles.grid2}>
            <div className={styles.card}>
              <span className={styles.cardTag}>Core Pages ({CORE_LINKS.length})</span>
              <h2 className={styles.cardTitle}>Main Hubs &amp; Policies</h2>
              <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.15rem", display: "grid", gap: "0.42rem", fontSize: "0.93rem" }}>
                {CORE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} style={{ textDecoration: "underline", textDecorationColor: "var(--brand)", textUnderlineOffset: "3px" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.card}>
              <span className={styles.cardTag}>Service Desks ({SERVICES.length})</span>
              <h2 className={styles.cardTitle}>All Academic Support Desks</h2>
              <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.15rem", display: "grid", gap: "0.42rem", fontSize: "0.93rem" }}>
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/`} style={{ textDecoration: "underline", textDecorationColor: "var(--brand)", textUnderlineOffset: "3px" }}>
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
            <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.15rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "0.5rem 1.5rem", fontSize: "0.92rem" }}>
              {STUDY_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}/`} style={{ textDecoration: "underline", textDecorationColor: "var(--brand)", textUnderlineOffset: "3px" }}>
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
                    <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.15rem", display: "grid", gap: "0.42rem", fontSize: "0.89rem" }}>
                      {list.map((p) => (
                        <li key={p.sku}>
                          <Link href={`/shop/${p.slug}/`} style={{ textDecoration: "underline", textDecorationColor: "var(--brand)", textUnderlineOffset: "3px" }}>
                            {p.name}
                          </Link>{" "}
                          <span className="mono" style={{ fontSize: "0.76rem", color: "var(--muted)" }}>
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
        </div>
      </section>
    </>
  );
}
