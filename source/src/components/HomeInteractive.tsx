"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CITATION_EXAMPLES } from "@/data/citations";
import { SITE } from "@/lib/config";
import styles from "./HomeInteractive.module.css";

const CHAPTERS = [
  { id: "hero", label: "01 Cloth Hero" },
  { id: "hemispheres", label: "02 AU / UK" },
  { id: "process", label: "03 Laser Flow" },
  { id: "quote", label: "04 Calc" },
  { id: "citations", label: "05 Clinic" },
  { id: "services", label: "06 Desks" },
  { id: "founder", label: "07 Founder" },
  { id: "faq", label: "08 FAQ" },
];

export function ScrollSpine() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={styles.spine} aria-label="Chapter progress">
      {CHAPTERS.map((c) => (
        <button
          key={c.id}
          type="button"
          className={`${styles.spineBtn} ${active === c.id ? styles.spineBtnActive : ""}`}
          aria-label={`Jump to ${c.label}`}
          onClick={() =>
            document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className={styles.spineLabel}>{c.label}</span>
        </button>
      ))}
    </nav>
  );
}

/**
 * Scroll-Reactive Kinetic Hero with rotating giant #FF7900 logo '+' sculpture
 * and horizontally splitting headline tied directly to scrollY + mouse tilt.
 */
export function KineticHero() {
  const crossRef = useRef<HTMLDivElement | null>(null);
  const l1Ref = useRef<HTMLSpanElement | null>(null);
  const l2Ref = useRef<HTMLSpanElement | null>(null);
  const l3Ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let curX = 0;
    let curY = 0;

    const resetLines = () => {
      if (l1Ref.current) l1Ref.current.style.transform = "";
      if (l2Ref.current) l2Ref.current.style.transform = "";
      if (l3Ref.current) l3Ref.current.style.transform = "";
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      const sy = window.scrollY;
      const mobileLayout = isCoarse || window.innerWidth <= 960;
      curX += (tx - curX) * 0.08;
      curY += (ty - curY) * 0.08;

      if (crossRef.current) {
        if (mobileLayout) {
          const rot = sy * 0.08;
          crossRef.current.style.transform = `translate3d(0, -50%, 0) rotate(${rot.toFixed(1)}deg)`;
        } else {
          const rot = sy * 0.22 + curX * 16;
          const scale = Math.max(0.65, 1 + sy * 0.0005);
          crossRef.current.style.transform = `translate3d(${curX * 26}px, calc(-50% + ${sy * 0.18 + curY * 22}px), 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        }
      }

      if (mobileLayout) {
        resetLines();
      } else {
        if (l1Ref.current) {
          l1Ref.current.style.transform = `translate3d(${(-sy * 0.14).toFixed(1)}px, 0, 0)`;
        }
        if (l2Ref.current) {
          l2Ref.current.style.transform = `translate3d(${(sy * 0.16).toFixed(1)}px, 0, 0)`;
        }
        if (l3Ref.current) {
          l3Ref.current.style.transform = `translate3d(${(-sy * 0.08).toFixed(1)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      resetLines();
    };
  }, []);

  return (
    <section id="hero" className={styles.kineticHero}>
      {/* Giant Scroll-Rotating Signature Orange Plus Sculpture */}
      <div ref={crossRef} className={styles.sculptureWrap} aria-hidden="true">
        <div className={styles.sculptureCross}>
          <div className={styles.sculptureBarH} />
          <div className={styles.sculptureBarV} />
        </div>
      </div>

      <div className={`container ${styles.heroInner}`}>
        <div className={styles.livePill}>
          <span className={styles.livePulse} aria-hidden="true" />
          <span className={styles.livePillDesktop}>
            Move cursor to ripple cloth &middot; Click anywhere for shockwave
          </span>
          <span className={styles.livePillMobile}>
            AU &amp; UK Undergraduate Desks Open 24/7
          </span>
        </div>

        <h1 className={styles.splitTitle}>
          <span ref={l1Ref} className={styles.splitLine}>
            Assignments
          </span>
          <span ref={l2Ref} className={`${styles.splitLine} ${styles.splitOrange}`}>
            + Elevated.
          </span>
          <span ref={l3Ref} className={`${styles.splitLine} ${styles.splitSubLine} serifItalic`}>
            Australia &amp; UK Studio.
          </span>
        </h1>

        <p className={styles.heroDesc}>
          Ethical 1-on-1 tutoring, essay &amp; coursework feedback, proofreading, and
          citation audits across <strong>AGLC4, OSCOLA, APA 7th</strong> and{" "}
          <strong>Harvard</strong> — built so Australian (High Distinction / AUD) and
          UK (First-Class &amp; 2:1 / GBP) undergraduate and postgraduate students turn
          rough drafts into elevated, submission-ready arguments. You always keep authorship.
        </p>

        <div className={styles.heroCtas}>
          <a href="#quote" className="btnAccent">
            Launch Price Calculator &darr;
          </a>
          <Link href="/australia" className="btnPrimary">
            Australia Hub (AUD)
          </Link>
          <Link href="/uk" className="btnOutline">
            UK Hub (GBP)
          </Link>
        </div>

        <div className={styles.heroStats}>
          {SITE.highlights.map((h) => (
            <div key={h.label}>
              <span className={styles.hStatVal}>{h.value}</span>
              <span className={styles.hStatLab}>{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CITIES_TICKER = [
  "Sydney · USyd · UNSW · UTS",
  "Melbourne · UniMelb · Monash · RMIT",
  "London · UCL · KCL · Westminster",
  "Brisbane · UQ · QUT · Griffith",
  "Manchester · Birmingham · Leeds",
  "Perth · UWA · Curtin",
  "Adelaide · Edinburgh · Nottingham",
];

const STYLES_TICKER = [
  "AGLC4 Footnotes",
  "OSCOLA UK Law",
  "APA 7th Edition",
  "Cite Them Right Harvard",
  "Australian Harvard",
  "MHRA Humanities",
  "IEEE Engineering",
  "Vancouver Medical",
];

export function DualMarquee() {
  const wrapRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let skew = 0;
    let rafId = 0;

    const tick = () => {
      if (window.innerWidth <= 768) {
        if (wrapRef.current) wrapRef.current.style.transform = "";
        lastY = window.scrollY;
        rafId = requestAnimationFrame(tick);
        return;
      }
      const y = window.scrollY;
      const vel = y - lastY;
      lastY = y;
      skew += (Math.max(-9, Math.min(9, vel * 0.25)) - skew) * 0.14;
      if (wrapRef.current) {
        wrapRef.current.style.transform = `skewY(${(skew * 0.18).toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={wrapRef}
      className={styles.marqueeWrap}
      aria-label="Covered universities and citation systems"
    >
      <div className={styles.marqueeDark}>
        <div className={styles.marqueeTrackLeft}>
          {[...CITIES_TICKER, ...CITIES_TICKER].map((text, i) => (
            <span key={`c-${i}`}>
              {text} <span style={{ color: "var(--brand-ink)", marginLeft: "1.4rem" }} aria-hidden="true">+</span>
            </span>
          ))}
        </div>
      </div>
      <div className={styles.marqueeAccent}>
        <div className={styles.marqueeTrackRight}>
          {[...STYLES_TICKER, ...STYLES_TICKER].map((text, i) => (
            <span key={`s-${i}`}>
              {text} <span style={{ opacity: 0.55, marginLeft: "1.4rem" }}>//</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * 3D Perspective scroll-zoom wrapper for dramatic card reveals.
 */
export function ScrollScaleStage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      if (window.innerWidth <= 768) {
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.72)));
      const scale = 0.92 + progress * 0.08;
      const rotX = (1 - progress) * 10;
      el.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={styles.scaleStage}>
      {children}
    </div>
  );
}

const REGION_DATA = {
  au: {
    eyebrow: "Australian Academic Desk · en-AU",
    title: "Built for Go8, ATN & TAFE Rubrics Across Australia.",
    desc: "Get 1-on-1 tutoring, draft feedback, and citation audits tailored to High Distinction (HD) descriptors, Australian English spelling, and 24/7 coverage across AEST, AEDT, and AWST.",
    currency: "AUD $ (from $16.50 / 1k words)",
    refs: "AGLC4 · APA 7th · AU Harvard",
    cities: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    integrity: "TEQSA-aligned ethical coaching",
    ctaHref: "/australia",
    ctaLabel: "Explore Australia Hub",
    logos: [
      { src: "/auuniversities/melbourne.webp", alt: "University of Melbourne", w: 88, h: 88 },
      { src: "/auuniversities/usyd.webp", alt: "University of Sydney", w: 97, h: 88 },
      { src: "/auuniversities/unsw.webp", alt: "UNSW Sydney", w: 88, h: 88 },
      { src: "/auuniversities/Monash.webp", alt: "Monash University", w: 220, h: 88 },
      { src: "/auuniversities/uq.webp", alt: "University of Queensland", w: 88, h: 88 },
      { src: "/auuniversities/anu.webp", alt: "Australian National University", w: 204, h: 88 },
    ],
  },
  uk: {
    eyebrow: "United Kingdom Academic Desk · en-GB",
    title: "Engineered for Russell Group, Post-92 & HND Standards.",
    desc: "Sharpen critical evaluation for First-Class (70%+) essays, Masters dissertations, and OSCOLA/Cite Them Right Harvard compliance with British English editing on GMT/BST schedules.",
    currency: "GBP £ (from £8.58 / 1k words)",
    refs: "OSCOLA · CTR Harvard · MHRA",
    cities: "London, Manchester, Birmingham, Leeds, Edinburgh",
    integrity: "QAA-aligned ethical coaching",
    ctaHref: "/uk",
    ctaLabel: "Explore UK Hub",
    logos: [
      { src: "/ukuniversities/University of Manchester.webp", alt: "University of Manchester", w: 88, h: 88 },
      { src: "/ukuniversities/University of Birmingham.webp", alt: "University of Birmingham", w: 134, h: 88 },
      { src: "/ukuniversities/University of Nottingham.webp", alt: "University of Nottingham", w: 220, h: 85 },
      { src: "/ukuniversities/University of Leicester.webp", alt: "University of Leicester", w: 220, h: 78 },
      { src: "/ukuniversities/University of Greenwich.webp", alt: "University of Greenwich", w: 220, h: 56 },
      { src: "/ukuniversities/University of Westminster.webp", alt: "University of Westminster", w: 139, h: 88 },
    ],
  },
} as const;

export function HemisphereSwitcher() {
  const [region, setRegion] = useState<"au" | "uk">("au");
  const data = REGION_DATA[region];

  return (
    <div className={styles.hemiCard}>
      <div className={styles.hemiTabs} role="tablist" aria-label="Target country">
        <button
          type="button"
          role="tab"
          aria-selected={region === "au"}
          onClick={() => setRegion("au")}
          className={`${styles.hemiTab} ${region === "au" ? styles.hemiTabActiveAu : ""}`}
        >
          <span>AU</span> Australia (AUD)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={region === "uk"}
          onClick={() => setRegion("uk")}
          className={`${styles.hemiTab} ${region === "uk" ? styles.hemiTabActiveUk : ""}`}
        >
          <span>UK</span> United Kingdom (GBP)
        </button>
      </div>

      <div className={styles.hemiBody}>
        <div>
          <span className="eyebrow">
            <span className="eyebrowDot" />
            {data.eyebrow}
          </span>
          <p className={styles.hemiTitle}>{data.title}</p>
          <p className={styles.hemiDesc}>{data.desc}</p>

          <div className={styles.hemiMeta}>
            <div className={styles.metaBox}>
              <span className={styles.metaK}>Local Pricing</span>
              <span className={styles.metaV}>{data.currency}</span>
            </div>
            <div className={styles.metaBox}>
              <span className={styles.metaK}>Referencing</span>
              <span className={styles.metaV}>{data.refs}</span>
            </div>
            <div className={styles.metaBox}>
              <span className={styles.metaK}>Key Hubs</span>
              <span className={styles.metaV}>{data.cities}</span>
            </div>
            <div className={styles.metaBox}>
              <span className={styles.metaK}>Governance</span>
              <span className={styles.metaV}>{data.integrity}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link href={data.ctaHref} className="btnAccent">
              {data.ctaLabel} &rarr;
            </Link>
            <Link href="/calculator" className="btnOutline">
              Check {region.toUpperCase()} Price
            </Link>
          </div>
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--muted)",
              margin: "0 0 0.7rem",
            }}
          >
            University Formatting Familiarity
          </p>
          <div className={styles.logoWall}>
            {data.logos.map((logo) => (
              <div key={logo.src} className={styles.logoTile}>
                <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" />
              </div>
            ))}
          </div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.66rem",
              color: "var(--muted)",
              margin: "0.65rem 0 0",
            }}
          >
            *Independent study support — not affiliated with listed institutions.
          </p>
        </div>
      </div>
    </div>
  );
}

const PROCESS_STEPS = [
  {
    num: "01 / Brief Decode",
    title: "Unpack Every Mark in Your Rubric",
    text: "Send your assessment prompt, grading rubric, and rough notes. We translate academic command verbs into a sharp word-budget plan so you never drift off-topic.",
    docTitle: "Draft v0.1 — Assessment Brief",
    docText:
      "“Critically evaluate how algorithmic credit scoring affects financial inclusion in Australian and UK retail banking (2,500 words, APA 7th).”",
    docNote: "Tutor Note: Dedicate 45% of words to comparing competing empirical findings — not describing what an algorithm is.",
  },
  {
    num: "02 / Architecture",
    title: "Build a Thesis-Led Outline",
    text: "Before you burn hours drafting, map each section heading, topic sentence, and counter-argument so the essay flows like a single coherent argument.",
    docTitle: "Draft v0.2 — Annotated Skeleton",
    docText:
      "§1 Thesis: Algorithmic scoring expands thin-file access yet risks proxy bias without explainability audits. §2 UK FCA vs. AU ASIC safeguards. §3 Synthesis & policy tradeoff.",
    docNote: "Tutor Note: Move your counter-argument right before §3 so your conclusion lands with authority.",
  },
  {
    num: "03 / Evidence & Citations",
    title: "Audit Sources, Pinpoints & Analysis",
    text: "We review your in-text citations, AGLC4/OSCOLA footnotes, or APA 7th DOIs and flag descriptive paragraphs that need sharper critical evaluation.",
    docTitle: "Draft v0.3 — Margin Feedback",
    docText:
      "“Smith (2023) found higher approval rates among underbanked applicants (p. 114), however the dataset excluded regional credit unions — limiting generalisability.”",
    docNote: "Citation Fix: Switch APA 6th ‘pp.’ to en-dash pages & verify DOI resolves cleanly.",
  },
  {
    num: "04 / Final Polish",
    title: "Submit Confidently in Your Own Voice",
    text: "One crisp AU or UK English proofreading pass tightens word count, aligns headings, and removes silent formatting leaks while preserving your authorship.",
    docTitle: "Final Ready — Checklist Passed",
    docText:
      "Word count: 2,482 / 2,500 (±10% ✓) · Spelling: Consistent AU/UK English ✓ · Reference list matches 100% of in-text citations ✓ · Authorship: 100% yours ✓",
    docNote: "Status: Ready for Turnitin upload with zero rushed 2 AM surprises.",
  },
];

export function ScrollProcessStory() {
  const [step, setStep] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.step);
            if (!Number.isNaN(idx)) setStep(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: 0.1 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = PROCESS_STEPS[step];
  const railPct = ((step + 1) / PROCESS_STEPS.length) * 100;

  return (
    <div className={styles.storyGrid}>
      <div className={styles.stickyDesk} aria-live="polite">
        <div className={styles.deskHeader}>
          <span>Live Draft Evolution</span>
          <span className={styles.deskBadge}>{current.num}</span>
        </div>

        <div className={styles.deskDoc}>
          <div>
            <p className={styles.deskDocTitle}>{current.docTitle}</p>
            <p className={styles.deskDocText}>{current.docText}</p>
          </div>
          <div className={styles.deskHighlight}>{current.docNote}</div>
        </div>

        <div className={styles.deskProgressBar} aria-hidden="true">
          {PROCESS_STEPS.map((_, i) => (
            <span
              key={i}
              className={`${styles.deskBarSeg} ${i <= step ? styles.deskBarSegActive : ""}`}
            />
          ))}
        </div>
      </div>

      <div className={styles.stepsCol}>
        <div className={styles.railTrack} aria-hidden="true">
          <div className={styles.railFill} style={{ height: `${railPct}%` }} />
        </div>
        {PROCESS_STEPS.map((item, i) => (
          <div
            key={item.num}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            data-step={i}
            onClick={() => setStep(i)}
            className={`${styles.stepCard} ${step === i ? styles.stepCardActive : ""}`}
          >
            <span className={styles.stepNum}>{item.num}</span>
            <p className={styles.stepTitle}>{item.title}</p>
            <p className={styles.stepText}>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CitationDoctor() {
  const [selectedId, setSelectedId] = useState(CITATION_EXAMPLES[0].id);
  const [copied, setCopied] = useState(false);

  const active =
    CITATION_EXAMPLES.find((c) => c.id === selectedId) || CITATION_EXAMPLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.right);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.doctorBox}>
      <div className={styles.doctorTabs} role="tablist" aria-label="Referencing style">
        {CITATION_EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            role="tab"
            aria-selected={selectedId === ex.id}
            onClick={() => {
              setSelectedId(ex.id);
              setCopied(false);
            }}
            className={`${styles.docTab} ${selectedId === ex.id ? styles.docTabActive : ""}`}
          >
            {ex.label} ({ex.region})
          </button>
        ))}
      </div>

      <div className={styles.doctorCompare}>
        <div className={`${styles.compareCard} ${styles.compareWrong}`}>
          <span className={styles.compareTag} style={{ color: "#b91c1c" }}>
            Common Error &times; · {active.sourceType}
          </span>
          <p className={styles.compareSample}>{active.wrong}</p>
          <p className={styles.compareNote}>{active.wrongNote}</p>
        </div>

        <div className={`${styles.compareCard} ${styles.compareRight}`}>
          <span className={styles.compareTag} style={{ color: "#047857" }}>
            Corrected {active.label} &#10003;
          </span>
          <p className={styles.compareSample}>{active.right}</p>
          <p className={styles.compareNote}>{active.rule}</p>
          <button type="button" onClick={handleCopy} className={styles.copyBtn}>
            {copied ? "Copied ✓" : "Copy Citation"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({
  items,
}: {
  items: readonly { q: string; a: string }[];
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className={styles.faqList}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className={styles.faqItem}>
            <button
              type="button"
              className={styles.faqBtn}
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{item.q}</span>
              <span className={styles.faqIcon} aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && <p className={styles.faqAns}>{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
