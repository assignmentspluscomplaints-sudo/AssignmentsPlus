"use client";

import Link from "next/link";
import { SERVICES } from "@/data/services";
import styles from "@/components/RegionHub.module.css";

export default function ServicesGrid() {
  return (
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
          <div
            style={{ marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 600 }}
            aria-hidden="true"
          >
            View desk &amp; pricing &rarr;
          </div>
        </article>
      ))}
    </div>
  );
}
