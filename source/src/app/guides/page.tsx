import type { Metadata } from "next";
import Link from "next/link";
import { STUDY_GUIDES } from "@/data/guides";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/config";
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
        height: 630,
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
          <GuidesFilter
            guides={STUDY_GUIDES.map((g) => ({
              slug: g.slug,
              title: g.title,
              excerpt: g.excerpt,
              region: g.region,
              category: g.category,
              readTime: g.readTime,
              image: g.image,
              imageAlt: g.imageAlt,
            }))}
          />
        </div>
      </section>
    </>
  );
}
