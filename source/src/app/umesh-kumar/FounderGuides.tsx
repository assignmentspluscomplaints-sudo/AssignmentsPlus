"use client";

import Link from "next/link";
import { STUDY_GUIDES } from "@/data/guides";
import styles from "@/app/umesh-kumar/page.module.css";

export default function FounderGuides() {
  return (
    <div className={styles.guideList}>
      {STUDY_GUIDES.map((g) => (
        <article key={g.slug} className={styles.guideLinkCard}>
          <div>
            <span
              className="mono"
              style={{
                fontSize: "0.68rem",
                color: "var(--vermilion)",
                textTransform: "uppercase",
              }}
            >
              {g.region} · {g.category}
            </span>
            <div style={{ fontWeight: 700, fontSize: "0.98rem", marginTop: "0.2rem" }}>
              <Link href={`/guides/${g.slug}/`} className={styles.stretchedLink}>
                {g.metaTitle}
              </Link>
            </div>
          </div>
          <span aria-hidden="true">&rarr;</span>
        </article>
      ))}
    </div>
  );
}
