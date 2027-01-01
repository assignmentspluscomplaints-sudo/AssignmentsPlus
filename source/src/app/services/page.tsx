import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/services/`;

export const metadata: Metadata = {
  title: "16 Academic Support Services (AU & UK)",
  description:
    "16 ethical AU & UK academic support desks: assignment help, essay feedback, coursework, AGLC4/OSCOLA law, nursing, MBA, dissertations & proofreading.",
  keywords: [
    "assignment help Australia",
    "assignment help UK",
    "essay feedback service",
    "coursework help UK",
    "academic proofreading Australia UK",
    "dissertation coaching UK",
    "law AGLC4 OSCOLA support",
    "nursing reflective essay feedback",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "16 Academic Support Services (Australia & UK) | AssignmentsPlus",
    description:
      "Ethical 1-on-1 tutoring, draft feedback, proofreading & referencing audits in AUD and GBP.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus 16 Academic Support Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "16 Academic Support Services | AssignmentsPlus",
    description: "Ethical tutoring, feedback & proofreading across 16 university disciplines (AU & UK).",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
};

export default function ServicesIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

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
            <span className="breadcrumbCurrent">Services</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            16 Specialist Desks · AU &amp; UK
          </span>
          <h1 className={styles.title}>
            Ethical support for <span className="serifItalic">every</span> faculty.
          </h1>
          <p className={styles.lead}>
            Every faculty desk delivers 1-on-1 tutoring, rubric decoding, draft feedback,
            proofreading, and citation audits — tailored to Australian (AUD) and UK
            (GBP) marking criteria. You always keep authorship.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid3}>
            {SERVICES.map((svc) => (
              <article key={svc.slug} className={styles.card}>
                <span className={styles.cardTag}>
                  {svc.category} · From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)}
                </span>
                <p className={styles.cardTitle}>
                  <Link href={`/services/${svc.slug}/`} className={styles.stretchedLink}>
                    {svc.title}
                  </Link>
                </p>
                <p className={styles.cardText}>{svc.summary}</p>
                <div style={{ marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 600 }} aria-hidden="true">
                  View desk &amp; pricing &rarr;
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
