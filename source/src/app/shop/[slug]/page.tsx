import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOPPING_PRODUCTS, getProductBySlug, type ShoppingProduct } from "@/data/products";
import { getProductSeoDetail } from "@/data/productSeo";
import { getServiceBySlug } from "@/data/services";
import { getGuideBySlug } from "@/data/guides";
import ProductDetailBody from "@/components/ProductDetailBody";
import {
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
} from "@/lib/config";

export function generateStaticParams() {
  return SHOPPING_PRODUCTS.map((p) => ({ slug: p.slug }));
}

const PRODUCT_TITLE_MAP: Record<string, string> = {
  "5-slide-pptx-presentation-coaching": "5-Slide PPTX Design Coaching",
  "8-slide-pptx-presentation-coaching": "8-Slide PPTX Coaching & Speaker Notes",
  "10-slide-pptx-presentation-coaching": "10-Slide PPTX Coaching & Review",
  "12-slide-pptx-presentation-coaching": "12-Slide PPTX Coaching & Review",
  "15-slide-pptx-presentation-coaching": "15-Slide PPTX Coaching & Visual Audit",
  "20-slide-pptx-presentation-coaching": "20-Slide PPTX Structure Coaching",
  "25-slide-pptx-presentation-coaching": "25-Slide PPTX Extended Deck Coaching",
  "30-slide-pptx-presentation-coaching": "30-Slide PPTX Full Showcase Coaching",
  "10-slide-pptx-masters-7-days": "10-Slide Masters MBA Deck Coaching",
  "12-slide-pptx-express-48-hours": "12-Slide PPTX Express 48h Review",
  "1000-word-essay-feedback-coaching": "1,000-Word Essay Feedback & Editing",
  "1500-word-essay-feedback-coaching": "1,500-Word Essay Structure Coaching",
  "2000-word-essay-feedback-coaching": "2,000-Word Essay & Citation Audit",
  "2500-word-essay-feedback-coaching": "2,500-Word Critical Essay Feedback",
  "3000-word-essay-feedback-coaching": "3,000-Word Extended Essay Editing",
  "2000-word-masters-essay-feedback": "2,000-Word Masters Essay Coaching",
  "1500-word-essay-express-48-hours": "1,500-Word Essay 48h Express Review",
  "2000-word-essay-priority-24-hours": "2,000-Word Essay 24h Priority Review",
  "1500-word-law-irac-review": "1,500-Word Law IRAC Problem Review",
  "2000-word-law-aglc4-oscola-feedback": "2,000-Word AGLC4 & OSCOLA Law Review",
  "3000-word-law-research-paper-review": "3,000-Word Law Paper Feedback (AU & UK)",
  "2500-word-masters-law-llm-feedback": "2,500-Word LLM & JD Law Feedback",
  "4000-word-law-dissertation-chapter": "4,000-Word Law Chapter Review",
  "1500-word-law-express-48h": "1,500-Word Law Footnote 48h Audit",
  "1500-word-nursing-gibbs-reflection": "1,500-Word Gibbs Nursing Reflection",
  "2000-word-nursing-care-plan-feedback": "2,000-Word Nursing Care Plan Review",
  "2500-word-nursing-picot-review": "2,500-Word Nursing PICOT Lit Review",
  "3000-word-masters-nursing-feedback": "3,000-Word Masters Healthcare Review",
  "1500-word-nursing-express-48h": "1,500-Word Nursing 48h Draft Check",
  "1500-word-business-case-study": "1,500-Word Business Case Coaching",
  "2000-word-business-case-study": "2,000-Word Business Case Review (AU & UK)",
  "3000-word-business-case-study": "3,000-Word Business Case Audit (AU & UK)",
  "2500-word-mba-strategy-report": "2,500-Word MBA Strategy Coaching",
  "3500-word-mba-analytics-report": "3,500-Word MBA Analytics Review",
  "5000-word-mba-capstone-coaching": "5,000-Word MBA Capstone Coaching",
  "1000-word-coursework-support": "1,000-Word Coursework Proofreading",
  "2000-word-coursework-support": "2,000-Word Coursework Guidance",
  "2000-word-research-paper-guidance": "2,000-Word Research Synthesis Review",
  "3000-word-research-paper-guidance": "3,000-Word Research Paper Audit",
  "4000-word-research-paper-masters": "4,000-Word Masters Research Review",
  "1500-word-programming-code-review": "Code Review Coaching (1,500-Word Eq.)",
  "2500-word-computer-science-report": "2,500-Word CS & AI Report Review",
  "2000-word-engineering-report-review": "2,000-Word Engineering Design Review",
  "3000-word-engineering-report-review": "3,000-Word Engineering Report Review",
  "4000-word-engineering-masters-report": "4,000-Word Masters Engineering Review",
  "1500-word-science-lab-report-review": "1,500-Word Science & Psych Lab Review",
  "5000-word-dissertation-chapter-coaching": "5,000-Word Dissertation Coaching",
  "8000-word-dissertation-coaching": "8,000-Word Undergrad Dissertation",
  "12000-word-masters-dissertation-coaching": "12,000-Word Masters Dissertation",
  "15000-word-phd-thesis-chapter-review": "15,000-Word PhD Thesis Review",
};

function buildCleanProductTitle(p: ShoppingProduct): string {
  const base = PRODUCT_TITLE_MAP[p.slug] || p.name;
  return `${base} | ${SITE.name}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Package Not Found" };
  const url = `${SITE_URL}/shop/${p.slug}/`;
  return {
    title: {
      absolute: buildCleanProductTitle(p),
    },
    description: `${p.shortDesc} AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.name} | AssignmentsPlus`,
      description: `${p.shortDesc} Price: AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
      url,
      type: "website",
      images: [{ url: `${SITE_URL}${p.image}`, width: 1200, height: 675, alt: p.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: buildCleanProductTitle(p),
      description: `${p.shortDesc} AUD $${p.priceAud.toFixed(2)} / GBP £${p.priceGbp.toFixed(2)}.`,
      images: [`${SITE_URL}${p.image}`],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();

  const url = `${SITE_URL}/shop/${p.slug}/`;
  const seo = getProductSeoDetail(p);
  const parentSvc = getServiceBySlug(seo.serviceSlug);
  const relatedGuides = seo.guideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => ({ slug: g.slug, metaTitle: g.metaTitle, excerpt: g.excerpt }));

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: p.name,
        description: p.longDesc,
        sku: p.sku,
        mpn: p.sku,
        image: [`${SITE_URL}${p.image}`],
        category: p.category,
        brand: {
          "@type": "Brand",
          name: SITE.name,
        },
        offers: [
          {
            "@type": "Offer",
            url,
            priceCurrency: "AUD",
            price: p.priceAud.toFixed(2),
            priceValidUntil: "2027-12-31",
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "Australia" },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "AU",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 7,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "AUD" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "AU" },
            },
          },
          {
            "@type": "Offer",
            url,
            priceCurrency: "GBP",
            price: p.priceGbp.toFixed(2),
            priceValidUntil: "2027-12-31",
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "United Kingdom" },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "GB",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 7,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "GBP" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "GB" },
            },
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: seo.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop/" },
          { name: p.name, path: `/shop/${p.slug}/` },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailBody
        slug={p.slug}
        parentService={parentSvc ? { slug: parentSvc.slug, shortTitle: parentSvc.shortTitle } : null}
        relatedGuides={relatedGuides}
      />
    </>
  );
}
