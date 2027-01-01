"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES, type ProductCategory, type ShoppingProduct } from "@/data/products";
import styles from "./ShopCatalog.module.css";

type ShopCatalogItem = Pick<
  ShoppingProduct,
  | "slug"
  | "sku"
  | "name"
  | "category"
  | "shortDesc"
  | "image"
  | "priceAud"
  | "priceGbp"
  | "originalPriceAud"
  | "originalPriceGbp"
  | "discountPercent"
  | "wordCount"
  | "unit"
  | "deadlineLabel"
  | "levelLabel"
>;

export default function ShopCatalog({ products }: { products: ShopCatalogItem[] }) {
  const [currency, setCurrency] = useState<"AUD" | "GBP">("AUD");
  const [category, setCategory] = useState<"All" | ProductCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, category, query]);

  return (
    <div>
      <div className={styles.controlsBar}>
        <div role="radiogroup" aria-label="Currency toggle" className={styles.currencyToggle}>
          <button
            type="button"
            role="radio"
            aria-checked={currency === "AUD"}
            onClick={() => setCurrency("AUD")}
            className={`${styles.currBtn} ${currency === "AUD" ? styles.currBtnActive : ""}`}
          >
            AU · AUD ($)
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={currency === "GBP"}
            onClick={() => setCurrency("GBP")}
            className={`${styles.currBtn} ${currency === "GBP" ? styles.currBtnActive : ""}`}
          >
            UK · GBP (£)
          </button>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 12 slide pptx, 2000 word law, nursing..."
          aria-label="Search packages"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.catRow}>
        {(["All", ...PRODUCT_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`${styles.catBtn} ${category === cat ? styles.catBtnActive : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className={styles.countNote}>
        Showing {filtered.length} of {products.length} calculator-priced packages
      </p>

      <div className={styles.grid}>
        {filtered.map((p) => {
          const price = currency === "AUD" ? p.priceAud : p.priceGbp;
          const orig = currency === "AUD" ? p.originalPriceAud : p.originalPriceGbp;
          const sym = currency === "AUD" ? "$" : "£";

          return (
            <article key={p.sku} data-tilt className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={p.image} alt={p.name} width={1200} height={675} loading="lazy" className={styles.img} />
                <span className={styles.badgeVol}>
                  {p.wordCount.toLocaleString()} {p.unit}
                </span>
                <span className={styles.badgeDisc}>-{p.discountPercent}%</span>
              </div>

              <div className={styles.body}>
                <span className={styles.meta}>
                  {p.category} · {p.deadlineLabel}
                </span>
                <p className={styles.title}>
                  <Link href={`/shop/${p.slug}/`} className={styles.stretchedLink}>
                    {p.name}
                  </Link>
                </p>
                <p className={styles.desc}>{p.shortDesc}</p>
                <div className={styles.foot}>
                  <div className={styles.priceGroup}>
                    <span className={styles.price}>
                      {sym}
                      {price.toFixed(2)}
                    </span>
                    <span className={styles.orig}>
                      {sym}
                      {orig.toFixed(2)}
                    </span>
                    <span className={styles.curr}>{currency}</span>
                  </div>
                  <span className={styles.cta} aria-hidden="true">View &rarr;</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
