import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOPPING_PRODUCTS, getProductBySlug } from "@/data/products";
import { SITE, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export function generateStaticParams() {
  return SHOPPING_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Package Not Found" };
  const url = `${SITE_URL}/shop/${p.slug}/`;
  return {
    title: `${p.name} — AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}`,
    description: p.shortDesc,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.name} | AssignmentsPlus`,
      description: `${p.shortDesc} Price: AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
      url,
      type: "website",
      images: [{ url: `${SITE_URL}${p.image}`, alt: p.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();

  const url = `${SITE_URL}/shop/${p.slug}/`;
  const contactHref = `/contact/?type=${encodeURIComponent(p.name)}&level=${encodeURIComponent(p.levelLabel)}&count=${p.wordCount}&unit=${p.unit}&deadline=${encodeURIComponent(p.deadlineLabel)}&currency=AUD&estimate=${encodeURIComponent(`$${p.priceAud.toFixed(2)}`)}`;
  const related = SHOPPING_PRODUCTS.filter(
    (x) => x.category === p.category && x.slug !== p.slug
  ).slice(0, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: p.name,
        description: p.longDesc,
        sku: p.sku,
        mpn: p.sku,
        image: [`${SITE_URL}${p.image}`],
        category: p.category,
        brand: {
          "@type": "Brand",
          name: SITE.name,
        },
        offers: [
          {
            "@type": "Offer",
            url,
            priceCurrency: "AUD",
            price: p.priceAud.toFixed(2),
            priceValidUntil: "2027-12-31",
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "Australia" },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "AUD" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "AU" },
            },
          },
          {
            "@type": "Offer",
            url,
            priceCurrency: "GBP",
            price: p.priceGbp.toFixed(2),
            priceValidUntil: "2027-12-31",
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "United Kingdom" },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "GBP" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "GB" },
            },
          },
        ],
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: p.name, path: `/shop/${p.slug}` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <section className={styles.section}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop">Shop</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">{p.sku}</span>
          </nav>

          <div className={styles.contactGrid} style={{ gap: "2.5rem" }}>
            <div>
              <div
                style={{
                  borderRadius: "var(--r-lg)",
                  overflow: "hidden",
                  border: "1px solid var(--rule-strong)",
                  marginBottom: "1.6rem",
                  background: "#f6f6f8",
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }}
                />
              </div>

              <span className="eyebrow">
                <span className="eyebrowDot" />
                {p.category} · SKU {p.sku}
              </span>
              <h1
                style={{
                  fontSize: "clamp(1.65rem, 3.6vw, 2.85rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                  margin: "0.6rem 0 1rem",
                }}
              >
                {p.name}
              </h1>
              <p style={{ fontSize: "1rem", color: "var(--graphite)", lineHeight: 1.7 }}>
                {p.longDesc}
              </p>

              <div
                style={{
                  marginTop: "1.75rem",
                  padding: "clamp(1.1rem, 2.5vw, 1.4rem)",
                  borderRadius: "var(--r-md)",
                  border: "1px solid var(--rule)",
                  background: "#f9f9fb",
                }}
              >
                <h2 style={{ fontSize: "1.05rem", margin: "0 0 0.75rem" }}>
                  What&apos;s Included
                </h2>
                <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.45rem", fontSize: "0.94rem", color: "var(--ink-soft)" }}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p style={{ margin: "1rem 0 0", fontSize: "0.82rem", color: "var(--muted)" }}>
                  {SITE.ethicalPromise}
                </p>
              </div>
            </div>

            <aside className={styles.productAside}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  paddingBottom: "0.8rem",
                  borderBottom: "1px dashed var(--rule-strong)",
                }}
              >
                <span>Calculator-Synced Price</span>
                <span style={{ color: "var(--emerald)", fontWeight: 700 }}>In Stock · Digital</span>
              </div>

              <div style={{ margin: "1.1rem 0 0.4rem", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.55rem" }}>
                <span style={{ fontSize: "clamp(2.1rem, 6vw, 2.65rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
                  ${p.priceAud.toFixed(2)}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.9rem", color: "var(--muted)" }}>
                  AUD
                </span>
              </div>
              <p style={{ margin: "0 0 1rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--graphite)", lineHeight: 1.55 }}>
                <span style={{ textDecoration: "line-through", color: "var(--muted)" }}>
                  AUD ${p.originalPriceAud.toFixed(2)}
                </span>{" "}
                · Save {p.discountPercent}% ·{" "}
                <strong>GBP £{p.priceGbp.toFixed(2)}</strong> · INR ₹{p.priceInr.toFixed(0)}
              </p>

              <div
                style={{
                  borderTop: "1px solid var(--rule)",
                  borderBottom: "1px solid var(--rule)",
                  padding: "0.85rem 0",
                  marginBottom: "1.25rem",
                  display: "grid",
                  gap: "0.45rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.76rem",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.25rem 0.75rem" }}>
                  <span style={{ color: "var(--muted)" }}>Volume</span>
                  <strong>{p.wordCount.toLocaleString()} {p.unit}</strong>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.25rem 0.75rem" }}>
                  <span style={{ color: "var(--muted)" }}>Level</span>
                  <strong>{p.levelLabel}</strong>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.25rem 0.75rem" }}>
                  <span style={{ color: "var(--muted)" }}>Turnaround</span>
                  <strong>{p.deadlineLabel}</strong>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.25rem 0.75rem" }}>
                  <span style={{ color: "var(--muted)" }}>Delivery</span>
                  <strong>Digital ($0.00 shipping)</strong>
                </div>
              </div>

              <div style={{ display: "grid", gap: "0.65rem" }}>
                <Link href={contactHref} className="btnAccent" style={{ width: "100%" }}>
                  Book This Package &rarr;
                </Link>
                <Link href="/calculator" className="btnOutline" style={{ width: "100%" }}>
                  Customize Word / Slide Count
                </Link>
              </div>
              <p style={{ margin: "0.9rem 0 0", fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--muted)", textAlign: "center" }}>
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
                <Link key={r.sku} href={`/shop/${r.slug}/`} data-tilt className={styles.card}>
                  <span className={styles.cardTag}>
                    {r.wordCount.toLocaleString()} {r.unit} · {r.deadlineLabel}
                  </span>
                  <h3 className={styles.cardTitle}>{r.name}</h3>
                  <p className={styles.cardText}>
                    <strong>AUD ${r.priceAud.toFixed(2)}</strong> · GBP £{r.priceGbp.toFixed(2)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
