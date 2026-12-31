import type { Metadata } from "next";
import Link from "next/link";
import { STUDY_GUIDES } from "@/data/guides";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
import GuidesFilter from "@/components/GuidesFilter";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/guides/`;

export const metadata: Metadata = {
  title: "AU & UK Study Guides, Referencing & Academic Writing Library",
  description:
    "Free answer-first study guides authored by Umesh Kumar covering AGLC4, OSCOLA, APA 7th, Australian vs. UK Cite Them Right Harvard, Gibbs nursing reflections, MBA reports & Turnitin checklists.",
  alternates: { canonical: PAGE_URL },
};

export default function GuidesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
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
            <span className="breadcrumbCurrent">Study Guides</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            Free Resource Library · Written by Umesh Kumar
          </span>
          <h1 className={styles.title}>
            Sharp, answer-first <span className="serifItalic">study guides.</span>
          </h1>
          <p className={styles.lead}>
            Practical Australian and UK referencing playbooks, work-study schedules,
            dissertation sprint plans, and Turnitin proofreading checklists — built for
            fast clarity.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <GuidesFilter guides={STUDY_GUIDES} />
        </div>
      </section>
    </>
  );
}
