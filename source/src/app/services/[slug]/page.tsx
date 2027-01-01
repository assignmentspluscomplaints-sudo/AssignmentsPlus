import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SERVICE_EXAMPLES } from "@/data/serviceExamples";
import { getProductBySlug } from "@/data/products";
import { getGuideBySlug } from "@/data/guides";
import StudioCalculator from "@/components/StudioCalculator";
import { FaqAccordion } from "@/components/HomeInteractive";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
} from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

function trimMetaDesc(text: string, maxLen = 154): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const cut = sliced.lastIndexOf(" ");
  return `${(cut > 80 ? sliced.slice(0, cut) : sliced).replace(/[,;:\s]+$/, "")}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found" };
  const url = `${SITE_URL}/services/${svc.slug}/`;
  const metaDesc = trimMetaDesc(
    `${svc.summary} From AUD $${svc.startingAud.toFixed(2)} / £${(svc.startingAud * 0.52).toFixed(2)}.`
  );
  const pageTitle = svc.shortTitle.toLowerCase().includes("feedback")
    ? `${svc.shortTitle} & Review (AU & UK)`
    : `${svc.shortTitle} Feedback (AU & UK)`;
  return {
    title: pageTitle,
    description: metaDesc,
    keywords: svc.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${svc.title} (Australia & UK) | AssignmentsPlus`,
      description: metaDesc,
      url,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/blog/campus.webp`,
          width: 1200,
          height: 675,
          alt: `${svc.title} — AssignmentsPlus Australia & UK`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | AssignmentsPlus`,
      description: metaDesc,
      images: [`${SITE_URL}/images/blog/campus.webp`],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const url = `${SITE_URL}/services/${svc.slug}/`;
  const relatedGuides = svc.relatedGuideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const example = SERVICE_EXAMPLES[svc.slug];
  const featuredProducts = (example?.featuredShopSlugs || [])
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const siblingServices = (example?.siblings || [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: svc.title,
        description: svc.summary,
        serviceType: svc.category,
        provider: { "@id": `${SITE_URL}/#organization` },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: "Australian and UK undergraduate and postgraduate university students",
        },
        areaServed: [
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        offers: [
          {
            "@type": "Offer",
            priceCurrency: "AUD",
            price: svc.startingAud.toFixed(2),
            url: `${SITE_URL}/calculator/`,
            areaServed: { "@type": "Country", name: "Australia" },
          },
          {
            "@type": "Offer",
            priceCurrency: "GBP",
            price: (svc.startingAud * 0.52).toFixed(2),
            url: `${SITE_URL}/calculator/`,
            areaServed: { "@type": "Country", name: "United Kingdom" },
          },
        ],
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: svc.shortTitle, path: `/services/${svc.slug}/` },
        ],
        "",
        false
      ),
      ...(svc.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: svc.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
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
            <Link href="/services/">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">{svc.shortTitle}</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            {svc.category} Desk · From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)}
          </span>
          <h1 className={styles.title}>{svc.title}</h1>
          <p className={styles.lead}>{svc.summary}</p>

          <div className={styles.pillRow}>
            {svc.referencing.map((r) => (
              <span key={r} className={styles.pill}>{r}</span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a href="#svc-calc" className="btnAccent">Calculate Estimate &darr;</a>
            <Link href="/contact/" className="btnPrimary">Book This Desk &rarr;</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid2}>
            <div className={styles.card}>
              <span className={styles.cardTag}>Australia · en-AU</span>
              <h2 className={styles.cardTitle}>Australian University Alignment</h2>
              <p className={styles.cardText}>{svc.auFocus}</p>
            </div>
            <div className={styles.card}>
              <span className={styles.cardTag}>United Kingdom · en-GB</span>
              <h2 className={styles.cardTitle}>UK University Alignment</h2>
              <p className={styles.cardText}>{svc.ukFocus}</p>
            </div>
          </div>

          {example && (
            <div className={styles.prodPanel} style={{ marginTop: "2rem" }}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Illustrative Feedback Example
              </span>
              <h2 className={styles.prodPanelH2} style={{ marginTop: "0.45rem" }}>
                {example.label}
              </h2>
              <div className={styles.grid3} style={{ marginTop: "0.85rem" }}>
                <div className={styles.card}>
                  <span className={styles.cardTag}>Original Draft Excerpt</span>
                  <p className={styles.cardText}>{example.before}</p>
                </div>
                <div className={styles.card}>
                  <span className={styles.cardTag}>Tutor Margin Note</span>
                  <p className={styles.cardText}>{example.comment}</p>
                </div>
                <div className={styles.card}>
                  <span className={styles.cardTag}>Revised Direction</span>
                  <p className={styles.cardText}>{example.after}</p>
                </div>
              </div>
            </div>
          )}

          <div style={{ marginTop: "2.25rem", background: "var(--paper-card)", border: "1.5px solid var(--ink)", borderRadius: "var(--r-md)", padding: "1.65rem" }}>
            <span className="eyebrow">
              <span className="eyebrowDot" />
              What You Receive
            </span>
            <h2 className={styles.h2} style={{ marginTop: "0.5rem" }}>Ethical deliverables</h2>
            <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "grid", gap: "0.55rem", fontSize: "0.98rem" }}>
              {svc.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p style={{ margin: "1.15rem 0 0", fontSize: "0.86rem", color: "var(--muted)" }}>
              {SITE.ethicalPromise}
            </p>
            <h3 className={styles.cardTitle} style={{ marginTop: "1.35rem" }}>
              Four-Stage {svc.shortTitle} Review Workflow
            </h3>
            <ol style={{ margin: "0.55rem 0 0", paddingLeft: "1.25rem", display: "grid", gap: "0.45rem", fontSize: "0.94rem", color: "var(--graphite)", lineHeight: 1.55 }}>
              <li><strong>Brief &amp; Rubric Intake:</strong> Share prompt, rubric, and draft so we confirm your AUD or GBP quote in writing.</li>
              <li><strong>Criteria-Mapped Critique:</strong> Margin notes aligned with AU (Go8, ATN, TAFE, HD) or UK (Russell Group, Post-92, First/2:1) descriptors.</li>
              <li><strong>Language &amp; Citation Audit:</strong> Check AU/UK spelling and pinpoint accuracy across {svc.referencing.join(", ")}.</li>
              <li><strong>Free 7-Day Clarification:</strong> Ask follow-up questions on any tutor comment before final submission.</li>
            </ol>
          </div>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className={styles.sectionAlt}>
          <div className="container">
            <span className="eyebrow">
              <span className="eyebrowDot" />
              Fixed-Price Packages
            </span>
            <h2 className={styles.h2}>Popular {svc.shortTitle} Packages</h2>
            <div className={styles.grid3}>
              {featuredProducts.map((fp) => (
                <article key={fp.sku} className={styles.card}>
                  <span className={styles.cardTag}>
                    {fp.wordCount.toLocaleString()} {fp.unit} · {fp.deadlineLabel}
                  </span>
                  <p className={styles.cardTitle}>
                    <Link href={`/shop/${fp.slug}/`} className={styles.stretchedLink}>
                      {fp.name}
                    </Link>
                  </p>
                  <p className={styles.cardText}>
                    <strong>AUD ${fp.priceAud.toFixed(2)}</strong> · GBP £{fp.priceGbp.toFixed(2)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="svc-calc" className={styles.sectionDark}>
        <div className="container">
          <div style={{ maxWidth: "60ch", marginBottom: "1.75rem" }}>
            <span className="eyebrow" style={{ color: "rgba(246,242,234,0.65)" }}>
              <span className="eyebrowDot" />
              Pre-configured Estimate
            </span>
            <h2 className={styles.h2}>Estimate {svc.shortTitle} in AUD or GBP.</h2>
          </div>
          <StudioCalculator defaultCurrency="AUD" defaultType={svc.pricingType} theme="dark" />
        </div>
      </section>

      {(relatedGuides.length > 0 || siblingServices.length > 0) && (
        <section className={styles.sectionAlt}>
          <div className="container">
            {relatedGuides.length > 0 && (
              <>
                <span className="eyebrow">
                  <span className="eyebrowDot" />
                  Related Study Guides
                </span>
                <h2 className={styles.h2}>Free tutorials by Umesh Kumar</h2>
                <div className={styles.grid2}>
                  {relatedGuides.map((g) => (
                    <article key={g.slug} className={styles.card}>
                      <span className={styles.cardTag}>{g.region} · {g.readTime}</span>
                      <p className={styles.cardTitle}>
                        <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                          {g.metaTitle}
                        </Link>
                      </p>
                      <p className={styles.cardText}>{g.excerpt}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {siblingServices.length > 0 && (
              <div style={{ marginTop: relatedGuides.length > 0 ? "2.25rem" : 0 }}>
                <h3 className={styles.cardTitle} style={{ marginBottom: "0.9rem" }}>
                  Related Specialist Desks
                </h3>
                <div className={styles.grid3}>
                  {siblingServices.map((sib) => (
                    <article key={sib.slug} className={styles.card}>
                      <span className={styles.cardTag}>{sib.category}</span>
                      <p className={styles.cardTitle}>
                        <Link href={`/services/${sib.slug}/`} className={styles.stretchedLink}>
                          {sib.shortTitle}
                        </Link>
                      </p>
                      <p className={styles.cardText}>{sib.summary}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {svc.faqs.length > 0 && (
        <section className={styles.section}>
          <div className="container" style={{ maxWidth: "860px" }}>
            <span className="eyebrow">
              <span className="eyebrowDot" />
              Desk FAQ
            </span>
            <h2 className={styles.h2}>Questions about {svc.shortTitle}</h2>
            <FaqAccordion items={svc.faqs} />
          </div>
        </section>
      )}
    </>
  );
}
