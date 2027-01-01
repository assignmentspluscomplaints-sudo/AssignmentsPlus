"use client";

import Link from "next/link";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { PRODUCT_CATEGORIES, SHOPPING_PRODUCTS } from "@/data/products";
import styles from "@/components/RegionHub.module.css";

const CORE_LINKS = [
  { href: "/", label: "Home — Kinetic Academic Studio" },
  { href: "/australia/", label: "Australia Hub (en-AU · AUD)" },
  { href: "/uk/", label: "United Kingdom Hub (en-GB · GBP)" },
  { href: "/umesh-kumar/", label: "Umesh Kumar — Official Founder Profile" },
  { href: "/shop/", label: "Shop — 50 Fixed-Price Packages" },
  { href: "/calculator/", label: "Live Multi-Currency Price Calculator" },
  { href: "/services/", label: "All 16 Specialist Service Desks" },
  { href: "/guides/", label: "All 12 AU & UK Study Guides" },
  { href: "/about/", label: "About & Academic Integrity Charter" },
  { href: "/contact/", label: "Contact & Confidential Booking" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/refund-policy/", label: "Refund & Revision Policy" },
];

export default function SitemapDirectory() {
  return (
    <>
      <div className={styles.grid2}>
        <div className={styles.card}>
          <span className={styles.cardTag}>Core Pages ({CORE_LINKS.length})</span>
          <h2 className={styles.cardTitle}>Main Hubs &amp; Policies</h2>
          <ul className={styles.smList}>
            {CORE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={styles.smLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          <span className={styles.cardTag}>Service Desks ({SERVICES.length})</span>
          <h2 className={styles.cardTitle}>All Academic Support Desks</h2>
          <ul className={styles.smList}>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className={styles.smLink}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.card}>
        <span className={styles.cardTag}>Study Guides ({STUDY_GUIDES.length})</span>
        <h2 className={styles.cardTitle}>Authored AU &amp; UK Guides (by Umesh Kumar)</h2>
        <ul className={styles.smGridList}>
          {STUDY_GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className={styles.smLink}>
                {g.metaTitle}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <span className="eyebrow">
          <span className="eyebrowDot" />
          Google Shopping Catalog ({SHOPPING_PRODUCTS.length} Packages)
        </span>
        <h2 className={styles.h2}>All 50 Fixed-Price Packages</h2>
        <div className={styles.grid2}>
          {PRODUCT_CATEGORIES.map((cat) => {
            const list = SHOPPING_PRODUCTS.filter((p) => p.category === cat);
            return (
              <div key={cat} className={styles.card}>
                <span className={styles.cardTag}>
                  {cat} ({list.length})
                </span>
                <ul className={styles.smList}>
                  {list.map((p) => (
                    <li key={p.sku}>
                      <Link href={`/shop/${p.slug}/`} className={styles.smLink}>
                        {p.name}
                      </Link>{" "}
                      <span className={`mono ${styles.smPrice}`}>
                        — ${p.priceAud.toFixed(2)} AUD / £{p.priceGbp.toFixed(2)} GBP
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
