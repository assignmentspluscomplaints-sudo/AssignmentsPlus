import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/services/`;

export const metadata: Metadata = {
  title: "All 16 Academic Support Services (Australia & UK)",
  description:
    "Explore 16 ethical academic support desks at AssignmentsPlus — law (AGLC4/OSCOLA), nursing, MBA, finance, programming, engineering, dissertations, proofreading & express reviews.",
  alternates: { canonical: PAGE_URL },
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
            Every desk delivers 1-on-1 tutoring, rubric decoding, draft feedback,
            proofreading, and citation audits — tailored to Australian (AUD) and UK
            (GBP) marking criteria. You always keep authorship.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid3}>
            {SERVICES.map((svc) => (
              <Link key={svc.slug} href={`/services/${svc.slug}`} className={styles.card}>
                <span className={styles.cardTag}>
                  {svc.category} · From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)}
                </span>
                <h2 className={styles.cardTitle}>{svc.title}</h2>
                <p className={styles.cardText}>{svc.summary}</p>
                <div style={{ marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 600 }}>
                  View desk &amp; pricing &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
