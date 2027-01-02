import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactPersonNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import AboutSections from "@/components/AboutSections";
import AdsConversion from "@/components/AdsConversion";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/about/`;

export const metadata: Metadata = {
  title: {
    absolute: "About AssignmentsPlus — Academic Integrity Charter",
  },
  description:
    "About AssignmentsPlus: TEQSA & QAA-aligned ethical academic support, founder Umesh Kumar, and our sister platform Help With My Assignments.",
  alternates: { canonical: PAGE_URL },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      buildCompactPersonNode(),
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#aboutpage`,
        url: PAGE_URL,
        name: "About AssignmentsPlus — Academic Integrity Charter",
        description:
          "TEQSA & QAA-aligned ethical academic support, founder Umesh Kumar, and sister platform Help With My Assignments.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/umesh-kumar/#person` },
        inLanguage: "en",
        dateModified: "2027-01-01",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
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
            <span className="breadcrumbCurrent">About</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Ethical Academic Integrity Charter
          </span>
          <h1 className={styles.title}>
            Built to make you a <span className="serifItalic">stronger</span> author.
          </h1>
          <p className={styles.lead}>
            AssignmentsPlus was built to make you a stronger, more confident author. {SITE.ethicalPromise}
          </p>
        </div>
      </section>

      <AboutSections />
      <AdsConversion sendTo="AW-17873267812/5QEfCJHauNodEOTY0cpC" />
    </>
  );
}
