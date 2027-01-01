import type { AssignmentTypeKey } from "@/lib/pricing";

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Core" | "Subject" | "Postgraduate" | "Editing";
  pricingType: AssignmentTypeKey;
  startingAud: number;
  summary: string;
  auFocus: string;
  ukFocus: string;
  referencing: string[];
  deliverables: string[];
  keywords: string[];
  faqs: { q: string; a: string }[];
  relatedGuideSlugs: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "assignment-support",
    title: "University Assignment Support & Tutoring",
    shortTitle: "Assignment Support",
    category: "Core",
    pricingType: "coursework",
    startingAud: 16.5,
    summary:
      "Ethical 1-on-1 assignment coaching, rubric decoding, research planning, and draft feedback for undergraduate and postgraduate students across Australia and the UK.",
    auFocus: "Built around Go8, ATN, and TAFE rubrics across Sydney, Melbourne, Brisbane, Perth, and Adelaide — including Australian English and HD-level synthesis.",
    ukFocus: "Aligned with Russell Group, Post-92, and HND assessment briefs across London, Manchester, Birmingham, Leeds, and Edinburgh — British English and First-Class criteria.",
    referencing: ["APA 7th", "AGLC4", "Australian Harvard", "Cite Them Right Harvard", "OSCOLA"],
    deliverables: [
      "Assessment brief & rubric breakdown into an actionable milestone plan",
      "Structural outline mapping thesis, evidence, and critical analysis",
      "Annotated margin feedback on your working draft",
      "Referencing consistency audit across in-text citations and bibliography",
    ],
    keywords: ["assignment help australia", "assignment help uk", "university assignment support", "ethical assignment tutoring"],
    faqs: [
      {
        q: "Do you write assignments for submission?",
        a: "No. AssignmentsPlus provides tutoring, rubric analysis, draft feedback, proofreading, and referencing coaching so you remain the sole author of your submission.",
      },
      {
        q: "What is the starting rate for assignment support?",
        a: "Coursework support starts at AUD $16.50 / GBP £8.58 equivalent per 1,000 words on a 14-day undergraduate baseline. Use the live calculator to estimate any deadline or academic level.",
      },
    ],
    relatedGuideSlugs: ["balancing-part-time-work-uni-australia", "balancing-part-time-work-uni-uk"],
  },
  {
    slug: "essay-feedback",
    title: "Essay Feedback, Structure & Coaching",
    shortTitle: "Essay Feedback",
    category: "Core",
    pricingType: "essay",
    startingAud: 18.15,
    summary:
      "Turn descriptive drafts into persuasive, distinction-ready arguments with developmental margin comments on thesis clarity, paragraph cohesion, and critical evaluation.",
    auFocus: "Tailored to HD/D grading bands across Australian universities, emphasising synthesis over summary and Australian English spelling.",
    ukFocus: "Mapped directly to UK First-Class (70%+) marking descriptors — critical engagement, nuanced counter-arguments, and British academic tone.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "MLA 9th", "MHRA", "Chicago"],
    deliverables: [
      "Thesis statement sharpness and prompt-alignment check",
      "Paragraph-level TEEL / PEEL flow and topic-sentence review",
      "Critical-analysis upgrade notes highlighting where to evaluate sources",
      "Concise action checklist ranked by mark-scheme impact",
    ],
    keywords: ["essay feedback service australia", "essay writing coaching uk", "first class essay feedback", "critical analysis essay help"],
    faqs: [
      {
        q: "When should I send my essay draft for feedback?",
        a: "Ideally 48 hours to 7 days before your due date so you have time to apply our revision suggestions in your own voice.",
      },
      {
        q: "Do you check counter-arguments and critical synthesis?",
        a: "Yes — moving from description to analytical evaluation is the single biggest lever for HD grades in Australia and First-Class marks in the UK.",
      },
    ],
    relatedGuideSlugs: ["first-class-critical-analysis-essay-uk", "editing-checklist-turnitin-au-uk"],
  },
  {
    slug: "dissertation-coaching",
    title: "Dissertation & Thesis Coaching",
    shortTitle: "Dissertation Coaching",
    category: "Postgraduate",
    pricingType: "dissertation",
    startingAud: 30.25,
    summary:
      "Chapter-by-chapter coaching for honours theses, Masters dissertations, and doctoral proposals — from research questions and systematic literature reviews to methodology and viva preparation.",
    auFocus: "Supports Honours, MPhil, and coursework Masters capstones across Melbourne, UNSW, UQ, Monash, ANU, and regional Australian institutions.",
    ukFocus: "Supports 10,000–20,000 word undergraduate & Masters dissertations across UK universities, aligned with ethics checklists and supervisor feedback.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "Vancouver", "MHRA", "OSCOLA", "IEEE"],
    deliverables: [
      "Research question sharpening & scope feasibility review",
      "Literature review synthesis matrix coaching",
      "Qualitative/quantitative methodology alignment check",
      "Line-level academic tone and chapter-transition editing",
    ],
    keywords: ["dissertation help uk", "dissertation coaching australia", "masters thesis feedback", "literature review coaching"],
    faqs: [
      {
        q: "Can I book feedback for just one dissertation chapter?",
        a: "Yes. Enter only that chapter's word count in the calculator — whether it is a 2,500-word proposal or a 5,000-word literature review.",
      },
      {
        q: "Do you help respond to supervisor comments?",
        a: "Yes. Share your supervisor's annotated draft and we will map a clear revision plan to address every comment systematically.",
      },
    ],
    relatedGuideSlugs: ["dissertation-plan-working-students-uk", "editing-checklist-turnitin-au-uk"],
  },
  {
    slug: "law-aglc-oscola",
    title: "Law Study Support (AGLC4 & OSCOLA)",
    shortTitle: "Law (AGLC4 / OSCOLA)",
    category: "Subject",
    pricingType: "law",
    startingAud: 24.0,
    summary:
      "Specialised legal reasoning coaching for IRAC/MIRAT problem questions, case notes, and statutory analysis with meticulous AGLC4 (Australia) and OSCOLA (UK) footnote audits.",
    auFocus: "Covers High Court and state appellate authorities, Australian legislation formatting, and strict AGLC4 rule compliance for LLB and JD cohorts.",
    ukFocus: "Covers UK Supreme Court, Court of Appeal, and EU/ECHR citations, pinpoint accuracy, and OSCOLA tables of cases and legislation.",
    referencing: ["AGLC4", "OSCOLA"],
    deliverables: [
      "IRAC / ILAC issue-spotting and authority hierarchy review",
      "AGLC4 or OSCOLA footnote punctuation, pinpoint & short-title audit",
      "Statutory interpretation and counter-argument depth notes",
      "Bibliography & table-of-authorities formatting checklist",
    ],
    keywords: ["law assignment help australia", "aglc4 referencing help", "oscola referencing uk", "law essay feedback"],
    faqs: [
      {
        q: "Can you audit my AGLC4 or OSCOLA footnotes without rewriting my essay?",
        a: "Yes. Citation and footnote auditing is one of our most requested legal support services — you keep complete ownership of your legal argument.",
      },
      {
        q: "Do you cover both LLB and JD problem questions?",
        a: "Yes, across torts, contract, criminal, constitutional, administrative, equity, and corporate law.",
      },
    ],
    relatedGuideSlugs: ["aglc4-referencing-guide-australia", "oscola-referencing-guide-uk"],
  },
  {
    slug: "nursing-healthcare",
    title: "Nursing & Healthcare Study Support",
    shortTitle: "Nursing & Health",
    category: "Subject",
    pricingType: "nursing",
    startingAud: 22.5,
    summary:
      "Evidence-based feedback for clinical reflections (Gibbs & Driscoll), PICOT research questions, nursing care plans, and NMBA/NMC-aligned coursework.",
    auFocus: "Aligned with NMBA registered-nurse standards, ACSQHC frameworks, and Australian clinical guidelines using APA 7th or Vancouver.",
    ukFocus: "Aligned with the NMC Code, NICE clinical pathways, and UK NHS reflection frameworks using Cite Them Right Harvard or APA 7th.",
    referencing: ["APA 7th", "Cite Them Right Harvard", "Vancouver"],
    deliverables: [
      "Gibbs, Driscoll, or Johns reflective cycle balance check",
      "PICOT question and peer-reviewed evidence appraisal notes",
      "Patient confidentiality and anonymisation review",
      "Clinical terminology and APA 7th / Harvard citation check",
    ],
    keywords: ["nursing assignment help australia", "uk nursing reflection help", "gibbs reflective cycle nursing", "picot nursing feedback"],
    faqs: [
      {
        q: "Should I anonymise patient details before sending my nursing reflection?",
        a: "Yes — always replace real patient, ward, and hospital names with pseudonyms in line with NMBA (Australia) and NMC (UK) confidentiality codes.",
      },
      {
        q: "Can you help balance description and reflection in Gibbs essays?",
        a: "Yes. Most lost marks come from spending too many words describing what happened and too few critically analysing literature and future action.",
      },
    ],
    relatedGuideSlugs: ["nursing-reflection-gibbs-au-uk", "apa-7-referencing-guide-au-uk"],
  },
  {
    slug: "mba-strategy",
    title: "MBA, Business & Case Study Coaching",
    shortTitle: "MBA & Business",
    category: "Subject",
    pricingType: "mba",
    startingAud: 27.5,
    summary:
      "Executive-level feedback on strategic management reports, PESTLE/Porter's Five Forces/VRIO analyses, stakeholder briefs, and Power BI-backed business analytics.",
    auFocus: "Tailored for Australian MBA and Master of Commerce working professionals balancing full-time leadership roles with trimester deadlines.",
    ukFocus: "Designed for UK MBA, MSc Management, and executive-education case studies with concise boardroom structure and ROI-linked recommendations.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "Chicago"],
    deliverables: [
      "Executive summary sharpness & strategic framework linkage",
      "Evidence-backed financial, operational, and risk critique",
      "KPI & implementation roadmap feasibility feedback",
      "Data-visualisation clarity notes for charts, tables & Power BI outputs",
    ],
    keywords: ["mba assignment help australia", "mba case study uk", "business report structure university", "business analytics coursework help"],
    faqs: [
      {
        q: "Do you review business analytics and Power BI dashboard reports?",
        a: "Yes — founder Umesh Kumar's core specialisation spans Management, Commerce, Business Analytics, Power BI, and Excel AI automation.",
      },
    ],
    relatedGuideSlugs: ["mba-business-report-working-students", "harvard-referencing-guide-au-uk"],
  },
  {
    slug: "finance-accounting",
    title: "Finance & Accounting Study Support",
    shortTitle: "Finance & Accounting",
    category: "Subject",
    pricingType: "case_study",
    startingAud: 24.2,
    summary:
      "Concept coaching and report review across corporate finance, DCF valuation, IFRS/AASB/FRS 102 reporting, auditing, taxation, and econometric interpretation.",
    auFocus: "Covers AASB standards, ASX company case studies, and Australian corporate-finance rubrics.",
    ukFocus: "Covers IFRS / FRS 102 frameworks, LSE-listed case evaluations, and UK financial-management modules.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "Chicago"],
    deliverables: [
      "Ratio-analysis narrative and interpretation coaching",
      "Assumptions check for NPV, WACC, CAPM & DCF discussions",
      "Accounting-standard citation accuracy (AASB / IFRS / FRS 102)",
      "Excel model documentation & executive commentary review",
    ],
    keywords: ["finance assignment help australia", "accounting assignment help uk", "dcf valuation coursework", "ifrs report feedback"],
    faqs: [
      {
        q: "Can you walk me through interpreting financial ratios in my report?",
        a: "Yes — our coaching focuses on explaining *why* liquidity, leverage, and profitability ratios moved using industry benchmarks and citations.",
      },
    ],
    relatedGuideSlugs: ["mba-business-report-working-students"],
  },
  {
    slug: "programming-cs",
    title: "Programming & Computer Science Coaching",
    shortTitle: "Programming & CS",
    category: "Subject",
    pricingType: "programming",
    startingAud: 26.62,
    summary:
      "Code review, debugging walkthroughs, algorithm explanation, database normalisation coaching, and technical report feedback across Python, Java, C++, SQL, JS, and R.",
    auFocus: "Supports IT, Data Science, and Cybersecurity capstones at Australian universities and pathway colleges.",
    ukFocus: "Supports BSc/MSc Computer Science, Software Engineering, and AI coursework across UK institutions.",
    referencing: ["IEEE", "ACM", "APA 7th", "Harvard"],
    deliverables: [
      "Line-by-line debugging walkthrough and logic explanation",
      "Architecture, Big-O complexity, and edge-case feedback",
      "Technical documentation, README & IEEE citation review",
      "SQL schema / ER-diagram and cybersecurity threat-model coaching",
    ],
    keywords: ["programming assignment help australia", "computer science coursework uk", "python debugging tutoring", "ieee report feedback"],
    faqs: [
      {
        q: "Will you explain why my code fails so I can learn it myself?",
        a: "Always. Every code review includes concise rationale notes and conceptual tips so you can confidently discuss your work in vivas or lab checks.",
      },
    ],
    relatedGuideSlugs: ["editing-checklist-turnitin-au-uk"],
  },
  {
    slug: "engineering-reports",
    title: "Engineering Design & Technical Reports",
    shortTitle: "Engineering",
    category: "Subject",
    pricingType: "engineering",
    startingAud: 26.0,
    summary:
      "Structured feedback for civil, mechanical, electrical, and software engineering reports, methodology documentation, figures, tables, and IEEE referencing.",
    auFocus: "Aligned with Engineers Australia Stage 1 Competency reflection style and Australian Standards citations.",
    ukFocus: "Aligned with UK-SPEC / IET / IMechE engineering report conventions and British Standards formatting.",
    referencing: ["IEEE", "Harvard (AU/UK)", "Vancouver"],
    deliverables: [
      "IMRaD technical clarity and equation-numbering audit",
      "Figure captions, axis labelling, and table cross-referencing",
      "Risk, sustainability, and design-tradeoff synthesis notes",
      "IEEE bracketed citation and reference-list verification",
    ],
    keywords: ["engineering assignment help australia", "engineering report feedback uk", "ieee referencing help"],
    faqs: [
      {
        q: "Do you check IEEE citation ordering and figure references?",
        a: "Yes — IEEE requires citations to appear in exact numerical order of first appearance, which we audit thoroughly.",
      },
    ],
    relatedGuideSlugs: ["editing-checklist-turnitin-au-uk"],
  },
  {
    slug: "research-paper-guidance",
    title: "Research Paper Planning & Synthesis",
    shortTitle: "Research Papers",
    category: "Core",
    pricingType: "research",
    startingAud: 21.78,
    summary:
      "Build stronger academic research papers with database search strategy coaching, source-quality checks, thematic synthesis matrices, and IMRaD flow feedback.",
    auFocus: "Guides students in navigating Scopus, ProQuest, Informit, and Australian peer-reviewed journals.",
    ukFocus: "Supports systematic-style essays and empirical projects using UK university library discovery portals.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "IEEE", "Vancouver", "Chicago"],
    deliverables: [
      "Boolean keyword & database search strategy worksheet",
      "Source credibility and currency (last 5–7 years) review",
      "Synthesis matrix feedback to avoid source-by-source summaries",
      "Discussion, limitations, and abstract refinement notes",
    ],
    keywords: ["research paper help australia", "research paper guidance uk", "literature synthesis coaching"],
    faqs: [
      {
        q: "How do I stop my literature review from reading like a list of summaries?",
        a: "Group sources by theme, method, or debate — our synthesis coaching shows you how to compare findings directly within each paragraph.",
      },
    ],
    relatedGuideSlugs: ["apa-7-referencing-guide-au-uk", "harvard-referencing-guide-au-uk"],
  },
  {
    slug: "case-study-analysis",
    title: "Case Study Analysis & Frameworks",
    shortTitle: "Case Studies",
    category: "Core",
    pricingType: "case_study",
    startingAud: 24.2,
    summary:
      "Sharpen problem diagnosis, theoretical framework application, and evidence-backed recommendations across business, law, healthcare, and social-science case studies.",
    auFocus: "Applied to ASX, NDIS, healthcare, and Australian public-policy case briefs.",
    ukFocus: "Applied to NHS, FTSE, UK retail, and public-sector management case briefs.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "AGLC4", "OSCOLA"],
    deliverables: [
      "Root-cause vs. symptom separation feedback",
      "Framework selection & integration review",
      "Prioritised recommendation & feasibility critique",
      "Executive-ready visual and heading hierarchy notes",
    ],
    keywords: ["case study help australia", "case study analysis uk", "university case study structure"],
    faqs: [
      {
        q: "Do you support multi-disciplinary case studies?",
        a: "Yes — we coach business, nursing, law, education, IT, and sustainability case studies.",
      },
    ],
    relatedGuideSlugs: ["mba-business-report-working-students"],
  },
  {
    slug: "coursework-guidance",
    title: "Ongoing Coursework & Module Guidance",
    shortTitle: "Coursework",
    category: "Core",
    pricingType: "coursework",
    startingAud: 16.5,
    summary:
      "Flexible semester-long or trimester-long coaching to keep weekly reflections, discussion posts, short reports, and quizzes organised alongside part-time work.",
    auFocus: "Designed for Australian semester/trimester calendars and international students balancing 48 hrs/fortnight work limits.",
    ukFocus: "Designed for UK autumn/spring terms, HND assignments, and Student-route learners balancing 20 hrs/week term-time shifts.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "AGLC4", "OSCOLA"],
    deliverables: [
      "Backwards deadline calendar spanning overlapping modules",
      "Weekly rubric & draft check-ins for steady pacing",
      "Concise clarity and tone polish on shorter submissions",
      "Referencing consistency across module portfolios",
    ],
    keywords: ["coursework help uk", "coursework support australia", "hnd assignment support uk", "tafe coursework help"],
    faqs: [
      {
        q: "Is ongoing coursework support cheaper than last-minute checks?",
        a: "Yes — booking with 14–21+ days notice locks in our lowest 0.95×–1.0× deadline multipliers instead of urgent 1.4×–1.6× rates.",
      },
    ],
    relatedGuideSlugs: ["balancing-part-time-work-uni-australia", "balancing-part-time-work-uni-uk"],
  },
  {
    slug: "psychology-lab-reports",
    title: "Psychology & APA 7th Lab Reports",
    shortTitle: "Psychology",
    category: "Subject",
    pricingType: "lab_report",
    startingAud: 19.8,
    summary:
      "Dedicated APA 7th empirical lab-report feedback covering literature rationale, hypotheses, participants/design, SPSS/R statistical reporting, and critical discussion.",
    auFocus: "Aligned with APAC-accredited psychology degree rubrics in Australia.",
    ukFocus: "Aligned with BPS-accredited psychology programmes across UK universities.",
    referencing: ["APA 7th"],
    deliverables: [
      "APA 7th statistical notation check (italics, decimals, p-values, F/t stats)",
      "Hypothesis-to-results alignment audit",
      "Method replicability & ethics-reporting review",
      "Table formatting and reference-list verification",
    ],
    keywords: ["psychology lab report help", "apa 7th psychology australia", "bps lab report feedback uk"],
    faqs: [
      {
        q: "Do you check APA 7th statistical formatting like F(1, 38) = 4.21, p = .047?",
        a: "Yes — statistical italics, leading-zero rules, spacing, and confidence intervals are checked line by line.",
      },
    ],
    relatedGuideSlugs: ["apa-7-referencing-guide-au-uk"],
  },
  {
    slug: "science-lab-reports",
    title: "Science & Environmental Lab Reports",
    shortTitle: "Science Labs",
    category: "Subject",
    pricingType: "lab_report",
    startingAud: 19.8,
    summary:
      "Clear IMRaD feedback for biology, chemistry, physics, and environmental-science lab reports — focused on uncertainty, error analysis, and concise scientific prose.",
    auFocus: "Covers Australian undergraduate and honours science rubrics with APA 7th, CSE, or Vancouver.",
    ukFocus: "Covers UK BSc/MSci laboratory reporting conventions with British English spelling and Harvard/Vancouver.",
    referencing: ["APA 7th", "Vancouver", "Harvard", "IEEE"],
    deliverables: [
      "Objective past-tense scientific register check",
      "Figure legends, SI units, and significant-figures audit",
      "Discussion depth connecting data to peer-reviewed theory",
      "Error-analysis and experimental-limitation coaching",
    ],
    keywords: ["science lab report help", "biology lab report feedback", "chemistry report proofreading"],
    faqs: [
      {
        q: "What if I only have rough results tables and bullet notes?",
        a: "Send your rubric and bullet outline — we can coach you on structuring each IMRaD section logically before you write the full draft.",
      },
    ],
    relatedGuideSlugs: ["editing-checklist-turnitin-au-uk"],
  },
  {
    slug: "editing-proofreading",
    title: "Academic Proofreading & Language Polish",
    shortTitle: "Proofreading",
    category: "Editing",
    pricingType: "coursework",
    startingAud: 16.5,
    summary:
      "Ethical line-level proofreading and language polish preserving your authentic voice while correcting grammar, punctuation, regional English (AU/UK), academic tone, and formatting.",
    auFocus: "Enforces strict Australian English (analyse, organisation, programme/program conventions per unit guide) and university formatting specs.",
    ukFocus: "Enforces British English (colour, analyse, centre, single vs. double quotation rules) aligned with UK university style guides.",
    referencing: ["APA 7th", "Harvard (AU/UK)", "AGLC4", "OSCOLA", "MHRA", "IEEE"],
    deliverables: [
      "Track-changes proofreading notes preserving your authorship",
      "AU or UK spelling, punctuation & hyphenation consistency",
      "Passive/active clarity and word-count tightening suggestions",
      "In-text citation vs. reference-list mismatch sweep",
    ],
    keywords: ["academic proofreading australia", "academic proofreading uk", "university essay proofreading", "thesis proofreading"],
    faqs: [
      {
        q: "Is proofreading allowed under university academic integrity rules?",
        a: "Yes, most Australian and UK universities permit surface-level proofreading that flags errors without altering core arguments — always check your specific unit guide.",
      },
    ],
    relatedGuideSlugs: ["editing-checklist-turnitin-au-uk", "academic-integrity-au-uk"],
  },
  {
    slug: "urgent-draft-review",
    title: "24–48 Hour Express Draft Review",
    shortTitle: "Express Review",
    category: "Editing",
    pricingType: "essay",
    startingAud: 18.15,
    summary:
      "Prioritised 24-hour and 48-hour express feedback and citation audits when a deadline is imminent — focusing strictly on the highest-mark structural and referencing fixes.",
    auFocus: "Built for late-night AEST, AEDT, and AWST Canvas/Blackboard submission windows.",
    ukFocus: "Built for GMT/BST Turnitin deadlines with rapid triage so you finish calmly and submit on time.",
    referencing: ["APA 7th", "AGLC4", "OSCOLA", "Harvard (AU/UK)", "IEEE"],
    deliverables: [
      "Rapid top-5 high-impact rubric gap triage",
      "Critical thesis, conclusion & word-count trim checks",
      "Fast spelling, clarity, and citation-mismatch pass",
      "Actionable 60-minute pre-submission checklist",
    ],
    keywords: ["urgent essay feedback", "24 hour proofreading australia", "express draft review uk", "last minute assignment help ethical"],
    faqs: [
      {
        q: "How does urgent pricing work?",
        a: "Deadlines of 48 hours carry a 1.4× multiplier and 24 hours carry a 1.6× multiplier in the calculator — always calculated transparently upfront before you book.",
      },
    ],
    relatedGuideSlugs: ["editing-checklist-turnitin-au-uk", "balancing-part-time-work-uni-australia"],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
