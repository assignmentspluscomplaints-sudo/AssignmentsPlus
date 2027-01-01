import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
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
            <Link href="/services">Services</Link>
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
            <Link href="/contact" className="btnPrimary">Book This Desk &rarr;</Link>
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
            <p className={styles.prodPromise}>
              Every booking through the <strong>{svc.title}</strong> desk follows our
              transparent four-stage ethical workflow: brief and rubric intake confirming
              your exact AUD or GBP estimate in writing, line-by-line review mapped to
              Australian (Go8, ATN, TAFE, High Distinction) or UK (Russell Group, Post-92,
              First-Class/2:1) grading criteria, language and referencing checks across{" "}
              {svc.referencing.join(", ")}, and 7 days of free follow-up clarification on
              any margin comment. All correspondence stays encrypted over HTTPS and strictly
              confidential — we never share briefs or drafts with third parties or public
              AI-training repositories, and you retain full authorship over every revision.
            </p>
          </div>
        </div>
      </section>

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

      {relatedGuides.length > 0 && (
        <section className={styles.sectionAlt}>
          <div className="container">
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
