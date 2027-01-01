import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import ServicesGrid from "@/components/ServicesGrid";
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "AssignmentsPlus — 16 Academic Support Services (AU & UK)",
        description:
          "Ethical 1-on-1 tutoring, draft feedback, proofreading, and referencing audit desks across 16 university disciplines.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: SERVICES.length,
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/services/${s.slug}/`,
            name: s.title,
          })),
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
          <ServicesGrid />
        </div>
      </section>
    </>
  );
}
