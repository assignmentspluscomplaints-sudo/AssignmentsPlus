"use client";

import Link from "next/link";
import { SHOPPING_PRODUCTS, getProductBySlug, type ShoppingProduct } from "@/data/products";
import { getProductSeoDetail } from "@/data/productSeo";
import { FaqAccordion } from "@/components/HomeInteractive";
import BookPackageButton from "@/components/BookPackageButton";
import { SITE } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

interface ProductDetailBodyProps {
  slug: string;
  parentService: { slug: string; shortTitle: string } | null;
  relatedGuides: { slug: string; metaTitle: string; excerpt: string }[];
}

export default function ProductDetailBody({
  slug,
  parentService,
  relatedGuides,
}: ProductDetailBodyProps) {
  const p = getProductBySlug(slug);
  if (!p) return null;

  const seo = getProductSeoDetail(p);
  const sameCat = SHOPPING_PRODUCTS.filter((x) => x.category === p.category);
  const curIdx = sameCat.findIndex((x) => x.slug === p.slug);
  const related: ShoppingProduct[] = [];
  for (let offset = 1; offset <= 3 && offset < sameCat.length; offset++) {
    related.push(sameCat[(curIdx + offset) % sameCat.length]);
  }

  return (
    <>
      <section className={styles.section}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop/">Shop</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">{p.sku}</span>
          </nav>

          <div className={styles.contactGrid}>
            <div>
              <div className={styles.prodImgFrame}>
                <img src={p.image} alt={p.name} width={1200} height={675} className={styles.prodImg} />
              </div>

              <span className="eyebrow">
                <span className="eyebrowDot" />
                {p.category} · SKU {p.sku}
              </span>
              <h1 className={styles.prodTitle}>{p.name}</h1>
              <p className={styles.prodLead}>{p.longDesc}</p>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>Who This Package Suits</h2>
                <p className={styles.prodPromise} style={{ marginTop: 0 }}>
                  {seo.audience}
                </p>
                <p className={styles.prodPromise}>{seo.deliverableSummary}</p>
              </div>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>Specific Review Checklist</h2>
                <ul className={styles.prodList}>
                  {seo.sectionChecks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>Common Mistakes We Catch</h2>
                <ul className={styles.prodList}>
                  {seo.pitfalls.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.prodPromise}>
                  {SITE.ethicalPromise} Need a custom volume or deadline? Adjust on the{" "}
                  <Link href="/calculator/" style={{ textDecoration: "underline", color: "var(--vermilion-deep)" }}>
                    Price Calculator
                  </Link>
                  {parentService && (
                    <>
                      {" "}or inspect our full{" "}
                      <Link href={`/services/${parentService.slug}/`} style={{ textDecoration: "underline", color: "var(--vermilion-deep)" }}>
                        {parentService.shortTitle} desk
                      </Link>
                    </>
                  )}
                  .
                </p>
              </div>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>What&apos;s Included</h2>
                <ul className={styles.prodList}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              {relatedGuides.length > 0 && (
                <div className={styles.prodPanel}>
                  <h2 className={styles.prodPanelH2}>Helpful Free Guides</h2>
                  <ul className={styles.prodList}>
                    {relatedGuides.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/guides/${g.slug}/`} style={{ textDecoration: "underline", color: "var(--vermilion-deep)" }}>
                          {g.metaTitle}
                        </Link>{" "}
                        — {g.excerpt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ marginTop: "2rem" }}>
                <h2 className={styles.h2} style={{ marginBottom: "1rem" }}>
                  Package FAQ
                </h2>
                <FaqAccordion items={seo.faqs} />
              </div>
            </div>

            <aside className={styles.productAside}>
              <div className={styles.asideHead}>
                <span>Calculator-Synced Price</span>
                <span className={styles.asideStock}>In Stock · Digital</span>
              </div>

              <div className={styles.asidePriceRow}>
                <span className={styles.asidePrice}>${p.priceAud.toFixed(2)}</span>
                <span className={styles.asideCurr}>AUD</span>
              </div>
              <p className={styles.asideSub}>
                <span className={styles.asideStrike}>AUD ${p.originalPriceAud.toFixed(2)}</span>{" "}
                · Save {p.discountPercent}% ·{" "}
                <strong>GBP £{p.priceGbp.toFixed(2)}</strong> · INR ₹{p.priceInr.toFixed(0)}
              </p>

              <div className={styles.asideSpecs}>
                <div className={styles.specRow}>
                  <span className={styles.specKey}>Volume</span>
                  <strong>{p.wordCount.toLocaleString()} {p.unit}</strong>
                </div>
                <div className={styles.specRow}>
                  <span className={styles.specKey}>Level</span>
                  <strong>{p.levelLabel}</strong>
                </div>
                <div className={styles.specRow}>
                  <span className={styles.specKey}>Turnaround</span>
                  <strong>{p.deadlineLabel}</strong>
                </div>
                <div className={styles.specRow}>
                  <span className={styles.specKey}>Delivery</span>
                  <strong>Digital ($0.00 shipping)</strong>
                </div>
              </div>

              <div className={styles.asideActions}>
                <BookPackageButton
                  type={p.name}
                  level={p.levelLabel}
                  count={p.wordCount}
                  unit={p.unit}
                  deadline={p.deadlineLabel}
                  currency="AUD"
                  estimate={`$${p.priceAud.toFixed(2)}`}
                />
                <Link href="/calculator/" className="btnOutline" style={{ width: "100%" }}>
                  Customize Word / Slide Count
                </Link>
              </div>
              <p className={styles.asideFoot}>
                Add +5% referral discount in the calculator or booking note
              </p>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.sectionAlt}>
          <div className="container">
            <span className="eyebrow">
              <span className="eyebrowDot" />
              More in {p.category}
            </span>
            <h2 className={styles.h2}>Related packages</h2>
            <div className={styles.grid3}>
              {related.map((r) => (
                <article key={r.sku} data-tilt className={styles.card}>
                  <span className={styles.cardTag}>
                    {r.wordCount.toLocaleString()} {r.unit} · {r.deadlineLabel}
                  </span>
                  <p className={styles.cardTitle}>
                    <Link href={`/shop/${r.slug}/`} className={styles.stretchedLink}>
                      {r.name}
                    </Link>
                  </p>
                  <p className={styles.cardText}>
                    <strong>AUD ${r.priceAud.toFixed(2)}</strong> · GBP £{r.priceGbp.toFixed(2)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
