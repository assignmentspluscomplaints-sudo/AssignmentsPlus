import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STUDY_GUIDES, getGuideBySlug } from "@/data/guides";
import { getServiceBySlug } from "@/data/services";
import {
  FOUNDER,
  SITE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildCompactOrgNode,
  buildCompactPersonNode,
} from "@/lib/config";
import { FaqAccordion } from "@/components/HomeInteractive";
import styles from "@/components/RegionHub.module.css";

export function generateStaticParams() {
  return STUDY_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) return { title: "Guide Not Found" };
  const url = `${SITE_URL}/guides/${g.slug}/`;
  return {
    title: g.metaTitle,
    description: g.excerpt,
    authors: [{ name: FOUNDER.name, url: FOUNDER.profileUrl }],
    alternates: { canonical: url },
    openGraph: {
      title: g.title,
      description: g.excerpt,
      url,
      type: "article",
      publishedTime: g.publishedAt,
      modifiedTime: g.updatedAt,
      authors: [FOUNDER.profileUrl],
      images: [{ url: `${SITE_URL}${g.image}`, width: 1200, height: 675, alt: g.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${g.metaTitle} | ${SITE.name}`,
      description: g.excerpt,
      images: [`${SITE_URL}${g.image}`],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = getGuideBySlug(slug);
  if (!g) notFound();

  const url = `${SITE_URL}/guides/${g.slug}/`;
  const svc = getServiceBySlug(g.relatedServiceSlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompactOrgNode(),
      buildCompactPersonNode(),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.excerpt,
        image: `${SITE_URL}${g.image}`,
        datePublished: g.publishedAt,
        dateModified: g.updatedAt,
        author: { "@id": `${FOUNDER.profileUrl}#person` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        inLanguage: g.region === "Australia" ? "en-AU" : g.region === "United Kingdom" ? "en-GB" : "en",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: g.category, path: `/guides/${g.slug}` },
        ],
        "",
        false
      ),
      ...(g.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: g.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className={styles.hero}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/guides">Guides</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumbCurrent">{g.category}</span>
          </nav>

          <span className="eyebrow">
            <span className="eyebrowDot" />
            {g.region} · {g.category} · {g.readTime}
          </span>
          <h1 className={styles.title} style={{ maxWidth: "22ch", fontSize: "clamp(1.65rem, 4.6vw, 3.6rem)", lineHeight: 1.14 }}>
            {g.title}
          </h1>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.76rem", color: "var(--muted)", margin: "0 0 1.4rem" }}>
            By{" "}
            <Link href="/umesh-kumar" style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}>
              Umesh Kumar
            </Link>{" "}
            · Updated {g.updatedAt} · Reviewed for {SITE.name}
          </p>

          <div
            style={{
              background: "rgba(255, 121, 0, 0.06)",
              color: "var(--ink)",
              borderRadius: "var(--r-md)",
              padding: "clamp(1.05rem, 2.5vw, 1.35rem) clamp(1.1rem, 2.8vw, 1.5rem)",
              border: "1px solid rgba(255, 121, 0, 0.25)",
              borderLeft: "4px solid var(--brand)",
            }}
          >
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--vermilion)", fontWeight: 700, display: "block", marginBottom: "0.4rem" }}>
              Quick Answer Summary
            </span>
            <p style={{ margin: 0, fontSize: "0.96rem", lineHeight: 1.65 }}>
              {g.quickAnswer}
            </p>
          </div>
        </div>
      </section>

      <article className={styles.section}>
        <div className="container" style={{ maxWidth: "820px" }}>
          <img
            src={g.image}
            alt={g.imageAlt}
            width={1200}
            height={675}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: "var(--r-md)",
              border: "1px solid var(--ink)",
              marginBottom: "2rem",
            }}
          />

          <div className="prose">
            {g.sections.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className={styles.tableWrap} style={{ margin: "1rem 0" }}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {g.sisterLink && (
              <div
                style={{
                  margin: "2rem 0",
                  padding: "1.2rem 1.35rem",
                  background: "var(--paper-deep)",
                  border: "1px solid var(--rule-strong)",
                  borderRadius: "var(--r-sm)",
                }}
              >
                <p style={{ margin: 0, fontSize: "0.94rem" }}>
                  <strong>Further Reading:</strong> {g.sisterLink.context}{" "}
                  <a
                    href={g.sisterLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {g.sisterLink.label} &rarr;
                  </a>
                </p>
              </div>
            )}
          </div>

          {svc && (
            <div
              style={{
                marginTop: "2.25rem",
                padding: "1.65rem",
                background: "var(--paper-card)",
                border: "1.5px solid var(--ink)",
                borderRadius: "var(--r-md)",
                boxShadow: "6px 6px 0 var(--vermilion)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div style={{ maxWidth: "48ch" }}>
                <span className="eyebrow">
                  <span className="eyebrowDot" />
                  Need Draft Feedback on This Topic?
                </span>
                <h2 style={{ margin: "0.4rem 0 0.35rem", fontSize: "1.3rem" }}>
                  {svc.title}
                </h2>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--graphite)" }}>
                  From AUD ${svc.startingAud.toFixed(2)} / £{(svc.startingAud * 0.52).toFixed(2)} per 1,000 words — ethical feedback preserving your authorship.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                <Link href={`/services/${svc.slug}/`} className="btnPrimary">
                  View Desk &rarr;
                </Link>
                <Link href="/calculator/" className="btnOutline">
                  Calculator
                </Link>
              </div>
            </div>
          )}

          <div className={styles.prodPanel}>
            <h2 className={styles.prodPanelH2}>Editorial Review &amp; Self-Check Before Submission</h2>
            <p className={styles.prodPromise} style={{ marginTop: 0 }}>
              Written and reviewed by <strong>{FOUNDER.name}</strong> ({FOUNDER.role}; MCA,
              Kurukshetra University; BLIS, IGNOU Delhi) for university students across
              Australia and the United Kingdom.
            </p>
            <p className={styles.prodPromise}>
              Before uploading your draft to Canvas, Blackboard, Moodle, or Turnitin,
              verify your thesis answers every command verb, paragraphs blend evidence
              with critique, spelling stays AU or UK consistent, and every citation matches
              your reference list.
            </p>
            <p className={styles.prodPromise}>
              AssignmentsPlus provides ethical tutoring, structural feedback, proofreading,
              and referencing audits only. You always remain the sole author under TEQSA
              and QAA academic integrity standards.
            </p>
            <p className={styles.prodPromise}>
              Need personalised margin feedback on this {g.category.toLowerCase()} topic
              or a rapid citation audit? Share your brief confidentially or check a
              transparent estimate in AUD or GBP.
            </p>
            <ul className={styles.prodList} style={{ marginTop: "0.75rem" }}>
              <li><strong>Rubric &amp; Thesis Alignment:</strong> Confirm every section explicitly addresses the marking descriptor weighting for Australian High Distinction (HD) or UK First-Class (70%+) criteria rather than describing lecture slides.</li>
              <li><strong>Evidence &amp; Counter-Argument Balance:</strong> Pair each major claim with peer-reviewed sources, explain methodological limitations, and respond directly to competing scholarly viewpoints in your own academic voice.</li>
              <li><strong>Consistent Referencing &amp; Pinpoints:</strong> Verify italics, punctuation, DOIs, pinpoint page numbers, statutory sections, and alphabetical ordering for AGLC4, OSCOLA, APA 7th, Australian Harvard, or Cite Them Right Harvard.</li>
              <li><strong>Language &amp; Word-Count Discipline:</strong> Run a final read-through to eliminate US-spellcheck drift (choose consistent Australian or British English), tighten overly long sentences, and stay within ±10% of the set word budget.</li>
              <li><strong>Turnitin Paraphrase &amp; Quote Check:</strong> Compare direct quotes word-for-word against original page numbers, enclose exact phrases in quotation marks, and rewrite borrowed ideas completely in your own voice with immediate citation tags.</li>
              <li><strong>Presentation &amp; File-Upload Polish:</strong> Check title page student ID, module code, font consistency, automatic page numbers, table captions, and clean DOCX or PDF export formatting 24 hours before your LMS portal closes.</li>
            </ul>
            <p className={styles.prodPromise}>
              Bookmark this {g.region} guide alongside your subject rubric during drafting.
              Whenever marking instructions differ from a general style handbook, follow
              your unit coordinator&apos;s published brief first.
            </p>
          </div>

          {g.faqs.length > 0 && (
            <div style={{ marginTop: "2.75rem" }}>
              <span className="eyebrow">
                <span className="eyebrowDot" />
                Quick FAQ
              </span>
              <h2 className={styles.h2} style={{ marginBottom: "1rem" }}>
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={g.faqs} />
            </div>
          )}

          {(() => {
            const idx = STUDY_GUIDES.findIndex((x) => x.slug === g.slug);
            const nextGuides = [
              STUDY_GUIDES[(idx + 1) % STUDY_GUIDES.length],
              STUDY_GUIDES[(idx + 2) % STUDY_GUIDES.length],
            ];
            return (
              <div style={{ marginTop: "2.75rem" }}>
                <span className="eyebrow">
                  <span className="eyebrowDot" />
                  Continue Reading
                </span>
                <h2 className={styles.h2} style={{ marginBottom: "1rem" }}>
                  Related Study Guides
                </h2>
                <div className={styles.grid2}>
                  {nextGuides.map((ng) => (
                    <article key={ng.slug} className={styles.card}>
                      <span className={styles.cardTag}>{ng.region} · {ng.readTime}</span>
                      <p className={styles.cardTitle}>
                        <Link href={`/guides/${ng.slug}/`} className={styles.stretchedLink}>
                          {ng.metaTitle}
                        </Link>
                      </p>
                      <p className={styles.cardText}>{ng.excerpt}</p>
                    </article>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </article>
    </>
  );
}
