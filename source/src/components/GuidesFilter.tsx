"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { StudyGuide } from "@/data/guides";
import styles from "@/components/RegionHub.module.css";

const FILTERS = ["All", "Australia", "United Kingdom", "AU & UK", "Referencing"] as const;

export type GuideCardItem = Pick<
  StudyGuide,
  "slug" | "title" | "metaTitle" | "excerpt" | "region" | "category" | "readTime" | "image" | "imageAlt"
>;

export default function GuidesFilter({ guides }: { guides: GuideCardItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchFilter =
        filter === "All" ||
        (filter === "Referencing" ? g.category === "Referencing" : g.region === filter);
      const matchQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.metaTitle.toLowerCase().includes(q) ||
        g.excerpt.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [guides, filter, query]);

  return (
    <div>
      <div className={styles.gfBar}>
        <div className={styles.gfPills}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`${styles.gfBtn} ${filter === f ? styles.gfBtnActive : ""}`}
            >
              {f}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AGLC4, OSCOLA, Gibbs..."
          aria-label="Search study guides"
          className={styles.gfSearch}
        />
      </div>

      <div className={styles.grid2}>
        {filtered.map((g) => (
          <article key={g.slug} className={`${styles.card} ${styles.gfCard}`}>
            <div className={styles.gfImgWrap}>
              <img src={g.image} alt={g.imageAlt} width={1200} height={675} loading="lazy" className={styles.gfImg} />
            </div>
            <div className={styles.gfBody}>
              <span className={styles.cardTag}>
                {g.region} · {g.category} · {g.readTime}
              </span>
              <p className={styles.cardTitle}>
                <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                  {g.metaTitle}
                </Link>
              </p>
              <p className={styles.cardText}>{g.excerpt}</p>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={styles.gfEmpty}>
          No guides matched your search. Try clearing the filter or searching for &ldquo;Harvard&rdquo;, &ldquo;APA&rdquo;, or &ldquo;nursing&rdquo;.
        </p>
      )}
    </div>
  );
}
