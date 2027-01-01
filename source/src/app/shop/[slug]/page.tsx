import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOPPING_PRODUCTS, getProductBySlug, type ShoppingProduct } from "@/data/products";
import { SITE, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import BookPackageButton from "@/components/BookPackageButton";
import styles from "@/components/RegionHub.module.css";

export function generateStaticParams() {
  return SHOPPING_PRODUCTS.map((p) => ({ slug: p.slug }));
}

function buildCompactProductTitle(p: ShoppingProduct): string {
  // Keep every title unique and <= 58 chars (including " | AssignmentsPlus" = +18 chars)
  const suffix = ` | ${SITE.name}`;
  const maxBase = 58 - suffix.length; // 40 chars max for base
  const cleanName = p.name
    .replace("Presentation Coaching & Design Feedback", "PPTX Coaching")
    .replace("Presentation Coaching & Speaker Notes", "PPTX Notes")
    .replace("Presentation Coaching & Visual Audit", "PPTX Audit")
    .replace("Presentation Coaching & Structure Plan", "PPTX Plan")
    .replace("Presentation Coaching (Extended Deck)", "PPTX Deck")
    .replace("Presentation Coaching (Full Showcase)", "PPTX Showcase")
    .replace("Presentation Coaching & Review", "PPTX Review")
    .replace("Express Presentation Review (48 Hours)", "PPTX 48h")
    .replace("Masters / MBA Deck Coaching (7 Days)", "MBA PPTX 7d")
    .replace("Essay Feedback & Structure Coaching", "Essay Feedback")
    .replace("Essay Feedback & Citation Audit", "Essay Audit")
    .replace("Essay Feedback & Proofreading", "Essay Review")
    .replace("Critical Analysis Essay Feedback", "Critical Essay")
    .replace("Extended Essay Feedback & Editing", "Extended Essay")
    .replace("Masters Essay Coaching & Feedback", "Masters Essay")
    .replace("Essay Express Review (48 Hours)", "Essay 48h")
    .replace("Essay Priority Review (24 Hours)", "Essay 24h")
    .replace("Law IRAC Problem Question Review", "Law IRAC")
    .replace("Law Essay Feedback (AGLC4 / OSCOLA)", "Law Feedback")
    .replace("Law Extended Research Chapter Review", "Law Chapter")
    .replace("Law Footnote & Clarity Audit (48 Hours)", "Law Audit 48h")
    .replace("Nursing Reflection Coaching (Gibbs / Driscoll)", "Nursing Gibbs")
    .replace("Nursing Care Plan & Evidence Review", "Nursing Care")
    .replace("Nursing PICOT & Literature Review", "Nursing PICOT")
    .replace("Masters Healthcare Report Feedback", "Healthcare MS")
    .replace("Nursing Draft Express Check (48 Hours)", "Nursing 48h")
    .replace("Programming & Code Review Coaching (1,500-Word Eq.)", "Code Review 1500w")
    .replace("Computer Science & AI Report Review", "CS & AI Review")
    .replace("Engineering Design Report Review", "Eng Design")
    .replace("Engineering Technical Report Coaching", "Eng Report")
    .replace("Masters Engineering Report Review", "Eng Masters")
    .replace("Science / Psychology Lab Report Review", "Lab Report")
    .replace("Undergraduate Dissertation Review", "UG Dissertation")
    .replace("Dissertation Chapter Coaching", "Diss Chapter")
    .replace("Masters Dissertation Coaching", "MS Dissertation")
    .replace("Doctoral Thesis Review (21+ Days)", "PhD Thesis 21d")
    .replace("MBA Business Analytics Report Review", "MBA Analytics")
    .replace("MBA Strategy Report Coaching", "MBA Strategy")
    .replace("MBA Capstone Project Coaching", "MBA Capstone")
    .replace("Coursework Support & Proofreading", "Coursework")
    .replace("Coursework Guidance & Feedback", "Coursework")
    .replace("Research Paper Synthesis Review", "Research Review")
    .replace("Research Paper Feedback & Audit", "Research Audit")
    .replace("Masters Research Paper Review", "MS Research");

  const withWordCount = cleanName
    .replace(/-Word /, "-w ")
    .replace(/-Slide /, "-s ")
    .replace(/,/g, "");
  const trimmed = withWordCount.length <= maxBase ? withWordCount : `${withWordCount.slice(0, maxBase - 1).trim()}…`;
  return `${trimmed}${suffix}`;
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
    title: {
      absolute: buildCompactProductTitle(p),
    },
    description: `${p.shortDesc} AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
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
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: p.name, path: `/shop/${p.slug}` },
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

          <div className={styles.contactGrid}>
            <div>
              <div className={styles.prodImgFrame}>
                <img src={p.image} alt={p.name} className={styles.prodImg} />
              </div>

              <span className="eyebrow">
                <span className="eyebrowDot" />
                {p.category} · SKU {p.sku}
              </span>
              <h1 className={styles.prodTitle}>{p.name}</h1>
              <p className={styles.prodLead}>{p.longDesc}</p>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>What&apos;s Included</h2>
                <ul className={styles.prodList}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className={styles.prodPromise}>{SITE.ethicalPromise}</p>
              </div>

              <div className={styles.prodPanel}>
                <h2 className={styles.prodPanelH2}>How This {p.category} Package Works</h2>
                <p className={styles.prodPromise} style={{ marginTop: 0 }}>
                  After you reserve <strong>{p.name}</strong> ({p.wordCount.toLocaleString()} {p.unit}, {p.levelLabel}, {p.deadlineLabel} window), share your assessment prompt, grading rubric, and working draft via our confidential booking desk. A specialist familiar with Australian (Go8, ATN, TAFE, High Distinction criteria, AGLC4, APA 7th, Australian Harvard) and UK (Russell Group, Post-92, First-Class/2:1 descriptors, OSCOLA, Cite Them Right Harvard) conventions audits your draft line by line.
                </p>
                <p className={styles.prodPromise}>
                  You receive structured margin commentary explaining where critical analysis, counter-arguments, academic tone, or citation formatting can be strengthened, plus a concise action checklist you apply in your own voice. Every package is delivered digitally with zero shipping cost, strict HTTPS confidentiality, and 7 days of free follow-up clarification on any tutor note so nothing feels ambiguous before submission.
                </p>
                <ul className={styles.prodList} style={{ marginTop: "0.75rem" }}>
                  <li><strong>Step 1 — Brief &amp; Rubric Intake:</strong> Confirm scope, target referencing style, English variant (AU or UK), and turnaround window in writing before review begins.</li>
                  <li><strong>Step 2 — Rubric-Mapped Review:</strong> Check thesis coherence, topic sentences, paragraph-level evidence balance, and marking criteria alignment for {p.levelLabel} level work.</li>
                  <li><strong>Step 3 — Language &amp; Citation Pass:</strong> Flag spelling drift, passive phrasing, punctuation issues, and missing in-text or reference-list details across your {p.wordCount.toLocaleString()} {p.unit}.</li>
                  <li><strong>Step 4 — Free 7-Day Clarification:</strong> Ask follow-up questions on any feedback comment at no extra charge before completing your final independent revision.</li>
                </ul>
                <p className={styles.prodPromise}>
                  Looking for a different word count, slide count, or turnaround speed? Use our interactive multi-currency price calculator to adjust volume from 250 to 50,000 words or 1 to 200 presentation slides in AUD, GBP, NZD, USD, CAD, or INR. Bookings cancelled before review begins qualify for a full refund under our published Refund &amp; Revision Policy, and you always retain 100% authorship in compliance with TEQSA and QAA academic integrity standards.
                </p>
                <p className={styles.prodPromise}>
                  Need subject-specific guidance before booking? Explore our free answer-first study guides written by founder Umesh Kumar covering referencing accuracy, critical analysis structure, reflective writing models, and Turnitin proofreading checklists tailored to working Australian and British students.
                </p>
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
                <Link href="/calculator" className="btnOutline" style={{ width: "100%" }}>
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
