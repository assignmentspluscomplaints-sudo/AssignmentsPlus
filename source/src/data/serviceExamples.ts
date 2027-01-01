export interface ServiceExample {
  label: string;
  before: string;
  comment: string;
  after: string;
  siblings: string[];
  featuredShopSlugs: string[];
}

export const SERVICE_EXAMPLES: Record<string, ServiceExample> = {
  "assignment-support": {
    label: "Rubric-Aligned Paragraph Upgrade (Undergrad)",
    before: "Many companies use digital marketing today because social media is popular with young people.",
    comment: "Descriptive and vague. Name the channel, cite one peer-reviewed study, and tie directly to the prompt's ROI criterion.",
    after: "Targeted short-form social campaigns cut customer acquisition cost in retail cohorts, yet organic reach falls sharply without paid retargeting (Chaffey & Ellis-Chadwick, 2022).",
    siblings: ["essay-feedback", "coursework-guidance", "editing-proofreading"],
    featuredShopSlugs: ["1000-word-coursework-support", "2000-word-coursework-support", "2000-word-essay-feedback-coaching"],
  },
  "essay-feedback": {
    label: "2:1 Summary → First-Class Evaluation",
    before: "Smith (2021) says remote work increases productivity. Jones (2022) says remote work decreases collaboration.",
    comment: "Separate source summaries lack synthesis. Compare the two contexts (e.g., task autonomy vs. onboarding) and state your stance.",
    after: "While Smith (2021) links remote work to higher output in autonomous roles, Jones (2022) demonstrates weaker tacit collaboration — suggesting hybrid schedules best balance deep work and mentoring.",
    siblings: ["assignment-support", "editing-proofreading", "urgent-draft-review"],
    featuredShopSlugs: ["1500-word-essay-feedback-coaching", "2500-word-essay-feedback-coaching", "3000-word-essay-feedback-coaching", "2000-word-masters-essay-feedback"],
  },
  "dissertation-coaching": {
    label: "Literature Review Gap Framing (Masters)",
    before: "Several studies have examined leadership in healthcare. This thesis will also look at leadership in hospitals.",
    comment: "Unclear research gap. Specify what prior studies overlooked (e.g., rural staffing, mixed methods) so examiners see your contribution.",
    after: "Although prior studies examine urban hospital leadership, few assess how shift-heavy rural nursing teams sustain psychological safety during post-pandemic restructuring.",
    siblings: ["research-paper-guidance", "essay-feedback", "editing-proofreading"],
    featuredShopSlugs: ["5000-word-dissertation-chapter-coaching", "8000-word-dissertation-coaching", "12000-word-masters-dissertation-coaching", "15000-word-phd-thesis-chapter-review"],
  },
  "law-aglc-oscola": {
    label: "IRAC Rule → Application & Pinpoint Fix",
    before: "In Donoghue v. Stevenson (1932), the court created negligence law. Therefore, Sam wins his case.",
    comment: "AGLC4: remove full stop after 'v', italicise case name, add pinpoint, and apply the neighbour principle to Sam's specific facts.",
    after: "Applying the neighbour principle in *Donoghue v Stevenson* [1932] AC 562, 580, the manufacturer owed a duty because injury was reasonably foreseeable when tampering was impossible.",
    siblings: ["research-paper-guidance", "dissertation-coaching", "editing-proofreading"],
    featuredShopSlugs: ["1500-word-law-irac-review", "2000-word-law-aglc4-oscola-feedback", "3000-word-law-research-paper-review", "2500-word-masters-law-llm-feedback", "4000-word-law-dissertation-chapter", "1500-word-law-express-48h"],
  },
  "nursing-healthcare": {
    label: "Gibbs Reflection Confidentiality & Evidence Pass",
    before: "In Ward 4B at Royal North Hospital, Mrs Patel was scared so I calmed her down nicely.",
    comment: "NMBA/NMC risk: anonymise ward, hospital, and patient name immediately, then connect your communication choice to clinical evidence.",
    after: "During a surgical placement, a patient ('Mrs A') expressed acute anxiety prior to discharge; structured teach-back communication reduced distress and improved medication recall.",
    siblings: ["psychology-lab-reports", "science-lab-reports", "essay-feedback"],
    featuredShopSlugs: ["1500-word-nursing-gibbs-reflection", "2000-word-nursing-care-plan-feedback", "2500-word-nursing-picot-review", "3000-word-masters-nursing-feedback", "1500-word-nursing-express-48h"],
  },
  "mba-strategy": {
    label: "Executive Insight vs. Raw Description",
    before: "Revenue grew 8% last year and costs grew 12%, which is shown in Figure 2.",
    comment: "Boardroom readers need the implication first: margin compression risk and one prioritised strategic response.",
    after: "Cost growth (12%) outpaced revenue (8%), compressing operating margin by 3.1 percentage points and signalling urgent need for supplier renegotiation before Q3 expansion.",
    siblings: ["case-study-analysis", "finance-accounting", "research-paper-guidance"],
    featuredShopSlugs: ["2500-word-mba-strategy-report", "3500-word-mba-analytics-report", "5000-word-mba-capstone-coaching"],
  },
  "finance-accounting": {
    label: "Financial Ratio Commentary Calibration",
    before: "The current ratio is 1.1 in 2026 and was 1.8 in 2025.",
    comment: "Explain what drives the drop (inventory build-up vs. short-term debt) and evaluate whether liquidity is healthy for this sector.",
    after: "The current ratio fell from 1.8× to 1.1× following short-term debt drawn for inventory restocking — tightening immediate liquidity below the 1.5× retail benchmark.",
    siblings: ["mba-strategy", "case-study-analysis", "coursework-guidance"],
    featuredShopSlugs: ["1500-word-business-case-study", "2000-word-business-case-study", "3500-word-mba-analytics-report"],
  },
  "programming-cs": {
    label: "Technical Evaluation & Metrics Precision",
    before: "Our machine learning model achieved 94% accuracy so it works very well.",
    comment: "On imbalanced data, accuracy hides false negatives. Report F1-score/recall against a baseline model and note dataset limits.",
    after: "Although overall accuracy reached 94%, minority-class recall dropped to 61% — demonstrating why class-weighted thresholds outperformed raw accuracy for fraud detection.",
    siblings: ["engineering-reports", "science-lab-reports", "research-paper-guidance"],
    featuredShopSlugs: ["1500-word-programming-code-review", "2500-word-computer-science-report", "10-slide-pptx-presentation-coaching"],
  },
  "engineering-reports": {
    label: "SI Units & Assumptions Clarity Check",
    before: "The beam deflected about 2 inches under a heavy load in the lab test.",
    comment: "Replace informal units with SI (mm / kN), cite load tolerance, and reference the specific boundary-condition assumption.",
    after: "Under a 12.0 kN mid-span load, peak deflection measured 48.2 mm (±0.5 mm), matching Euler–Bernoulli predictions within 3.4% under simply supported assumptions.",
    siblings: ["programming-cs", "science-lab-reports", "case-study-analysis"],
    featuredShopSlugs: ["2000-word-engineering-report-review", "3000-word-engineering-report-review", "4000-word-engineering-masters-report"],
  },
  "research-paper-guidance": {
    label: "IMRaD Findings vs. Discussion Separation",
    before: "Table 2 shows p = 0.03, which proves sleep deprivation ruins student exam grades.",
    comment: "Avoid causal phrasing ('proves'/'ruins') in observational work and report exact test statistics per APA 7th.",
    after: "Participants sleeping under six hours scored significantly lower (*t*(78) = 2.21, *p* = .030, *d* = 0.49), indicating a moderate association that warrants controlled follow-up.",
    siblings: ["dissertation-coaching", "psychology-lab-reports", "science-lab-reports"],
    featuredShopSlugs: ["2000-word-research-paper-guidance", "3000-word-research-paper-guidance", "4000-word-research-paper-masters"],
  },
  "case-study-analysis": {
    label: "Framework → Actionable Recommendation Link",
    before: "Our SWOT shows a threat from new competitors. The firm should improve marketing.",
    comment: "Too generic. Link the exact SWOT factor to a measurable channel, budget estimate, and 6-month KPI.",
    after: "To counter low-cost entrants identified in the SWOT threat matrix, shifting 18% of display spend toward retention email automation targets a 12% uplift in repeat orders within two quarters.",
    siblings: ["mba-strategy", "finance-accounting", "coursework-guidance"],
    featuredShopSlugs: ["1500-word-business-case-study", "2000-word-business-case-study", "3000-word-business-case-study", "12-slide-pptx-presentation-coaching", "15-slide-pptx-presentation-coaching", "20-slide-pptx-presentation-coaching"],
  },
  "coursework-guidance": {
    label: "Prompt Command-Verb Alignment",
    before: "This coursework explains the history of renewable energy policy in the UK since 1990.",
    comment: "Rubric verb is 'critically evaluate', not 'explain'. Cut historical timeline by half and judge policy trade-offs.",
    after: "This evaluation assesses UK Contracts for Difference against Feed-in Tariffs on grid-decarbonisation speed, household bill equity, and investor certainty.",
    siblings: ["assignment-support", "essay-feedback", "case-study-analysis"],
    featuredShopSlugs: ["1000-word-coursework-support", "2000-word-coursework-support", "5-slide-pptx-presentation-coaching", "8-slide-pptx-presentation-coaching"],
  },
  "psychology-lab-reports": {
    label: "APA 7th Statistical Formatting Polish",
    before: "An ANOVA showed significant results (F=4.5, p<0.05) confirming our hypothesis.",
    comment: "APA 7th requires italicised stats, degrees of freedom, leading-zero omission for *p*, exact value, and effect size (ηp²).",
    after: "A one-way ANOVA indicated a statistically significant main effect, *F*(2, 87) = 4.52, *p* = .014, ηp² = .09, supporting the predicted group difference.",
    siblings: ["science-lab-reports", "research-paper-guidance", "nursing-healthcare"],
    featuredShopSlugs: ["1500-word-science-lab-report-review", "2000-word-research-paper-guidance", "3000-word-research-paper-guidance"],
  },
  "science-lab-reports": {
    label: "Error Analysis Beyond 'Human Error'",
    before: "Our yield was 78% instead of 100% because of human error during measuring.",
    comment: "'Human error' earns zero marks. Pinpoint specific procedural losses (transfer residue, evaporation, balance drift).",
    after: "The 78% isolated yield likely reflects minor product retention on sintered glass during vacuum filtration alongside partial hydrolysis above 40 °C.",
    siblings: ["psychology-lab-reports", "engineering-reports", "research-paper-guidance"],
    featuredShopSlugs: ["1500-word-science-lab-report-review", "2000-word-engineering-report-review", "2500-word-computer-science-report"],
  },
  "editing-proofreading": {
    label: "Concision & AU/UK Spelling Drift Sweep",
    before: "In order to analyze the organization's overall performance, it is very important to utilize accurate data.",
    comment: "Tighten wordy padding and convert US spellings ('analyze', 'organization', 'utilize') to consistent AU/UK English.",
    after: "Accurate data is essential to analyse the organisation's performance.",
    siblings: ["essay-feedback", "urgent-draft-review", "assignment-support"],
    featuredShopSlugs: ["1000-word-essay-feedback-coaching", "25-slide-pptx-presentation-coaching", "30-slide-pptx-presentation-coaching", "10-slide-pptx-masters-7-days"],
  },
  "urgent-draft-review": {
    label: "High-Impact 24–48h Rubric Triage",
    before: "Conclusion: In summary, this paper talked about climate finance and more research is needed.",
    comment: "High-ROI fix before submission: restate your core verdict and one actionable policy takeaway in two crisp sentences.",
    after: "Conclusion: Blended public-private guarantees close adaptation funding gaps more reliably than standalone grants, making standardised disclosure the priority for 2027.",
    siblings: ["editing-proofreading", "essay-feedback", "assignment-support"],
    featuredShopSlugs: ["1500-word-essay-express-48-hours", "2000-word-essay-priority-24-hours", "12-slide-pptx-express-48-hours", "1500-word-law-express-48h", "1500-word-nursing-express-48h"],
  },
};
