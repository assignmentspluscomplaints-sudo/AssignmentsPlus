"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { StudyGuide } from "@/data/guides";
import styles from "@/components/RegionHub.module.css";

const FILTERS = ["All", "Australia", "United Kingdom", "AU & UK", "Referencing"] as const;

export default function GuidesFilter({ guides }: { guides: StudyGuide[] }) {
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
        g.excerpt.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [guides, filter, query]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.75rem",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              style={{
                border: "1px solid var(--rule-strong)",
                background: filter === f ? "var(--ink)" : "#ffffff",
                color: filter === f ? "#ffffff" : "var(--ink)",
                borderRadius: "999px",
                padding: "0.48rem 0.9rem",
                minHeight: "38px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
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
          style={{
            border: "1px solid var(--rule-strong)",
            background: "var(--paper-card)",
            borderRadius: "999px",
            padding: "0.62rem 1rem",
            fontSize: "0.92rem",
            width: "100%",
            flex: "1 1 220px",
            maxWidth: "360px",
            minWidth: 0,
            color: "var(--ink)",
          }}
        />
      </div>

      <div className={styles.grid2}>
        {filtered.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className={styles.card}
            style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
          >
            <div style={{ aspectRatio: "16 / 9", overflow: "hidden", borderBottom: "1px solid var(--rule)" }}>
              <img
                src={g.image}
                alt={g.imageAlt}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "1.35rem" }}>
              <span className={styles.cardTag}>
                {g.region} · {g.category} · {g.readTime}
              </span>
              <h2 className={styles.cardTitle}>{g.title}</h2>
              <p className={styles.cardText}>{g.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: "var(--muted)", padding: "2rem 0" }}>
          No guides matched your search. Try clearing the filter or searching for &ldquo;Harvard&rdquo;, &ldquo;APA&rdquo;, or &ldquo;nursing&rdquo;.
        </p>
      )}
    </div>
  );
}
