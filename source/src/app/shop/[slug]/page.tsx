import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOPPING_PRODUCTS, getProductBySlug, type ShoppingProduct } from "@/data/products";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
} from "@/lib/config";
import BookPackageButton from "@/components/BookPackageButton";
import styles from "@/components/RegionHub.module.css";

export function generateStaticParams() {
  return SHOPPING_PRODUCTS.map((p) => ({ slug: p.slug }));
}

const PRODUCT_TITLE_MAP: Record<string, string> = {
  "5-slide-pptx-presentation-coaching": "5-Slide PPTX Design Coaching",
  "8-slide-pptx-presentation-coaching": "8-Slide PPTX Coaching & Speaker Notes",
  "10-slide-pptx-presentation-coaching": "10-Slide PPTX Coaching & Review",
  "12-slide-pptx-presentation-coaching": "12-Slide PPTX Coaching & Review",
  "15-slide-pptx-presentation-coaching": "15-Slide PPTX Coaching & Visual Audit",
  "20-slide-pptx-presentation-coaching": "20-Slide PPTX Structure Coaching",
  "25-slide-pptx-presentation-coaching": "25-Slide PPTX Extended Deck Coaching",
  "30-slide-pptx-presentation-coaching": "30-Slide PPTX Full Showcase Coaching",
  "10-slide-pptx-masters-7-days": "10-Slide Masters MBA Deck Coaching",
  "12-slide-pptx-express-48-hours": "12-Slide PPTX Express 48h Review",
  "1000-word-essay-feedback-coaching": "1,000-Word Essay Feedback & Editing",
  "1500-word-essay-feedback-coaching": "1,500-Word Essay Structure Coaching",
  "2000-word-essay-feedback-coaching": "2,000-Word Essay & Citation Audit",
  "2500-word-essay-feedback-coaching": "2,500-Word Critical Essay Feedback",
  "3000-word-essay-feedback-coaching": "3,000-Word Extended Essay Editing",
  "2000-word-masters-essay-feedback": "2,000-Word Masters Essay Coaching",
  "1500-word-essay-express-48-hours": "1,500-Word Essay 48h Express Review",
  "2000-word-essay-priority-24-hours": "2,000-Word Essay 24h Priority Review",
  "1500-word-law-irac-review": "1,500-Word Law IRAC Problem Review",
  "2000-word-law-aglc4-oscola-feedback": "2,000-Word AGLC4 & OSCOLA Law Review",
  "3000-word-law-research-paper-review": "3,000-Word Law Paper Feedback (AU & UK)",
  "2500-word-masters-law-llm-feedback": "2,500-Word LLM & JD Law Feedback",
  "4000-word-law-dissertation-chapter": "4,000-Word Law Chapter Review",
  "1500-word-law-express-48h": "1,500-Word Law Footnote 48h Audit",
  "1500-word-nursing-gibbs-reflection": "1,500-Word Gibbs Nursing Reflection",
  "2000-word-nursing-care-plan-feedback": "2,000-Word Nursing Care Plan Review",
  "2500-word-nursing-picot-review": "2,500-Word Nursing PICOT Lit Review",
  "3000-word-masters-nursing-feedback": "3,000-Word Masters Healthcare Review",
  "1500-word-nursing-express-48h": "1,500-Word Nursing 48h Draft Check",
  "1500-word-business-case-study": "1,500-Word Business Case Coaching",
  "2000-word-business-case-study": "2,000-Word Business Case Review (AU & UK)",
  "3000-word-business-case-study": "3,000-Word Business Case Audit (AU & UK)",
  "2500-word-mba-strategy-report": "2,500-Word MBA Strategy Coaching",
  "3500-word-mba-analytics-report": "3,500-Word MBA Analytics Review",
  "5000-word-mba-capstone-coaching": "5,000-Word MBA Capstone Coaching",
  "1000-word-coursework-support": "1,000-Word Coursework Proofreading",
  "2000-word-coursework-support": "2,000-Word Coursework Guidance",
  "2000-word-research-paper-guidance": "2,000-Word Research Synthesis Review",
  "3000-word-research-paper-guidance": "3,000-Word Research Paper Audit",
  "4000-word-research-paper-masters": "4,000-Word Masters Research Review",
  "1500-word-programming-code-review": "Code Review Coaching (1,500-Word Eq.)",
  "2500-word-computer-science-report": "2,500-Word CS & AI Report Review",
  "2000-word-engineering-report-review": "2,000-Word Engineering Design Review",
  "3000-word-engineering-report-review": "3,000-Word Engineering Report Review",
  "4000-word-engineering-masters-report": "4,000-Word Masters Engineering Review",
  "1500-word-science-lab-report-review": "1,500-Word Science & Psych Lab Review",
  "5000-word-dissertation-chapter-coaching": "5,000-Word Dissertation Coaching",
  "8000-word-dissertation-coaching": "8,000-Word Undergrad Dissertation",
  "12000-word-masters-dissertation-coaching": "12,000-Word Masters Dissertation",
  "15000-word-phd-thesis-chapter-review": "15,000-Word PhD Thesis Review",
};

function buildCleanProductTitle(p: ShoppingProduct): string {
  const base = PRODUCT_TITLE_MAP[p.slug] || p.name;
  return `${base} | ${SITE.name}`;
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
      absolute: buildCleanProductTitle(p),
    },
    description: `${p.shortDesc} AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.name} | AssignmentsPlus`,
      description: `${p.shortDesc} Price: AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
      url,
      type: "website",
      images: [{ url: `${SITE_URL}${p.image}`, width: 1200, height: 675, alt: p.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: buildCleanProductTitle(p),
      description: `${p.shortDesc} AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
      images: [`${SITE_URL}${p.image}`],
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
      buildCompactOrgNode(),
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
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "AU",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 7,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
            },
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
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "GB",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 7,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
            },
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
                <img src={p.image} alt={p.name} width={1200} height={675} className={styles.prodImg} />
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
                  After you reserve <strong>{p.name}</strong> ({p.wordCount.toLocaleString()} {p.unit}, {p.levelLabel}, {p.deadlineLabel} window), share your prompt, grading rubric, and working draft via our confidential booking desk.
                </p>
                <p className={styles.prodPromise}>
                  A specialist familiar with Australian (Go8, ATN, TAFE, HD, AGLC4, APA 7th, AU Harvard) and UK (Russell Group, Post-92, First-Class/2:1, OSCOLA, Cite Them Right Harvard) standards reviews your draft line by line.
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
                  Need a different word count, slide count, or turnaround speed? Use our
                  interactive Price Calculator to adjust volume from 250 to 50,000 words
                  or 1 to 200 slides in AUD, GBP, NZD, USD, CAD, or INR.
                </p>
                <p className={styles.prodPromise}>
                  Bookings cancelled before review begins qualify for a full refund under
                  our Refund &amp; Revision Policy, and you keep 100% authorship under
                  TEQSA and QAA standards.
                </p>
                <p className={styles.prodPromise}>
                  Need subject-specific guidance before booking? Explore our free answer-first study guides written by founder Umesh Kumar covering referencing accuracy, critical analysis structure, reflective writing models, and Turnitin proofreading checklists tailored to working Australian and British students.
                </p>
                <p className={styles.prodPromise}>
                  Before delivery, every {p.levelLabel.toLowerCase()} {p.category.toLowerCase()} review checks spelling consistency (Australian versus British English), clear paragraph transitions, academic register, and Turnitin paraphrase readiness across your {p.wordCount.toLocaleString()} {p.unit}. Because notes arrive as editable comments rather than rewritten assessments, you build stronger writing habits while meeting university integrity rules across Australia (TEQSA) and the United Kingdom (QAA).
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
