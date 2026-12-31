"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES, type ProductCategory, type ShoppingProduct } from "@/data/products";

export default function ShopCatalog({ products }: { products: ShoppingProduct[] }) {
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
      {/* Controls bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.85rem",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.25rem",
        }}
      >
        <div
          role="radiogroup"
          aria-label="Currency toggle"
          style={{
            display: "inline-flex",
            padding: 3,
            borderRadius: 999,
            border: "1px solid var(--rule-strong)",
            background: "#f6f6f8",
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
          }}
        >
          <button
            type="button"
            role="radio"
            aria-checked={currency === "AUD"}
            onClick={() => setCurrency("AUD")}
            style={{
              border: "none",
              cursor: "pointer",
              padding: "0.38rem 0.9rem",
              borderRadius: 999,
              fontWeight: 600,
              background: currency === "AUD" ? "var(--ink)" : "transparent",
              color: currency === "AUD" ? "#fff" : "var(--graphite)",
            }}
          >
            AU · AUD ($)
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={currency === "GBP"}
            onClick={() => setCurrency("GBP")}
            style={{
              border: "none",
              cursor: "pointer",
              padding: "0.38rem 0.9rem",
              borderRadius: 999,
              fontWeight: 600,
              background: currency === "GBP" ? "var(--ink)" : "transparent",
              color: currency === "GBP" ? "#fff" : "var(--graphite)",
            }}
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
          style={{
            border: "1px solid var(--rule-strong)",
            background: "#fff",
            borderRadius: 999,
            padding: "0.62rem 1.05rem",
            fontSize: "0.92rem",
            width: "100%",
            flex: "1 1 220px",
            maxWidth: 380,
            minWidth: 0,
            color: "var(--ink)",
          }}
        />
      </div>

      {/* Category pills */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.45rem",
          marginBottom: "1.75rem",
        }}
      >
        {(["All", ...PRODUCT_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            style={{
              border: "1px solid",
              borderColor: category === cat ? "var(--brand)" : "var(--rule-strong)",
              background: category === cat ? "var(--brand)" : "#fff",
              color: category === cat ? "#fff" : "var(--ink)",
              borderRadius: 999,
              padding: "0.48rem 0.9rem",
              minHeight: 38,
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.72rem",
          color: "var(--muted)",
          margin: "0 0 1.25rem",
        }}
      >
        Showing {filtered.length} of {products.length} calculator-priced packages
      </p>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 270px), 1fr))",
          gap: "1.1rem",
        }}
      >
        {filtered.map((p) => {
          const price = currency === "AUD" ? p.priceAud : p.priceGbp;
          const orig = currency === "AUD" ? p.originalPriceAud : p.originalPriceGbp;
          const sym = currency === "AUD" ? "$" : "£";

          return (
            <Link
              key={p.sku}
              href={`/shop/${p.slug}/`}
              data-tilt
              style={{
                background: "#fff",
                border: "1px solid var(--rule)",
                borderRadius: "var(--r-md)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  aspectRatio: "16 / 10",
                  overflow: "hidden",
                  borderBottom: "1px solid var(--rule)",
                  position: "relative",
                  background: "#f6f6f8",
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: "rgba(255,255,255,0.94)",
                    color: "var(--ink)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    padding: "0.24rem 0.55rem",
                    borderRadius: 999,
                    border: "1px solid var(--rule)",
                  }}
                >
                  {p.wordCount.toLocaleString()} {p.unit}
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "var(--brand)",
                    color: "#fff",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    padding: "0.24rem 0.55rem",
                    borderRadius: 999,
                  }}
                >
                  -{p.discountPercent}%
                </span>
              </div>

              <div
                style={{
                  padding: "1.2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  flex: 1,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--brand)",
                    fontWeight: 600,
                  }}
                >
                  {p.category} · {p.deadlineLabel}
                </span>

                <h2
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: 1.28,
                    margin: 0,
                    color: "var(--ink)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {p.name}
                </h2>

                <p
                  style={{
                    fontSize: "0.86rem",
                    color: "var(--graphite)",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {p.shortDesc}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: "0.4rem 0.6rem",
                    paddingTop: "0.8rem",
                    marginTop: "0.4rem",
                    borderTop: "1px solid var(--rule)",
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.4rem" }}>
                    <span style={{ fontSize: "1.32rem", fontWeight: 800, color: "var(--ink)" }}>
                      {sym}
                      {price.toFixed(2)}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        color: "var(--muted)",
                        textDecoration: "line-through",
                      }}
                    >
                      {sym}
                      {orig.toFixed(2)}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.66rem",
                        color: "var(--muted)",
                      }}
                    >
                      {currency}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      color: "var(--brand-deep)",
                    }}
                  >
                    View &rarr;
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
