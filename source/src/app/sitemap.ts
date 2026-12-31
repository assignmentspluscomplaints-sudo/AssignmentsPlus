import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";
import { SHOPPING_PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          "en-AU": `${SITE_URL}/australia/`,
          "en-GB": `${SITE_URL}/uk/`,
        },
      },
    },
    {
      url: `${SITE_URL}/australia/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          "en-AU": `${SITE_URL}/australia/`,
          "en-GB": `${SITE_URL}/uk/`,
        },
      },
    },
    {
      url: `${SITE_URL}/uk/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          "en-GB": `${SITE_URL}/uk/`,
          "en-AU": `${SITE_URL}/australia/`,
        },
      },
    },
    { url: `${SITE_URL}/umesh-kumar/`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/shop/`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${SITE_URL}/calculator/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/services/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/guides/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/contact/`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.35 },
    { url: `${SITE_URL}/terms/`, lastModified: now, changeFrequency: "yearly", priority: 0.35 },
    { url: `${SITE_URL}/refund-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const guideEntries: MetadataRoute.Sitemap = STUDY_GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}/`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = SHOPPING_PRODUCTS.map((p) => ({
    url: `${SITE_URL}/shop/${p.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...core, ...serviceEntries, ...guideEntries, ...productEntries];
}
