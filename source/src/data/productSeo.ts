import type { ShoppingProduct } from "@/data/products";

export interface ProductSeoDetail {
  audience: string;
  sectionChecks: string[];
  pitfalls: string[];
  deliverableSummary: string;
  serviceSlug: string;
  guideSlugs: string[];
  faqs: { q: string; a: string }[];
}

const SLUG_CUSTOM: Record<string, { focus: string; audience: string; checks: string[]; pitfalls: string[]; q: string; a: string }> = {
  "5-slide-pptx-presentation-coaching": {
    focus: "lightning talks, 3-minute elevator pitches, and tutorial opener decks",
    audience: "First-year and second-year undergraduates delivering tight 3–5 minute assessed briefings.",
    checks: [
      "One-message-per-slide discipline across title, problem hook, core evidence, takeaway, and reference slide.",
      "Font sizing (24pt+ body), colour contrast, and whitespace so rear-row markers can scan every claim instantly.",
      "Speaker-note pacing targeting 110–130 words per slide for calm delivery without reading verbatim.",
    ],
    pitfalls: [
      "Stuffing an entire essay paragraph onto slide 3 instead of pairing one chart with 3 crisp takeaways.",
      "Missing image attributions and APA 7th or Harvard slide-footer citations.",
      "Skipping a closing 'So What?' recommendation linking directly back to the seminar prompt.",
    ],
    q: "How long should a 5-slide lightning presentation talk last?",
    a: "Most AU and UK tutorial pitches allocate 3 to 5 minutes (roughly 45–60 seconds per slide). Our coaching trims speaker notes to match your exact timer.",
  },
  "8-slide-pptx-presentation-coaching": {
    focus: "undergraduate seminar talks combining theory, one example, and Q&A readiness",
    audience: "Students presenting an 8-minute individual seminar with slide deck and short speaker script.",
    checks: [
      "Narrative arc moving smoothly from context slide through theory, mini case evidence, evaluation, and conclusion.",
      "Data-label clarity and chart legibility rather than pasted screenshot tables from Excel.",
      "Balanced bullet lengths (under 12 words per bullet) with matching Harvard/APA 7th slide references.",
    ],
    pitfalls: [
      "Inconsistent fonts or alignment drifting across slides 2 through 7.",
      "Reading bullet points word-for-word during oral marking criteria checks.",
      "Omitting a dedicated reference slide with full URLs/DOIs.",
    ],
    q: "Do you review speaker notes alongside the 8 PowerPoint slides?",
    a: "Yes. Share your PowerPoint notes pane or script draft and we flag pacing bottlenecks, filler phrases, and awkward transitions.",
  },
  "10-slide-pptx-presentation-coaching": {
    focus: "classic 10-minute university presentations across business, health, and humanities",
    audience: "Undergraduates delivering the standard 10-slide, 10-minute assessed presentation.",
    checks: [
      "Hook–Argument–Evidence–Counter-argument–Recommendation flow calibrated to the classic 10/20/30 visual rhythm.",
      "Hierarchy of headings, icons, and colour accents so markers locate rubric points in seconds.",
      "Citation completeness across embedded graphs, external images, and the closing reference list.",
    ],
    pitfalls: [
      "Using decorative stock photos that distract from analytical evidence.",
      "Leaving the conclusion slide as a vague 'Any Questions?' without recapping recommendations.",
      "Overrunning slide 6–8 with unlabelled numerical tables.",
    ],
    q: "Does the 10-slide coaching fee follow the ₹120 INR per slide rate?",
    a: "Yes. Every PPTX package computes live from ₹120 INR per slide adjusted by level and turnaround, converted transparently to AUD and GBP.",
  },
  "12-slide-pptx-presentation-coaching": {
    focus: "group or solo business, marketing, and policy decks with SWOT/KPI visuals",
    audience: "Students assembling a 12–15 minute presentation with visual data stories and group handovers.",
    checks: [
      "Cohesive visual template across multiple group contributors so slides feel unified rather than stitched together.",
      "Clear KPI visuals, timeline roadmaps, and chart callouts highlighting the main insight above the graphic.",
      "Smooth handover cues in speaker notes between presenters or analytical themes.",
    ],
    pitfalls: [
      "Mismatched slide masters and fonts when four teammates merge sections the night before.",
      "Charts copied at tiny resolution without units, axis titles, or source captions.",
      "Repeating textbook definitions instead of linking theory to case evidence.",
    ],
    q: "Can you unify a 12-slide group deck created by several teammates?",
    a: "Yes. We flag visual inconsistencies, terminology shifts, duplicate points, and missing citations so your team revises into one coherent deck.",
  },
  "15-slide-pptx-presentation-coaching": {
    focus: "capstone pitches, consultancy decks, and multi-framework undergraduate showcases",
    audience: "Final-year students pitching strategic proposals, engineering concepts, or community health plans.",
    checks: [
      "Executive-summary opening slide followed by sequenced problem, analysis, options, budget/risk, and roadmap slides.",
      "Action titles (full insight headlines) instead of generic labels like 'Results' or 'Analysis'.",
      "Readable appendix planning for tough assessor Q&A questions without bloating the main deck.",
    ],
    pitfalls: [
      "Weak action titles forcing examiners to guess the takeaway of each chart.",
      "Omitting feasibility, budget, or implementation timelines requested by final-year rubrics.",
      "Cramming 200 words into a 15-minute slot with zero breathing room.",
    ],
    q: "Should complex tables go in the main 15 slides or an appendix?",
    a: "Put the key visual takeaway in the main deck and move full raw tables into appendix slides for Q&A defense.",
  },
  "20-slide-pptx-presentation-coaching": {
    focus: "extended capstone, honours symposium, and stakeholder consulting presentations",
    audience: "Students preparing 20–25 minute oral exams, industry pitches, or project progress reviews.",
    checks: [
      "Section-divider pacing every 4–5 slides so examiners keep track of your overarching argument.",
      "Consistent colour coding linking strategic themes from literature review straight through to KPIs.",
      "Data-ink ratio review removing clutter, 3D pie charts, and repetitive slide footers.",
    ],
    pitfalls: [
      "Losing audience attention midway through slides 10–14 with dense text-only layouts.",
      "Inconsistent citation formatting across two different referencing styles.",
      "Failing to align risk mitigations with proposed implementation budgets.",
    ],
    q: "How do I avoid losing markers halfway through a 20-slide talk?",
    a: "Use clear section progress headers, action titles, and deliberate visual variety — switching between charts, comparisons, and concise quote callouts.",
  },
  "25-slide-pptx-presentation-coaching": {
    focus: "comprehensive viva decks, architecture reviews, and extended research defences",
    audience: "Postgraduates or honours cohorts delivering detailed project findings and methodology checks.",
    checks: [
      "End-to-end alignment connecting research questions, methodology choices, results, limitations, and recommendations.",
      "High-contrast diagrams and readable legends for complex statistical or engineering outputs.",
      "Structured Q&A backup-slide audit anticipating examiner challenges on bias or sample size.",
    ],
    pitfalls: [
      "Walking through every survey question one by one instead of grouping findings into key themes.",
      "Unexplained statistical notation or missing p-values / confidence intervals on figures.",
      "Missing slide numbers making oral Q&A navigation slow for panel members.",
    ],
    q: "Do you check charts and methodology diagrams on a 25-slide deck?",
    a: "Yes. We review clarity, axis labels, legend readability, captions, and whether visuals genuinely support your spoken argument.",
  },
  "30-slide-pptx-presentation-coaching": {
    focus: "full thesis showcases, boardroom-scale MBA simulations, and portfolio defences",
    audience: "Final-year, Masters, and executive learners presenting deep 30–40 minute decks.",
    checks: [
      "Storyline audit across executive brief, market/literature context, empirical analysis, financial/risk model, and phased rollout.",
      "Typography grid, master-slide consistency, and clean visual pacing across all 30 slides.",
      "Speaker-note timing calibration ensuring key findings get proper focus within your time limit.",
    ],
    pitfalls: [
      "Treating slides as a printed thesis dump instead of visual anchors for verbal commentary.",
      "Zero visual breaks across 10+ consecutive dense slides.",
      "Broken internal hyperlinks or out-of-order reference entries at the end.",
    ],
    q: "What turnaround suits a 30-slide showcase coaching review?",
    a: "A 14-day window gives calm time to redesign visual hierarchy and rehearse timing after applying our margin feedback.",
  },
  "10-slide-pptx-masters-7-days": {
    focus: "high-stakes MBA and Masters executive pitch decks on a 7-day sprint",
    audience: "Postgraduate MBA, Finance, and Management students pitching board-level recommendations in 7 days.",
    checks: [
      "Pyramid-principle flow placing your recommendation up front with supporting financial or analytical pillars.",
      "Executive action titles turning every chart into a sharp decision statement.",
      "7-day sprint feedback prioritising high-mark rubric levers first so revisions finish smoothly.",
    ],
    pitfalls: [
      "Using undergraduate textbook summaries where Masters markers demand ROI, risk, and trade-offs.",
      "Overloading slides with uncontextualised Power BI screenshots.",
      "Leaving speaker cues vague during tight 10-minute executive Q&A.",
    ],
    q: "What separates a Masters MBA slide deck from an undergraduate deck?",
    a: "Executive clarity: decision-first action titles, quantified trade-offs, stakeholder awareness, and concise boardroom visuals rather than descriptive theory lists.",
  },
  "12-slide-pptx-express-48-hours": {
    focus: "rapid 48-hour triage for nearly finished 12-slide presentations",
    audience: "Students 2 days from submission needing high-impact polish on layout, readability, and citations.",
    checks: [
      "Priority readability pass catching overflowing text boxes, tiny fonts, and cluttered charts.",
      "Consistent title casing, spelling variant (AU or UK English), and slide footer references.",
      "Fast bullet tightening so slides look calm and presentable ahead of upload.",
    ],
    pitfalls: [
      "Uploading unedited Canva/PowerPoint exports with misaligned elements or missing alt/captions.",
      "Mixing US and Australian/British spelling inside slide titles.",
      "Broken bibliography URLs on the final slide.",
    ],
    q: "What gets prioritised in a 48-hour express PPTX review?",
    a: "We focus on the highest-scoring rubric fixes: visual clutter, action titles, chart clarity, spelling consistency, and missing slide references.",
  },
};

const TYPE_META: Record<string, { serviceSlug: string; guideSlugs: string[]; styleAU: string; styleUK: string }> = {
  ppt_presentation: {
    serviceSlug: "case-study-analysis",
    guideSlugs: ["editing-checklist-turnitin-au-uk", "mba-business-report-working-students"],
    styleAU: "APA 7th or Australian Harvard slide citations",
    styleUK: "Cite Them Right Harvard or APA 7th slide citations",
  },
  essay: {
    serviceSlug: "essay-feedback",
    guideSlugs: ["first-class-critical-analysis-essay-uk", "editing-checklist-turnitin-au-uk"],
    styleAU: "APA 7th, Australian Harvard, or Chicago",
    styleUK: "Cite Them Right Harvard, MHRA, or APA 7th",
  },
  law: {
    serviceSlug: "law-aglc-oscola",
    guideSlugs: ["aglc4-referencing-guide-australia", "oscola-referencing-guide-uk"],
    styleAU: "AGLC4 footnotes, case italics, and legislation tables",
    styleUK: "OSCOLA 4th footnotes, neutral citations, and tables of authorities",
  },
  nursing: {
    serviceSlug: "nursing-healthcare",
    guideSlugs: ["nursing-reflection-gibbs-au-uk", "apa-7-referencing-guide-au-uk"],
    styleAU: "APA 7th or Vancouver + NMBA confidentiality",
    styleUK: "Cite Them Right Harvard or APA 7th + NMC confidentiality",
  },
  case_study: {
    serviceSlug: "case-study-analysis",
    guideSlugs: ["mba-business-report-working-students", "harvard-referencing-guide-au-uk"],
    styleAU: "Australian Harvard or APA 7th",
    styleUK: "Cite Them Right Harvard or APA 7th",
  },
  mba: {
    serviceSlug: "mba-strategy",
    guideSlugs: ["mba-business-report-working-students", "apa-7-referencing-guide-au-uk"],
    styleAU: "APA 7th or Australian Harvard + executive formatting",
    styleUK: "Cite Them Right Harvard or APA 7th + UK English",
  },
  coursework: {
    serviceSlug: "coursework-guidance",
    guideSlugs: ["balancing-part-time-work-uni-australia", "balancing-part-time-work-uni-uk"],
    styleAU: "APA 7th or Australian Harvard",
    styleUK: "Cite Them Right Harvard or MHRA",
  },
  research: {
    serviceSlug: "research-paper-guidance",
    guideSlugs: ["apa-7-referencing-guide-au-uk", "editing-checklist-turnitin-au-uk"],
    styleAU: "APA 7th, Chicago, or Australian Harvard",
    styleUK: "Cite Them Right Harvard, APA 7th, or MHRA",
  },
  programming: {
    serviceSlug: "programming-cs",
    guideSlugs: ["editing-checklist-turnitin-au-uk", "apa-7-referencing-guide-au-uk"],
    styleAU: "IEEE or APA 7th technical citations",
    styleUK: "IEEE or Cite Them Right Harvard technical citations",
  },
  engineering: {
    serviceSlug: "engineering-reports",
    guideSlugs: ["editing-checklist-turnitin-au-uk", "apa-7-referencing-guide-au-uk"],
    styleAU: "IEEE, Australian Harvard, or APA 7th + SI units",
    styleUK: "IEEE or Cite Them Right Harvard + SI units",
  },
  lab_report: {
    serviceSlug: "science-lab-reports",
    guideSlugs: ["apa-7-referencing-guide-au-uk", "editing-checklist-turnitin-au-uk"],
    styleAU: "APA 7th or Vancouver IMRaD format",
    styleUK: "APA 7th or Vancouver IMRaD format",
  },
  dissertation: {
    serviceSlug: "dissertation-coaching",
    guideSlugs: ["dissertation-plan-working-students-uk", "first-class-critical-analysis-essay-uk"],
    styleAU: "APA 7th, Australian Harvard, or AGLC4",
    styleUK: "Cite Them Right Harvard, OSCOLA, or APA 7th",
  },
  thesis: {
    serviceSlug: "dissertation-coaching",
    guideSlugs: ["dissertation-plan-working-students-uk", "academic-integrity-au-uk"],
    styleAU: "APA 7th, Chicago, or institutional thesis handbook",
    styleUK: "MHRA, Cite Them Right Harvard, or doctoral handbook",
  },
};

const WORD_PACKAGE_EXTRAS: Record<string, { audience: string; checks: string[]; pitfalls: string[]; q: string; a: string }> = {
  "1000-word-essay-feedback-coaching": {
    audience: "First-year students polishing a tight 1,000-word short essay or response paper.",
    checks: ["Strict word-budget balance (100w intro, 800w 3–4 focused paragraphs, 100w conclusion).", "Clear thesis statement directly answering every command verb.", "Inline paraphrasing check so short quotes do not inflate Turnitin similarity."],
    pitfalls: ["Spending 300 words defining basic terms instead of analysing the prompt.", "Using lecture slides as primary references instead of peer-reviewed journals.", "Exceeding ±10% word limits."],
    q: "How many sources should a 1,000-word undergraduate essay cite?",
    a: "Usually 6 to 10 relevant academic sources depending on rubric instructions — quality and integration matter more than padding.",
  },
  "1500-word-essay-feedback-coaching": {
    audience: "Undergraduates drafting a core 1,500-word argumentative or analytical module essay.",
    checks: ["Thesis-to-topic-sentence mapping across 4–5 analytical body paragraphs.", "Claim–Evidence–Critique–Link balance pushing past descriptive summary.", "APA 7th or Harvard reference list matching every in-text citation."],
    pitfalls: ["Summary paragraphs that list authors one after another without comparing them.", "Missing counter-argument paragraph before the conclusion.", "Mixed US/AU or US/UK spelling drift."],
    q: "Can a 1,500-word draft review help raise a Credit or 2:1 mark?",
    a: "Yes — margin comments spotlight exact descriptive sentences and show how to insert critical evaluation in your own voice.",
  },
  "2000-word-essay-feedback-coaching": {
    audience: "Our most booked 2,000-word undergraduate essay feedback pack for mid-semester assessments.",
    checks: ["Nuanced synthesis combining competing peer-reviewed viewpoints across 5–6 body sections.", "Paragraph cohesion checks (signposting, transitions, and consistent academic register).", "Full citation pinpoint audit covering page numbers, DOIs, and alphabetical order."],
    pitfalls: ["Dropping quotes without unpacking why they prove your claim.", "Broad claims lacking empirical citations.", "Inconsistent comma/date formatting across Harvard or APA 7th."],
    q: "Why is 2,000 words the flagship undergraduate review package?",
    a: "It matches the most common weighted AU and UK essay length, giving full depth for argument critique plus line-level citation polish.",
  },
  "2500-word-essay-feedback-coaching": {
    audience: "Second- and third-year students building extended critical essays requiring multi-source debate.",
    checks: ["Thematic literature grouping rather than isolated source-by-source summaries.", "Methodological critique noting sample, context, or theoretical limits of key studies.", "Counter-claim rebuttal sharpening overall originality."],
    pitfalls: ["Introducing brand-new citations inside the conclusion.", "Weak transitions between contrasting sub-arguments.", "Outdated textbook citations where recent journal articles exist."],
    q: "Do you check critical balance across all 2,500 words?",
    a: "Yes — we flag where descriptive background exceeds 25% of a section and highlight opportunities to sharpen synthesis.",
  },
  "3000-word-essay-feedback-coaching": {
    audience: "Final-year students writing major 3,000-word term essays or synoptic module evaluations.",
    checks: ["Long-form signposting and logical sub-section architecture across 3,000 words.", "Deep evaluation of competing frameworks, ethics, or policy implications.", "Comprehensive bibliography audit including missing DOIs and italicised journal titles."],
    pitfalls: ["Repetitive points creeping in between sections 2 and 4.", "Drifting off the core essay prompt mid-essay.", "Formatting drift in long hanging-indent reference lists."],
    q: "Should a 3,000-word essay include subheadings?",
    a: "Follow your unit brief — humanities essays often avoid them while business, health, and social science rubrics reward crisp numbered subheadings.",
  },
  "2000-word-masters-essay-feedback": {
    audience: "Postgraduate Masters students targeting Distinction (AU) or Merit/Distinction (UK).",
    checks: ["Postgraduate critical depth interrogating theoretical assumptions and empirical limits.", "Precision register removing conversational wording or sweeping generalisations.", "High-tier peer-reviewed journal sourcing balance and exact citation formatting."],
    pitfalls: ["Writing at an undergraduate descriptive level with textbook-heavy references.", "Failing to situate claims within current scholarly debates.", "Overlooking nuance or boundary conditions in your conclusion."],
    q: "How is Masters feedback calibrated differently from undergraduate review?",
    a: "Reviewers hold drafts to higher benchmarks for original synthesis, epistemic caution, literature currency, and theoretical framing.",
  },
  "1500-word-essay-express-48-hours": {
    audience: "Students with 48 hours remaining who need sharp triage on a finished 1,500-word draft.",
    checks: ["Rapid rubric-alignment scan targeting the highest-weighted marking criteria.", "Spelling, grammar, punctuation, and AU/UK variant consistency sweep.", "Quick citation pairing check ensuring zero orphaned in-text citations."],
    pitfalls: ["Last-minute copy-paste glitches leaving duplicate sentences or stray comments.", "Unverified quotes missing page numbers.", "Inconsistent font sizing or spacing before Turnitin upload."],
    q: "Is 48 hours enough for both language polish and citation checks?",
    a: "Yes for completed drafts — we focus strictly on high-impact edits and referencing errors so you can finish revising calmly.",
  },
  "2000-word-essay-priority-24-hours": {
    audience: "Students facing a 24-hour submission window needing rapid priority margin triage.",
    checks: ["Fast thesis-and-structure sanity check confirming prompt coverage.", "High-impact proofreading sweep catching awkward phrasing, typos, and spelling drift.", "Reference-list completeness check flagging glaring citation omissions."],
    pitfalls: ["Submitting unproofread late-night drafts with missing references or unfinished sentences.", "Accidentally leaving US spellcheck active on UK or AU coursework.", "Uploading past ±10% word count tolerance."],
    q: "What should I send for a 24-hour priority review?",
    a: "Attach your completed draft, exact assessment prompt, rubric, and target style guide in one message so priority triage starts immediately.",
  },
  "1500-word-law-irac-review": {
    audience: "LLB and JD students solving 1,500-word legal problem questions under IRAC/ILAC.",
    checks: ["Issue-spotting completeness ensuring no secondary tort, contract, or statutory element is missed.", "Strict Rule–Application separation anchored to binding precedent and statute sections.", "AGLC4 or OSCOLA footnote punctuation, case italics, and pinpoint audit."],
    pitfalls: ["Writing textbook case summaries instead of applying facts to legal elements.", "Leaving full stops after 'v' or 'No' in AGLC4 or misplacing OSCOLA superscripts.", "Jumping straight to conclusions without weighing competing defences."],
    q: "Does this cover both Australian AGLC4 and UK OSCOLA problem questions?",
    a: "Yes — tell us your jurisdiction (e.g., NSW/Cth vs. England & Wales) so authority hierarchy and footnote syntax match exactly.",
  },
  "2000-word-law-aglc4-oscola-feedback": {
    audience: "Undergraduate law students refining a 2,000-word policy essay or complex multi-party problem.",
    checks: ["Legal authority hierarchy (High Court / UKSC vs. persuasive appellate authorities).", "Pinpoint paragraph/page citation accuracy and 'Ibid' / 'n X' cross-referencing.", "Alphabetised Table of Cases and Table of Legislation formatting checks."],
    pitfalls: ["Using 'ibid' incorrectly when the previous footnote cites multiple sources.", "Missing neutral citations or misformatted court abbreviations.", "Failing to evaluate law-reform arguments in essay questions."],
    q: "Do you check 'Ibid' and 'n X' subsequent citations line by line?",
    a: "Yes — broken subsequent-citation numbers after editing paragraphs are the #1 preventable mark loss we catch.",
  },
  "3000-word-law-research-paper-review": {
    audience: "Senior law students submitting extended 3,000-word legal research essays.",
    checks: ["Sustained doctrinal and reform argument comparing scholarly commentary with primary authorities.", "Cohesive heading structure, executive thesis, and nuanced conclusion.", "Full bibliography categorised cleanly into Articles, Books, Cases, Legislation, and Other."],
    pitfalls: ["Mixing statutory subsections incorrectly or citing repealed legislative provisions.", "Failing to italicise case names consistently inside body prose.", "Using unverified secondary summaries when primary judgments are accessible."],
    q: "Are bibliography category headings reviewed under AGLC4 and OSCOLA?",
    a: "Yes — we verify exact category grouping, author-name reversal rules, and alphabetical ordering.",
  },
  "2500-word-masters-law-llm-feedback": {
    audience: "LLM and JD postgraduate candidates needing rigorous doctrinal and jurisprudential critique.",
    checks: ["Comparative or international legal analysis precision across multi-jurisdictional sources.", "Critical engagement with academic journal debates and judicial dissents.", "Publication-grade AGLC4/OSCOLA footnote consistency and pinpoint fidelity."],
    pitfalls: ["Describing black-letter rules without critiquing policy coherence or enforcement gaps.", "Sloppy citation syntax for EU, UN, or foreign statutory instruments.", "Passive, wordy phrasing obscuring legal conclusions."],
    q: "Can LLM papers cite comparative AU, UK, and international instruments?",
    a: "Yes — tell us your primary citation manual and we audit cross-jurisdictional formats for internal consistency.",
  },
  "4000-word-law-dissertation-chapter": {
    audience: "LLB/JD/LLM students reviewing a substantial 4,000-word legal dissertation chapter.",
    checks: ["Chapter-to-thesis alignment verifying research question linkage.", "Doctrinal depth balancing statutory text, leading cases, and peer-reviewed critique.", "Footnote numbering continuity, cross-references, and terminology standardisation."],
    pitfalls: ["Losing footnote numbering alignment across merged Word chapters.", "Over-describing background law before reaching your analytical contribution.", "Inconsistent defined terms across sections."],
    q: "Can I submit one chapter now and others later?",
    a: "Yes — many law students book chapter-by-chapter coaching so each draft locks cleanly before final assembly.",
  },
  "1500-word-law-express-48h": {
    audience: "Law students 48 hours from deadline needing urgent footnote and IRAC clarity checks.",
    checks: ["High-speed AGLC4/OSCOLA footnote syntax sweep catching missing stops, italics, and brackets.", "Quick 'Ibid'/'n' cross-reference check after late edits.", "Conciseness and formal legal register polish."],
    pitfalls: ["Copy-pasting AustLII/BAILII links directly instead of formatted citations.", "Leaving stray American spellings like 'defense' in AU/UK submissions.", "Missing pinpoint paragraphs on quoted judgments."],
    q: "Do you verify AustLII or BAILII citation formatting?",
    a: "Yes — we flag raw URLs and show how to convert them into proper neutral or authorised law-report citations.",
  },
  "1500-word-nursing-gibbs-reflection": {
    audience: "Nursing, midwifery, and allied health students drafting Gibbs or Driscoll reflections.",
    checks: ["Word-count balance keeping Description under 15% and Evaluation/Analysis/Action Plan near 60%.", "NMBA (Australia) or NMC (UK) confidentiality audit anonymising patients, staff, and wards.", "Literature linkage grounding clinical action plans in peer-reviewed evidence and NICE/NHMRC guidance."],
    pitfalls: ["Spending half the essay retelling the clinical event chronologically.", "Accidentally leaving hospital names, room numbers, or identifiable details.", "Listing vague actions like 'I will communicate better' without measurable steps."],
    q: "Can I use first-person 'I' in a Gibbs reflective essay?",
    a: "Yes — first-person is standard for reflective stages, balanced with scholarly third-person evidence in Analysis.",
  },
  "2000-word-nursing-care-plan-feedback": {
    audience: "Nursing undergraduates evaluating holistic, person-centred care plans.",
    checks: ["Clinical reasoning linking assessment cues, nursing diagnoses, SMART goals, and rationales.", "Current peer-reviewed pharmacology/guideline references (NICE, BNF, AMH, or NHMRC).", "Cultural safety, ethics, and multidisciplinary handover clarity."],
    pitfalls: ["Generic textbook interventions unconnected to the patient scenario's cues.", "Missing measurable timeframes inside SMART care-plan goals.", "Outdated clinical guidelines over 5–7 years old."],
    q: "Are AU and UK clinical guidelines checked separately?",
    a: "Yes — we distinguish Australian NMBA/NHMRC frameworks from UK NMC/NICE guidelines depending on your course.",
  },
  "2500-word-nursing-picot-review": {
    audience: "Health students conducting structured PICOT literature reviews and critical appraisals.",
    checks: ["Sharp PICOT question framing and reproducible database search-strategy transparency.", "Critical appraisal tool alignment (CASP, JBI, or PRISMA flow clarity).", "Thematic synthesis comparing effect sizes, sample bias, and clinical applicability."],
    pitfalls: ["Listing article summaries separately without thematic synthesis.", "Omitting inclusion/exclusion criteria or search date ranges.", "Using biased non-peer-reviewed blogs as clinical evidence."],
    q: "Do you check PRISMA/CASP appraisal integration?",
    a: "Yes — margin notes verify whether your quality-appraisal results actually inform your discussion and recommendations.",
  },
  "3000-word-masters-nursing-feedback": {
    audience: "Postgraduate nursing, public health, and advanced practice clinicians.",
    checks: ["Evidence-based leadership synthesis tying clinical governance to policy and patient outcomes.", "Advanced epidemiological/statistical interpretation accuracy.", "Exact APA 7th, Vancouver, or CTR Harvard reference audit."],
    pitfalls: ["Under-analysing implementation barriers in NHS or Australian health-service settings.", "Relying heavily on dated pre-2018 clinical papers.", "Confusing correlation with causation in observational study reviews."],
    q: "Do you handle public health and MSc Advanced Clinical Practice drafts?",
    a: "Yes — our reviewers cover nursing leadership, public health policy, clinical governance, and qualitative/quantitative health essays.",
  },
  "1500-word-nursing-express-48h": {
    audience: "Nursing students needing a rapid 48-hour confidentiality, APA/Harvard, and clarity check.",
    checks: ["Fast NMBA/NMC anonymisation sweep checking patient/ward identifiers.", "Quick structure check confirming rubric coverage and balanced reflection.", "Rapid spelling, clinical terminology, and citation format polish."],
    pitfalls: ["Using casual shift slang instead of formal clinical terminology.", "Missing DOIs or italics in APA 7th journal entries.", "Accidentally naming an exact clinical placement unit."],
    q: "Is confidentiality checked first on express nursing reviews?",
    a: "Always — catching identifiable clinical details protects both patient privacy and your academic integrity mark.",
  },
  "1500-word-business-case-study": {
    audience: "Undergraduates analysing a single company using SWOT, PESTLE, or Porter's Five Forces.",
    checks: ["Tight linkage between strategic framework findings and concrete business recommendations.", "Company-specific data integration rather than generic industry observations.", "Crisp business-report formatting with executive headings and Harvard/APA citations."],
    pitfalls: ["Drawing a pretty SWOT grid and never referring to it in your recommendations.", "Describing company history instead of diagnosing the core strategic problem.", "Generic advice like 'increase marketing' with zero channel or cost logic."],
    q: "Should a 1,500-word case study include an Executive Summary?",
    a: "Check your unit brief — most business rubrics expect a concise 120–150-word Executive Summary outside or inside the limit.",
  },
  "2000-word-business-case-study": {
    audience: "Business students evaluating operational, marketing, or financial decisions across 2,000 words.",
    checks: ["Balanced internal/external framework diagnosis tied to prioritised strategic options.", "Financial commentary interpreting ratios, margins, or budget constraints clearly.", "Decision-matrix evaluation justifying why your chosen option outperforms alternatives."],
    pitfalls: ["Repeating raw annual-report figures without calculating trends or benchmarking.", "Recommending options that exceed the case company's realistic cash flow.", "Inconsistent referencing of annual reports and ASX/FTSE filings."],
    q: "Do you review embedded charts and financial ratio commentary?",
    a: "Yes — we check whether your narrative explains what each ratio means for strategy rather than just restating numbers.",
  },
  "3000-word-business-case-study": {
    audience: "Final-year commerce students delivering comprehensive 3,000-word strategic audits.",
    checks: ["Full diagnostic arc: situational audit, stakeholder impact, options evaluation, KPIs, and risk register.", "Gantt/phased roadmap alignment linking milestones, owners, and measurable targets.", "Consistent visual hierarchy across tables, callouts, and reference entries."],
    pitfalls: ["Disconnected implementation timelines missing owners or success metrics.", "Overlooking ESG, regulatory, or competitive retaliation risks.", "Unlabelled tables lacking currency units (AUD/GBP) and data years."],
    q: "Can I include KPI tables and risk matrices in the review?",
    a: "Yes — structured implementation tables are a core focus of our 3,000-word case study audit.",
  },
  "2500-word-mba-strategy-report": {
    audience: "MBA candidates crafting boardroom-grade strategic recommendations.",
    checks: ["Executive summary sharpness capturing problem, headline recommendation, ROI, and timeline in 250 words.", "Critical triangulation across VRIO, Porter's Five Forces, PESTLE, and financial reality.", "Risk mitigation and change-management depth suited to postgraduate marking."],
    pitfalls: ["Using generic textbook prose rather than crisp executive report language.", "Listing frameworks as disconnected silos instead of building one cohesive argument.", "Missing sensitivity analysis or realistic resource constraints."],
    q: "Do you check Power BI or Excel chart storytelling in MBA reports?",
    a: "Yes — we review chart titles, axis clarity, visual emphasis, and whether visuals back up executive recommendations.",
  },
  "3500-word-mba-analytics-report": {
    audience: "MBA and Business Analytics students presenting data-driven decision reports.",
    checks: ["Analytical pipeline logic: business problem, data cleaning limits, KPIs, visual findings, and decision impact.", "Clear distinction between descriptive trends, statistical significance, and strategic inference.", "Dashboard screenshot legibility, source attribution, and ethical data-governance checks."],
    pitfalls: ["Pasting unreadable full-screen Power BI or Tableau captures with tiny labels.", "Drawing causal business claims from small or biased sample slices.", "Ignoring data privacy, ethics, or missing-value limitations."],
    q: "Can you critique KPI interpretation alongside my report prose?",
    a: "Yes — we verify that your narrative translates analytical outputs into clear, defensible executive actions.",
  },
  "5000-word-mba-capstone-coaching": {
    audience: "Executive MBA learners polishing major 5,000-word consulting capstones.",
    checks: ["Full consulting-report arc from mandate and literature framing through primary findings, financials, and rollout.", "Consistency check harmonising executive summary numbers with appendix models.", "Board-ready tone, typography, visual tables, and referencing accuracy."],
    pitfalls: ["Conflicting headline figures between the Executive Summary and Chapter 4.", "Under-developed financial feasibility or stakeholder change plans.", "Bloated literature background crowding out applied recommendations."],
    q: "Does capstone coaching include checking number consistency?",
    a: "Yes — flagging discrepancies between summary claims, charts, and body text is one of the highest-value checks we perform.",
  },
  "1000-word-coursework-support": {
    audience: "Undergraduates refining short weekly coursework tasks, briefings, and reflections.",
    checks: ["Direct rubric-verb coverage confirming every short sub-question is answered.", "Clear paragraph signposting and concise academic phrasing.", "Accurate in-text citations and spelling variant consistency."],
    pitfalls: ["Over-writing early sub-questions and starving later high-mark prompts.", "Informal blog-style tone creeping into short assignments.", "Skipping proofreads on short low-word-count tasks."],
    q: "Is 1,000-word coursework coaching good for discussion posts or weekly memos?",
    a: "Yes — it fits short memos, briefing notes, annotated bibliographies, and reflective journal entries cleanly.",
  },
  "2000-word-coursework-support": {
    audience: "Students tackling mid-term coursework portfolios combining short questions or structured memos.",
    checks: ["Uniform tone and analytical depth across multi-part coursework questions.", "Evidence balance avoiding reliance on lecture notes alone.", "Consistent referencing, layout, and subheading numbering throughout."],
    pitfalls: ["Answering Part A deeply while rushing Part C under deadline pressure.", "Contradictory terminology across separate portfolio tasks.", "Missing page numbers or messy copy-pasted formatting."],
    q: "Can I bundle two 1,000-word coursework tasks into this 2,000-word pack?",
    a: "Yes — mention both rubrics clearly in your enquiry and we review each component against its own criteria.",
  },
  "2000-word-research-paper-guidance": {
    audience: "Undergraduates drafting structured literature syntheses or seminar research papers.",
    checks: ["Research-question focus tying literature themes to a clearly stated gap.", "Source credibility review balancing recent peer-reviewed journals over web blogs.", "Synthesis flow replacing author-by-author summaries with thematic comparison."],
    pitfalls: ["Summary-heavy literature reviews that never identify disagreements or gaps.", "Mixing non-academic web articles with peer-reviewed studies.", "Broken DOI hyperlinks in the reference list."],
    q: "Do you review research gap framing and source quality?",
    a: "Yes — reviewers highlight where thematic grouping and critical comparison will raise analytical depth.",
  },
  "3000-word-research-paper-guidance": {
    audience: "Final-year undergraduates producing extended empirical or secondary research papers.",
    checks: ["End-to-end alignment linking abstract, intro, literature review, method, results, and discussion.", "Methodological transparency explaining sampling, validity, and limitations honestly.", "Full style-manual compliance across figures, tables, and reference entries."],
    pitfalls: ["Writing an abstract that omits headline findings or method.", "Over-claiming generalisability from small convenience samples.", "Inconsistent table/figure numbering across sections."],
    q: "Should the abstract be written before or after feedback?",
    a: "Draft a short placeholder first, then polish your final abstract last once your results and discussion are locked.",
  },
  "4000-word-research-paper-masters": {
    audience: "Masters candidates preparing journal-style papers or major research reports.",
    checks: ["Publication-style IMRaD or thematic rigor suited to postgraduate assessment.", "Sharp positioning against current scholarly debates and methodological limitations.", "High-precision bibliography, tables, statistical reporting, and formal register."],
    pitfalls: ["Using casual hedging or unsupported causal claims in the Discussion.", "Ignoring conflicting empirical studies in the field.", "Table captions omitting units, sample sizes, or statistical notes."],
    q: "Do you critique manuscript-style papers prepared for journal submission?",
    a: "Yes — we flag clarity, structural flow, citation precision, and reviewer-objection vulnerabilities while keeping you the author.",
  },
  "1500-word-programming-code-review": {
    audience: "CS, IT, and Data Science students pairing code repositories with reflective documentation.",
    checks: ["Code readability, modularity, naming clarity, edge-case handling, and inline commenting.", "Alignment between technical documentation claims and actual implementation behaviour.", "IEEE/APA technical referencing for libraries, datasets, and algorithm sources."],
    pitfalls: ["Hard-coded paths, zero error handling, or giant single-function scripts.", "Documentation that skips testing methodology, complexity trade-offs, or limitations.", "Using open-source snippets without proper attribution."],
    q: "Do you write code solutions for programming assessments?",
    a: "No — we review your existing code and report draft, highlight logic/readability issues, and coach you to fix them yourself.",
  },
  "2500-word-computer-science-report": {
    audience: "CS, AI, and Cybersecurity students drafting 2,500-word technical evaluation reports.",
    checks: ["System-architecture clarity, threat/evaluation framework logic, and reproducible setup notes.", "Balanced discussion of accuracy metrics, bias, latency, and ethical AI considerations.", "Clean IEEE/Harvard referencing for RFCs, docs, benchmarks, and peer-reviewed papers."],
    pitfalls: ["Listing model accuracy alone without precision/recall, baseline comparison, or confusion matrix.", "Unlabelled architecture diagrams pasted at low resolution.", "Vague security claims lacking CVSS or standards context."],
    q: "Can AI/ML evaluation reports be reviewed for metrics explanation?",
    a: "Yes — we check whether your evaluation interprets trade-offs clearly and avoids cherry-picking headline metrics.",
  },
  "2000-word-engineering-report-review": {
    audience: "Engineering undergraduates presenting design, feasibility, or lab analysis reports.",
    checks: ["Standard engineering report structure: summary, design specs, calculations check, risk/safety, conclusion.", "SI unit consistency, significant-figure discipline, and clear equation numbering.", "Figure/table cross-referencing inside body prose under IEEE or Harvard rules."],
    pitfalls: ["Mixing imperial/SI units or dropping units entirely in calculation tables.", "Figures floating with no callout sentence in the text above them.", "Skipping sustainability, safety, or standards compliance criteria."],
    q: "Do you check equation numbering and SI unit consistency?",
    a: "Yes — catching inconsistent units, rounding precision, and orphan figures prevents easy engineering mark losses.",
  },
  "3000-word-engineering-report-review": {
    audience: "Senior engineering students producing extended capstone or consultancy technical reports.",
    checks: ["Multi-option design trade-off matrices linked clearly to constraints and cost.", "Cohesive technical narrative unifying CAD/simulation appendices with core findings.", "Standards, ethics, lifecycle sustainability, and IEEE referencing audit."],
    pitfalls: ["Dumping unannotated MATLAB/ANSYS screenshots into the main body.", "Failing to compare chosen designs against baseline alternatives.", "Missing numbering across appendices, figures, and tables."],
    q: "How should simulation outputs appear in a 3,000-word report?",
    a: "Summarise key trends in clean labelled figures in the main body, referencing full simulation logs inside numbered appendices.",
  },
  "4000-word-engineering-masters-report": {
    audience: "MSc/MEng candidates writing rigorous postgraduate engineering investigations.",
    checks: ["Validation depth comparing analytical models against empirical/literature benchmarks.", "Uncertainty propagation, boundary-condition assumptions, and sensitivity discussion.", "Executive polish on nomenclature lists, equations, figures, and IEEE bibliography."],
    pitfalls: ["Omitting clear assumptions behind simplified boundary conditions.", "Ignoring sensitivity analysis when input parameters vary.", "Inconsistent notation across nomenclature and equation chapters."],
    q: "Do you check nomenclature tables against equations?",
    a: "Yes — keeping every symbol defined once and used consistently is critical in postgraduate engineering reports.",
  },
  "1500-word-science-lab-report-review": {
    audience: "Biology, Chemistry, Physics, and Psychology students writing IMRaD lab reports.",
    checks: ["Strict IMRaD separation keeping raw results distinct from interpretive discussion.", "Statistical reporting formatting (e.g., APA 7th italicised p, F, t, SD, and exact decimals).", "Hypothesis linkage, error-analysis honesty, and figure/axis labelling."],
    pitfalls: ["Explaining why a result happened inside the Results section instead of Discussion.", "Blaming vague 'human error' rather than measurable instrument/sample limitations.", "Missing error bars, units, or descriptive captions on graphs."],
    q: "Does this cover APA 7th psychology lab reports as well as STEM labs?",
    a: "Yes — tell us whether your module uses APA 7th (psychology) or Vancouver/IEEE (life/physical sciences).",
  },
  "5000-word-dissertation-chapter-coaching": {
    audience: "Students seeking deep structural feedback on one major dissertation chapter (Lit Review, Method, or Discussion).",
    checks: ["Thread audit tying chapter objectives directly back to core research questions.", "Depth, balance, and thematic progression across 5,000 words.", "Consistent heading hierarchy, table formatting, and referencing accuracy."],
    pitfalls: ["Turning the Literature Review into a descriptive annotated bibliography.", "Describing generic textbook methods instead of justifying YOUR specific choices.", "Failing to connect Discussion findings back to Chapter 2 scholars."],
    q: "Which chapter benefits most from a 5,000-word coaching block?",
    a: "Literature Review and Discussion typically carry the heaviest critical-evaluation marks — coaching there yields the biggest uplift.",
  },
  "8000-word-dissertation-coaching": {
    audience: "Final-year AU Honours and UK undergraduate students polishing an 8,000-word dissertation.",
    checks: ["Full macro-structure audit ensuring smooth flow from Abstract through Findings and Conclusion.", "Cross-chapter terminology, numbering, Table of Contents, and hypothesis consistency.", "Complete citation and bibliography pairing audit across all chapters."],
    pitfalls: ["Contradictory research-question wording between Chapter 1 and Chapter 5.", "Uneven academic tone when chapters were drafted months apart.", "Broken cross-references ('see Table X') after late edits."],
    q: "Can I submit the full 8,000-word draft at once or in two stages?",
    a: "Either works — submitting one consolidated draft gives the strongest macro-alignment check before final submission.",
  },
  "12000-word-masters-dissertation-coaching": {
    audience: "MSc, MA, and MBA students completing a full 12,000-word Masters dissertation.",
    checks: ["End-to-end thesis coherence checking golden-thread alignment across all 6 chapters.", "Postgraduate methodological justification, ethics reflection, and limitations rigor.", "Comprehensive language polish, figure/list-of-tables checks, and bibliography sweep."],
    pitfalls: ["Discussion chapters that repeat Results prose without theoretical synthesis.", "Unmatched in-text citations vs. 80–120 bibliography entries.", "Inconsistent UK/AU spelling across multi-month drafts."],
    q: "Does 12,000-word coaching replace my university supervisor?",
    a: "Never — it complements supervision by catching structural gaps, language issues, and referencing errors before supervisor sign-off.",
  },
  "15000-word-phd-thesis-chapter-review": {
    audience: "Doctoral candidates preparing a major 15,000-word thesis section or multi-chapter draft for panel/viva.",
    checks: ["Original-contribution clarity checking how your work advances the field.", "Deep theoretical framing, methodological defensibility, and viva-question stress testing.", "Editorial consistency across notation, terminology, cross-references, and scholarly voice."],
    pitfalls: ["Burying your novel contribution under excessive historical background.", "Leaving unaddressed counter-explanations examiners will press in viva.", "Style drift across long multi-year writing cycles."],
    q: "Do you handle the 21+ day turnaround calmly for doctoral chapters?",
    a: "Yes — the 21+ day rate (0.95× multiplier) gives thorough multi-pass critique without rushing nuanced doctoral arguments.",
  },
};

export function getProductSeoDetail(p: ShoppingProduct): ProductSeoDetail {
  const tm = TYPE_META[p.assignmentType] || TYPE_META.essay;
  const custom = SLUG_CUSTOM[p.slug] || WORD_PACKAGE_EXTRAS[p.slug];
  const styleLine = `${tm.styleAU} (AU) or ${tm.styleUK} (UK)`;

  const urgencyNote =
    p.deadline === "24_hours"
      ? "Priority 24-hour triage focusing on the highest-impact rubric, language, and citation fixes."
      : p.deadline === "48_hours"
      ? "Express 48-hour pass highlighting structural gaps, spelling consistency, and referencing errors fast."
      : p.deadline === "7_days"
      ? "Focused 7-day sprint balancing thorough commentary with comfortable revision time."
      : p.deadline === "21_days"
      ? "Unhurried 21+ day deep review (0.95× advance rate) ideal for complex postgraduate work."
      : "Standard 14-day review (1.00× baseline rate) giving ample room for careful independent edits.";

  return {
    audience: custom.audience,
    sectionChecks: custom.checks,
    pitfalls: custom.pitfalls,
    deliverableSummary: `${urgencyNote} Referencing checked against ${styleLine}. Digital delivery ($0.00 shipping) with 7 days of free follow-up clarification on any tutor note.`,
    serviceSlug: tm.serviceSlug,
    guideSlugs: tm.guideSlugs,
    faqs: [
      { q: custom.q, a: custom.a },
      {
        q: `Does ${p.name} preserve my authorship under university rules?`,
        a: `Yes. You receive margin feedback, proofreading notes, and citation checks only — never completed coursework to submit. Every booking complies with TEQSA (Australia) and QAA (UK) ethics.`,
      },
    ],
  };
}
