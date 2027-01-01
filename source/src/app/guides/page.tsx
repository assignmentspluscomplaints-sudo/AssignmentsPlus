import type { Metadata } from "next";
import Link from "next/link";
import { STUDY_GUIDES } from "@/data/guides";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactWebsiteNode,
} from "@/lib/config";
import GuidesFilter from "@/components/GuidesFilter";
import styles from "@/components/RegionHub.module.css";

const PAGE_URL = `${SITE_URL}/guides/`;

export const metadata: Metadata = {
  title: "AU & UK Study Guides & Tips",
  description:
    "Free AU & UK undergraduate study guides on AGLC4, OSCOLA, APA 7th, Cite Them Right & Australian Harvard referencing, First-Class essays & Turnitin checks.",
  keywords: [
    "AGLC4 referencing guide Australia",
    "OSCOLA referencing guide UK",
    "APA 7th referencing guide",
    "Cite Them Right Harvard guide",
    "Australian Harvard referencing",
    "first class essay guide UK",
    "high distinction essay tips Australia",
    "Gibbs reflective cycle nursing",
    "Turnitin proofreading checklist",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AU & UK Undergraduate Study Guides | AssignmentsPlus",
    description:
      "Free referencing playbooks (AGLC4, OSCOLA, APA 7th, Harvard), First-Class/HD essay guides & Turnitin checklists.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus AU & UK Study Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AU & UK Study Guides | AssignmentsPlus",
    description: "Free AGLC4, OSCOLA, APA 7th, Harvard & essay structure guides for AU & UK students.",
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
};

export default function GuidesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactWebsiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "AssignmentsPlus AU & UK Study Guides",
        description:
          "Free Australian and UK study guides on AGLC4, OSCOLA, APA 7th, Harvard referencing, essay critique, nursing reflection, and Turnitin checks.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: STUDY_GUIDES.length,
          itemListElement: STUDY_GUIDES.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/guides/${g.slug}/`,
            name: g.title,
          })),
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/" },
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
            Practical, answer-first Australian and UK referencing playbooks, work-study
            schedules, dissertation sprint plans, and Turnitin proofreading checklists —
            built for fast clarity.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <GuidesFilter />
          <div className={styles.prodPanel} style={{ marginTop: "2rem" }}>
            <h2 className={styles.prodPanelH2}>How These AU &amp; UK Study Guides Are Maintained</h2>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Every guide in this library is written and reviewed under founder Umesh
              Kumar specifically for Australian (AGLC4, APA 7th, Australian Harvard,
              TEQSA-aligned) and United Kingdom (OSCOLA, Cite Them Right Harvard, MHRA,
              QAA-aligned) university requirements. Each playbook opens with a direct
              answer-first summary followed by practical rubric examples, citation rules,
              and pre-submission proofreading steps so busy working students can apply
              feedback independently in their own voice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
