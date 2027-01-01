export interface GuideSection {
  heading: string;
  body: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface StudyGuide {
  slug: string;
  title: string;
  metaTitle: string;
  region: "Australia" | "United Kingdom" | "AU & UK";
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  quickAnswer: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  relatedServiceSlug: string;
  sisterLink?: {
    label: string;
    url: string;
    context: string;
  };
}

export const STUDY_GUIDES: StudyGuide[] = [
  {
    slug: "aglc4-referencing-guide-australia",
    title: "AGLC4 Referencing Guide for Australian Law Students (With Examples)",
    metaTitle: "AGLC4 Referencing Guide (AU Law)",
    region: "Australia",
    category: "Referencing",
    readTime: "7 min read",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-28",
    image: "/images/blog/law.webp",
    imageAlt: "Australian law library books representing AGLC4 referencing rules",
    excerpt:
      "Master Australian Guide to Legal Citation (4th edn) footnotes, High Court cases, statutes, pinpoints, and 'Ibid' rules without losing easy formatting marks.",
    quickAnswer:
      "Under AGLC4 (Australian Guide to Legal Citation, 4th edition), legal sources are cited in footnotes ending with a full stop. Omit full stops after ‘v’ and ‘No’, italicise case names, place legislation titles and years in italics with jurisdiction in parentheses (e.g., (Cth)), and use ‘Ibid’ only when the immediately preceding footnote cites the exact same source.",
    sections: [
      {
        heading: "1. Core AGLC4 Case Citation Formula",
        body: [
          "The most common error in first-year Australian LLB and JD papers is importing US or outdated full stops into case citations. AGLC4 strictly strips full stops from abbreviations like ‘v’, ‘No’, and report series.",
        ],
        bullets: [
          "Reported case: Mabo v Queensland [No 2] (1992) 175 CLR 1, 15.",
          "Year-organised report: Donoghue v Stevenson [1932] AC 562, 580.",
          "Unreported (medium-neutral): Smith v Jones [2024] HCA 12, [44].",
          "Subsequent references: Use short titles in single quotation marks inside parentheses — (n 4) [44].",
        ],
      },
      {
        heading: "2. Citing Australian Statutes & Pinpoints",
        body: [
          "Always italicise both the Act title and the year, followed immediately by the abbreviated jurisdiction in round brackets — never add a comma between the year and jurisdiction.",
        ],
        bullets: [
          "Example: Corporations Act 2001 (Cth) s 180(1).",
          "In running prose, write out ‘section 180(1)’ at the start of a sentence or use ‘s 180(1)’ inside footnotes.",
          "Separate consecutive footnote pinpoints with an en-dash: ss 180–183.",
        ],
      },
      {
        heading: "3. Using Ibid vs. (n X) Correctly",
        body: [
          "‘Ibid’ refers strictly to the single immediately preceding footnote. Never use ‘Ibid’ if the previous footnote contains two or more authorities — that creates ambiguity and drops style marks instantly.",
        ],
        bullets: [
          "Same source, same pinpoint: Ibid.",
          "Same source, different pinpoint: Ibid 24.",
          "Earlier source interrupted by another footnote: Mabo (n 2) 48.",
        ],
      },
      {
        heading: "4. AGLC4 Worked Reference Table (Cases, Legislation, Journals, Books & AI)",
        body: [
          "Copy the punctuation pattern below for the most frequently assessed Australian law sources. Notice that bibliography entries omit the trailing full stop and invert the first author's name only.",
        ],
        table: {
          headers: ["Source Type", "Footnote Format (Ends in .)", "Common Mistake to Avoid"],
          rows: [
            ["High Court (Reported)", "Mabo v Queensland [No 2] (1992) 175 CLR 1, 15.", "Adding full stops in ‘v.’ or ‘No.’"],
            ["Unreported (Neutral)", "Smith v Jones [2024] HCA 12, [44].", "Writing ‘at para 44’ instead of [44]"],
            ["Commonwealth Act", "Corporations Act 2001 (Cth) s 180(1).", "Putting a comma before (Cth) or dropping italics"],
            ["Journal Article", "Jane Doe, ‘Title’ (2023) 46(2) Melbourne University Law Review 101, 114.", "Omitting single quotes around the article title"],
            ["Book", "John Smith, Equity in Australia (LexisNexis, 3rd ed, 2022) 88.", "Writing ‘3rd edn.’ (UK OSCOLA style) instead of ‘3rd ed’"],
            ["Webpage / Gov Report", "Australian Law Reform Commission, Report Title (Report No 140, 2024) [2.14].", "Pasting raw AustLII URLs when print/PDF exists"],
          ],
        },
      },
      {
        heading: "5. Quick AGLC4 Pre-Submission Audit",
        body: [
          "Before submitting an Australian LLB or JD assessment, run a 5-minute manual check: verify every footnote ends with a full stop, remove all full stops inside abbreviations, double-check pinpoint paragraphs after paragraph reordering, and group your bibliography under Articles/Books/Reports, Cases, Legislation, Treaties, and Other.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does every AGLC4 footnote end with a full stop?",
        a: "Yes. Every footnote must end with a full stop, whereas bibliography entries do not end with a full stop.",
      },
      {
        q: "Should I italicise 'Ibid' in AGLC4?",
        a: "No — under AGLC4 rule 1.4.3, ‘Ibid’ is written in upright (roman) font with a capital ‘I’ and no full stop unless it ends the footnote.",
      },
    ],
    relatedServiceSlug: "law-aglc-oscola",
    sisterLink: {
      label: "AGLC4 deep-dive archive on Help With My Assignments",
      url: "https://helpwithmyassignments.com/blog/aglc-referencing-guide",
      context: "Need extra worked examples for secondary sources and treaties? Cross-check with our sister guide:",
    },
  },
  {
    slug: "oscola-referencing-guide-uk",
    title: "OSCOLA Referencing Guide for UK Law Students (Quick Masterclass)",
    metaTitle: "OSCOLA Referencing Guide (UK Law)",
    region: "United Kingdom",
    category: "Referencing",
    readTime: "7 min read",
    publishedAt: "2026-10-18",
    updatedAt: "2026-12-28",
    image: "/images/blog/law.webp",
    imageAlt: "UK law statutes and legal referencing guide for OSCOLA",
    excerpt:
      "Get UK Supreme Court cases, Acts of Parliament, pinpoint paragraphs, tables of cases, and bibliography formatting spot-on under OSCOLA 4th edition.",
    quickAnswer:
      "This quick masterclass guide shows how OSCOLA (Oxford University Standard for the Citation of Legal Authorities) uses numbered superscript footnotes placed after punctuation, omits full stops from abbreviations (‘v’, ‘LJ’, ‘AC’, ‘UKSC’), puts journal titles and case names appropriately formatted, and uses ‘ibid’ (lowercase, italicised? No — roman!) without a full stop except at the end of a footnote.",
    sections: [
      {
        heading: "1. UK Case Law Formatting Rules",
        body: [
          "UK law faculties penalise careless punctuation because OSCOLA prioritises minimalism. Round brackets around a year mean the volume number is essential; square brackets mean the year itself locates the volume.",
        ],
        bullets: [
          "Square brackets: Donoghue v Stevenson [1932] AC 562 (HL) 580.",
          "Round brackets: Barrett v Enfield LBC (1999) 49 BMLR 1 (HL).",
          "Neutral citation: R (Miller) v Prime Minister [2019] UKSC 41, [2020] AC 373 [48].",
        ],
      },
      {
        heading: "2. Statutes, Sections & Subsections",
        body: [
          "Unlike AGLC4, OSCOLA does NOT italicise Acts of Parliament or their years.",
        ],
        bullets: [
          "Example: Human Rights Act 1998, s 6(1).",
          "Note the comma before ‘s 6(1)’ only when giving a footnote citation where clarity benefits; follow your faculty handbook consistently.",
        ],
      },
      {
        heading: "3. Tables of Cases & Bibliography Ordering",
        body: [
          "Longer UK law essays and dissertations require three distinct sections at the end: Table of Cases (alphabetical), Table of Legislation (alphabetical), and Bibliography (alphabetical by author surname, initials only).",
        ],
      },
      {
        heading: "4. OSCOLA 4th Worked Citation Table",
        body: [
          "Use this quick reference to distinguish square-bracket year-ordered reports from round-bracket volume-ordered reports, and to avoid importing Australian AGLC4 italics into UK statutes.",
        ],
        table: {
          headers: ["Source Type", "OSCOLA Footnote Format", "AGLC4 Contrast"],
          rows: [
            ["UKSC Neutral + Report", "R (Miller) v Prime Minister [2019] UKSC 41, [2020] AC 373 [48].", "Comma before report series; no trailing stop on abbrev"],
            ["Act of Parliament", "Human Rights Act 1998, s 6(1).", "Roman (NOT italicised) unlike AGLC4"],
            ["Statutory Instrument", "Unfair Terms in Consumer Contracts Regulations 1999, SI 1999/2083.", "No italics on SI title or year"],
            ["Journal Article", "Jane Doe, ‘Article Title’ (2023) 139 LQR 210, 218.", "Journal title abbreviated in roman (LQR, MLR, CLJ)"],
            ["Book", "John Smith, Public Law (3rd edn, OUP 2022) 45.", "Uses ‘edn’ with no stop; publisher city omitted"],
            ["Subsequent Citation", "Smith (n 3) 92.  /  ibid 104.", "Lowercase ‘ibid’ in roman, not capitalised ‘Ibid’"],
          ],
        },
      },
      {
        heading: "5. Common UK Law Footnote Errors",
        body: [
          "Markers deduct presentation credit rapidly for raw BAILII links, missing neutral citations, putting superscript numbers before punctuation, or failing to drop trailing full stops in the Bibliography and Table of Cases.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are Act names italicised in OSCOLA?",
        a: "No. Statute names and years stay in plain roman text in OSCOLA — this is the #1 distinction students mix up when moving from Australian AGLC4.",
      },
      {
        q: "Where does the superscript footnote number go in OSCOLA?",
        a: "Place superscript footnote markers immediately after the punctuation mark (comma or full stop), never before it.",
      },
    ],
    relatedServiceSlug: "law-aglc-oscola",
    sisterLink: {
      label: "Extended OSCOLA checklist on Help With My Assignments",
      url: "https://helpwithmyassignments.com/blog/oscola-referencing-guide-uk-law-students",
      context: "Compare additional EU and journal-article templates on our sister platform:",
    },
  },
  {
    slug: "apa-7-referencing-guide-au-uk",
    title: "APA 7th Referencing Guide for Australian & UK Universities",
    metaTitle: "APA 7th Referencing Guide (AU & UK)",
    region: "AU & UK",
    category: "Referencing",
    readTime: "6 min read",
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-27",
    image: "/images/blog/writing.webp",
    imageAlt: "Academic desk with APA 7th citation notes",
    excerpt:
      "Fast, error-free APA 7th rules for Monash, UniMelb, UNSW, UTS, and UK psychology/nursing faculties — DOIs, three-author et al., and corporate authors.",
    quickAnswer:
      "This guide for Australian and UK universities covers APA 7th edition basics: use ‘et al.’ from the very first in-text citation whenever a work has three or more authors. Include up to 20 authors in the reference list, drop the publisher location for books, format DOIs as active https://doi.org/... links, and use sentence case for article and book titles.",
    sections: [
      {
        heading: "1. In-Text Citations That Commonly Cost Marks",
        body: [
          "The jump from APA 6th to APA 7th simplified author lists, yet many students still copy outdated templates from older papers.",
        ],
        bullets: [
          "1 author: (Cottrell, 2019) or Cottrell (2019).",
          "2 authors: (Braun & Clarke, 2022) in parentheses; Braun and Clarke (2022) in narrative.",
          "3+ authors: (Smith et al., 2024) from the first citation onward.",
          "Direct quotes: Always include page or paragraph locator — (Smith et al., 2024, p. 18).",
        ],
      },
      {
        heading: "2. Reference List Templates (AU & UK Clinical/Web Sources)",
        body: [
          "Nursing, psychology, and education markers check corporate-author formatting carefully — especially Australian government bodies (AIHW, NMBA) and UK agencies (NICE, NHS).",
        ],
        bullets: [
          "Journal: Author, A. A., & Author, B. B. (Year). Title in sentence case. Journal Name, 12(3), 45–67. https://doi.org/xxxx",
          "Group author website (same publisher): omit the publisher name at the end to avoid repetition.",
          "Book: Omit city/state entirely — just Publisher Name.",
        ],
      },
      {
        heading: "3. APA 7th Copy-Ready Template Table",
        body: [
          "Check author initials, sentence case on titles, italics on journal volume numbers (never issue numbers), and active https://doi.org/ links before uploading.",
        ],
        table: {
          headers: ["Source Type", "In-Text", "Reference List Pattern"],
          rows: [
            ["Journal (with DOI)", "(Lee et al., 2024)", "Lee, J., Patel, R., & Ng, K. (2024). Title in sentence case. Journal Name, 14(2), 101–120. https://doi.org/10.xxxx/xxxx"],
            ["Authored Book", "(Cottrell, 2019, p. 42)", "Cottrell, S. (2019). The study skills handbook (5th ed.). Red Globe Press."],
            ["Edited Chapter", "(Taylor, 2023)", "Taylor, M. (2023). Chapter title. In A. Brown (Ed.), Book title (pp. 22–45). Sage."],
            ["Gov / Clinical Body", "(NMBA, 2024)", "Nursing and Midwifery Board of Australia. (2024). Registered nurse standards for practice. https://www.nursingmidwiferyboard.gov.au/..."],
            ["AI Tool (if allowed)", "(OpenAI, 2026)", "Follow unit rubric first; disclose prompt/version transparently if institution permits."],
          ],
        },
      },
      {
        heading: "4. Statistical Reporting & Hanging Indents (Psychology & Nursing)",
        body: [
          "Italicise statistical symbols (*p*, *t*, *F*, *r*, *M*, *SD*), drop the leading zero before *p* values since *p* cannot exceed 1 (write *p* = .034, never 0.034), and apply Word's true 1.27 cm (0.5 in) hanging indent rather than manual spacebar tabs.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I include 'Retrieved from' before URLs in APA 7th?",
        a: "No — only use 'Retrieved [Month Day, Year], from [URL]' for pages designed to change over time without archived versions (like live social dashboards).",
      },
    ],
    relatedServiceSlug: "psychology-lab-reports",
    sisterLink: {
      label: "APA 7th university notes (Monash, UniMelb, UNSW, UTS)",
      url: "https://helpwithmyassignments.com/blog/apa-7-referencing-guide-monash-unimelb-unsw-uts",
      context: "See university-specific APA 7th nuances in Australia on our sister platform:",
    },
  },
  {
    slug: "harvard-referencing-guide-au-uk",
    title: "Australian Harvard vs. UK Cite Them Right Harvard: Key Differences",
    metaTitle: "AU vs UK Cite Them Right Harvard",
    region: "AU & UK",
    category: "Referencing",
    readTime: "6 min read",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-27",
    image: "/images/blog/research.webp",
    imageAlt: "University student comparing Australian and UK Harvard citation guides",
    excerpt:
      "Stop losing marks when switching between Australian Harvard and UK Cite Them Right styles — side-by-side punctuation, commas, ‘edn.’, and URL rules.",
    quickAnswer:
      "Key differences in punctuation and dates separate the two styles: Australian Harvard typically uses no comma between author and year — (Smith 2024, p. 12) — and uses ‘viewed [Date]’ for websites. UK Cite Them Right Harvard inserts a comma — (Smith, 2024, p. 12) — uses ‘Available at:’ with ‘(Accessed: [Date])’, and includes edition abbreviations like ‘5th edn.’.",
    sections: [
      {
        heading: "1. Side-by-Side Comparison",
        body: [
          "Harvard is not a single global standard; each university adopts a local dialect. Checking your library's PDF on day one saves dozens of corrections later.",
        ],
        bullets: [
          "In-text AU: (Smith 2024, p. 12) | In-text UK CTR: (Smith, 2024, p. 12).",
          "Website AU: viewed 12 October 2026, <https://example.edu.au>.",
          "Website UK CTR: Available at: https://example.ac.uk (Accessed: 12 October 2026).",
          "Journal issue UK CTR: Journal Title, 12(3), pp. 45–67.",
        ],
      },
      {
        heading: "2. Three Fast Fixes Before Submitting",
        body: [
          "Run a single Ctrl+F pass for inconsistencies: mixing ‘&’ and ‘and’, mixing ‘p.’ and ‘:’, and forgetting access dates on non-DOI URLs.",
        ],
      },
      {
        heading: "3. Full Dialect Comparison Table (AU vs. UK Cite Them Right)",
        body: [
          "Use this matrix whenever you transfer between Australian and British universities or rely on reference managers that default to generic ‘Harvard’.",
        ],
        table: {
          headers: ["Element", "Australian Harvard (typical)", "UK Cite Them Right Harvard"],
          rows: [
            ["Author–Year In-Text", "(Smith 2024, p. 12)", "(Smith, 2024, p. 12)"],
            ["Multiple Authors (3+)", "(Smith et al. 2024)", "(Smith et al., 2024) — italicise et al. per uni"],
            ["Book Edition", "3rd edn / 3rd ed (no stop)", "3rd edn."],
            ["Publisher Location", "Melbourne: Oxford University Press", "Omitted in 12th edn / City: Publisher in earlier"],
            ["Journal Pages", "pp. 45–67 or 45-67 (check library)", "pp. 45–67 (always en-dash)"],
            ["Web Access Line", "viewed 12 October 2026, <https://...>", "Available at: https://... (Accessed: 12 October 2026)."],
          ],
        },
      },
      {
        heading: "4. Checking Reference-Manager Exports",
        body: [
          "Auto-generated citations from Google Scholar, Zotero, or Mendeley regularly drop italics, mis-capitalise journal titles, or omit UK ‘Available at:’ syntax. Always verify exported entries against your faculty's official referencing sheet.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which Harvard style should I use if my lecturer doesn't specify?",
        a: "Follow your university library's published referencing page — in the UK that is usually Cite Them Right Harvard; in Australia it is the institution's local AGPS/Australian Harvard guide.",
      },
    ],
    relatedServiceSlug: "editing-proofreading",
    sisterLink: {
      label: "UK Cite Them Right Harvard examples",
      url: "https://helpwithmyassignments.com/blog/uk-harvard-referencing-guide-cite-them-right-examples",
      context: "Looking for extra worked UK book, report, and legislation examples?",
    },
  },
  {
    slug: "balancing-part-time-work-uni-australia",
    title: "Balancing Part-Time Work & University Assignments in Australia",
    metaTitle: "Work & Uni Study Balance (Australia)",
    region: "Australia",
    category: "Study Strategy",
    readTime: "6 min read",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-26",
    image: "/images/blog/campus.webp",
    imageAlt: "Australian university campus courtyard",
    excerpt:
      "A realistic weekly blueprint for Australian domestic and international students balancing 48 hrs/fortnight shifts with HD-level essays and lab reports.",
    quickAnswer:
      "When balancing part-time work and uni assignments in Australia, reverse-plan every assessment 3 weeks out into four micro-blocks: Rubric & Sources (Week -3), Annotated Outline (Week -2), Rough Draft (Week -1), and Proofreading + Turnitin Check (72 hours before due). Protect two consistent 90-minute deep-work mornings rather than relying on late-night cramming after shifts.",
    sections: [
      {
        heading: "1. The 4-Block Reverse Schedule",
        body: [
          "Working hospitality, retail, aged care, or delivery shifts leaves low evening willpower. Shifting high-cognitive work (planning and thesis writing) to morning blocks dramatically cuts stress.",
        ],
        bullets: [
          "Week -3 (90 min): Decode the rubric criteria, highlight command verbs, download 6–8 peer-reviewed sources.",
          "Week -2 (2 hrs): Write topic sentences + bullet evidence under each section heading.",
          "Week -1 (3 hrs split across 2 days): Draft ugly first, ignoring perfect wording until sections exist.",
          "Day -3 to Day -1: Run structural feedback, spelling/AU English check, and citation audit.",
        ],
      },
      {
        heading: "2. Knowing When Special Consideration Applies",
        body: [
          "Australian universities (Monash, USyd, UNSW, UQ, Deakin, RMIT) accept medical or unexpected hardship documentation for short extensions — submit your request before the deadline whenever possible.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many hours should I leave between finishing a draft and Turnitin submission?",
        a: "Aim for at least 24 hours so you can re-read with fresh eyes, fix citation mismatches, and check formatting calmly.",
      },
    ],
    relatedServiceSlug: "coursework-guidance",
    sisterLink: {
      label: "Special Consideration guide (AU)",
      url: "https://helpwithmyassignments.com/blog/special-consideration-assignment-extension-australia",
      context: "Need help preparing extension documentation?",
    },
  },
  {
    slug: "balancing-part-time-work-uni-uk",
    title: "Balancing Part-Time Shifts & First-Class Essays in the UK",
    metaTitle: "Work & Uni Study Balance (UK)",
    region: "United Kingdom",
    category: "Study Strategy",
    readTime: "6 min read",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-26",
    image: "/images/blog/campus.webp",
    imageAlt: "UK university campus architecture",
    excerpt:
      "Practical time-blocking for UK undergraduates, Masters, and Student-route learners balancing 20-hour term-time work with module deadlines.",
    quickAnswer:
      "UK students balancing part-time shifts up to 20 hours weekly in term time achieve higher marks by anchoring one 3-hour reading block, two 90-minute drafting blocks, and a Sunday 45-minute rubric check — keeping essay writing moving every week even during peak retail or hospitality shifts.",
    sections: [
      {
        heading: "1. Respecting UK Term Compression",
        body: [
          "UK modules often cluster 2,500–4,000 word assessments into the final 3 weeks of term. Spreading drafting across weeks 4–9 avoids compounding late-penalty risks.",
        ],
        bullets: [
          "Map every module deadline onto one wall or digital calendar in Week 1.",
          "Flag 70%+ critical-analysis verbs early: 'evaluate', 'critique', 'synthesise'.",
          "Use Mitigating Circumstances / Extenuating Circumstances protocols proactively if genuine illness or disruption strikes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does starting early really save money on proofreading or coaching?",
        a: "Yes — booking draft feedback 14–21 days ahead uses our 0.95×–1.0× standard multiplier rather than 1.4×–1.6× urgent turnaround multipliers.",
      },
    ],
    relatedServiceSlug: "essay-feedback",
    sisterLink: {
      label: "UK Mitigating Circumstances extension guide",
      url: "https://helpwithmyassignments.com/blog/uk-mitigating-circumstances-assignment-extension-guide",
      context: "Facing unexpected disruption before a UK deadline?",
    },
  },
  {
    slug: "first-class-critical-analysis-essay-uk",
    title: "How to Write a First-Class (70%+) Critical Analysis Essay in the UK",
    metaTitle: "First-Class Essay Guide (UK 70%+)",
    region: "United Kingdom",
    category: "Writing Skills",
    readTime: "7 min read",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-25",
    image: "/images/blog/writing.webp",
    imageAlt: "Notebook and pen outlining a critical analysis essay",
    excerpt:
      "Upgrade your essays from a 2:2/2:1 description dump to a sharp 70%+ UK First-Class argument using the Claim–Evidence–Critique–Link paragraph engine.",
    quickAnswer:
      "To earn 70%+ (First-Class) in UK critical analysis essays, spend less than 25% of each body paragraph describing theory and over 75% evaluating it: compare competing scholars, interrogate methodological limitations, weigh contextual fit, and state explicitly how the evidence answers the essay question.",
    sections: [
      {
        heading: "1. Replace Summary With Evaluation",
        body: [
          "Markers repeatedly write ‘too descriptive’ because paragraphs list author after author without explaining why one finding is stronger or more relevant than another.",
        ],
        bullets: [
          "Claim: A crisp topic sentence asserting an analytical point.",
          "Evidence: Two contrasting peer-reviewed sources (not just one).",
          "Critique: Sample size, cultural context, date, or theoretical assumption.",
          "Link: Tie directly back to your central thesis.",
        ],
      },
      {
        heading: "2. Hedging & Signposting Like a Senior Academic",
        body: [
          "Balanced academic tone avoids absolutes (‘proves’, ‘obviously’) in favour of calibrated phrasing (‘indicates’, ‘remains contested’, ‘while compelling in UK contexts’).",
        ],
      },
      {
        heading: "3. UK Grade Descriptor Matrix (2:2 vs. 2:1 vs. First-Class)",
        body: [
          "Use this rubric translation before submitting any UK essay to see whether your draft reads like a summary (50s–60s) or an independent critical evaluation (70%+).",
        ],
        table: {
          headers: ["Criterion", "2:2 (50–59%)", "2:1 (60–69%)", "First-Class (70%+)"],
          rows: [
            ["Thesis", "Restates the prompt vaguely", "Clear answer maintained", "Nuanced, original position refined throughout"],
            ["Use of Sources", "Textbook-heavy summary", "Relevant journals, mostly listed", "Cross-source synthesis weighing methodological limits"],
            ["Counter-Arguments", "Missing or dismissed briefly", "One alternative noted", "Rigorous engagement & evidence-led rebuttal"],
            ["Style & Referencing", "Informal patches; errors", "Mostly consistent UK English", "Publication-grade clarity; pinpoint accuracy"],
          ],
        },
      },
      {
        heading: "4. Worked Counter-Argument Transition Phrases",
        body: [
          "Strong evaluation sentences explicitly link competing scholars: ‘Although [Author A] establishes X in urban cohorts, [Author B] challenges its transferability when…’, or ‘This finding remains persuasive for short-term outcomes, yet overlooks long-term structural incentives highlighted by…’.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the biggest difference between a 2:1 (62%) and a First (74%)?",
        a: "A 2:1 explains the literature accurately; a First synthesises tensions in the literature and builds an independent, tightly defended position.",
      },
    ],
    relatedServiceSlug: "essay-feedback",
  },
  {
    slug: "nursing-reflection-gibbs-au-uk",
    title: "Nursing Reflective Writing: Gibbs & Driscoll Cycles (AU & UK)",
    metaTitle: "Nursing Reflection: Gibbs & Driscoll",
    region: "AU & UK",
    category: "Subject Guides",
    readTime: "6 min read",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-28",
    image: "/images/blog/data.webp",
    imageAlt: "Healthcare student reviewing nursing reflection notes",
    excerpt:
      "Allocate words across Gibbs' 6 stages and Driscoll's model while staying compliant with NMBA (AU) and NMC (UK) confidentiality rules.",
    quickAnswer:
      "In a nursing reflection using Gibbs' Reflective Cycle (or Driscoll's What / So What / Now What model), keep Description under 15% of total word count and dedicate roughly 60% combined to Evaluation, Analysis (with peer-reviewed evidence), and Action Plan. Always anonymise patients, staff, and wards to meet NMBA (Australia) and NMC (UK) confidentiality standards.",
    sections: [
      {
        heading: "1. Ideal Word-Count Split for a 2,000-Word Gibbs Reflection",
        body: [
          "Students lose marks by writing 800 words of story and rushing Analysis at the end. Use this target budget:",
        ],
        bullets: [
          "Description: ~200–250 words (10–12%).",
          "Feelings: ~150–200 words (8–10%).",
          "Evaluation (what went well & less well): ~350 words (18%).",
          "Analysis (with peer-reviewed literature & NMBA/NMC codes): ~650 words (32%).",
          "Conclusion: ~250 words (12%).",
          "Action Plan (SMART clinical goals): ~350 words (18%).",
        ],
      },
      {
        heading: "2. Gibbs (6-Stage) vs. Driscoll (3-Stage) Quick Mapping",
        body: [
          "Many UK and Australian nursing rubrics allow either Gibbs (1988) or Driscoll (2007). Notice how Driscoll merges description and feelings so you reach clinical analysis faster.",
        ],
        table: {
          headers: ["Driscoll Stage", "Matching Gibbs Stages", "Target Share", "Core Evidence Needed"],
          rows: [
            ["What?", "Description + Feelings", "15–20%", "Brief anonymised clinical cue — zero patient IDs"],
            ["So What?", "Evaluation + Analysis", "55–60%", "Peer-reviewed nursing journals, NMBA/NMC codes, NICE/NHMRC"],
            ["Now What?", "Conclusion + Action Plan", "20–25%", "SMART goals with timeframe, training step & outcome check"],
          ],
        },
      },
      {
        heading: "3. Mandatory NMBA (AU) & NMC (UK) Confidentiality Checklist",
        body: [
          "Before uploading, remove real patient names, initials that identify rare cases, exact ward numbers, hospital names, shift dates, and colleague names. State clearly at the start: ‘In line with the NMC Code / NMBA Standards, pseudonyms have been applied throughout.’",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use 'I' in a nursing reflective essay?",
        a: "Yes — reflective writing intentionally blends first-person insight (‘I noticed…’) with third-person scholarly evidence (‘Consistent with ACSQHC / NICE guidance…’).",
      },
    ],
    relatedServiceSlug: "nursing-healthcare",
  },
  {
    slug: "mba-business-report-working-students",
    title: "MBA Business Report Structure for Working Professionals (AU & UK)",
    metaTitle: "MBA Business Report Structure Guide",
    region: "AU & UK",
    category: "Subject Guides",
    readTime: "6 min read",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-28",
    image: "/images/blog/business.webp",
    imageAlt: "Business strategy report and analytics charts",
    excerpt:
      "Move beyond textbook essays — structure sharp boardroom-grade MBA reports with KPI roadmaps, financial sensitivity, and concise executive summaries.",
    quickAnswer:
      "High-scoring MBA business reports give working professionals a clear report structure: Executive Summary (10% — written last), Context & Problem Definition, External/Internal Framework Analysis (PESTLE, Porter's, VRIO), Evaluated Strategic Options, Financial/Risk Assessment, and a phased Implementation Roadmap with owners, budgets, and KPIs.",
    sections: [
      {
        heading: "1. Write the Executive Summary Like a CEO Brief",
        body: [
          "Your Executive Summary is not an introduction — it summarises the key finding, preferred recommendation, expected ROI/impact, and primary risk in under one page.",
        ],
      },
      {
        heading: "2. Connect Analytics to Decisions",
        body: [
          "Whether using Excel forecasts or Power BI dashboards, every chart must carry an insight title stating the takeaway (e.g., ‘APAC margin fell 4.2% after Q2 freight spike’) rather than a vague label.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do Executive Summaries count toward word count?",
        a: "Always verify your module handbook — many Australian and UK business schools exclude the title page, Table of Contents, references, and appendices, while including the Executive Summary.",
      },
    ],
    relatedServiceSlug: "mba-strategy",
  },
  {
    slug: "editing-checklist-turnitin-au-uk",
    title: "12-Point Proofreading & Pre-Submission Checklist Before Turnitin",
    metaTitle: "Turnitin Proofreading Checklist",
    region: "AU & UK",
    category: "Editing",
    readTime: "5 min read",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-30",
    image: "/images/blog/ux.webp",
    imageAlt: "Pre-submission proofreading checklist on desk",
    excerpt:
      "Catch the silent 8–12% mark leaks — mixed spelling, orphaned citations, missing pinpoints, weak conclusions, and formatting slips — in one calm 30-minute pass.",
    quickAnswer:
      "Use this 12-point pre-submission checklist before uploading to Turnitin in Australia or the UK — run three quick sweeps: (1) Argument & Rubric (prompt answered, word count within ±10%), (2) Citations & Quotes (every in-text citation appears in the reference list and vice versa), and (3) Regional Language (consistent Australian or British English, headings, page numbers, and PDF/DOCX layout).",
    sections: [
      {
        heading: "1. Argument, Structure & Rubric Sweep",
        body: [
          "Read only your introduction, every paragraph's first sentence, and your conclusion. Do they tell one coherent story that directly answers the question?",
        ],
        bullets: [
          "Word count sits safely within ±10% of the rubric limit.",
          "Zero unsubstantiated claims in key body paragraphs.",
          "Conclusion introduces no brand-new citations or unargued claims.",
        ],
      },
      {
        heading: "2. Citation & Regional Spelling Sweep",
        body: [
          "Switch your Word/Docs spellcheck dictionary explicitly to ‘English (Australia)’ or ‘English (United Kingdom)’ — US defaults silently rewrite ‘analyse’, ‘colour’, and ‘organisation’.",
        ],
        bullets: [
          "Every in-text citation matches one exact reference-list entry.",
          "Zero dead links or missing access dates where required.",
          "Consistent italicisation of case names, journals, or book titles.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a low Turnitin similarity percentage guarantee a high grade?",
        a: "No — Turnitin flags text matches, not critical thinking. Focus equally on accurate paraphrasing, proper quote marks, and analytical depth.",
      },
    ],
    relatedServiceSlug: "editing-proofreading",
  },
  {
    slug: "dissertation-plan-working-students-uk",
    title: "Dissertation Time-Management Plan for Working Students (UK & AU)",
    metaTitle: "Dissertation Plan (AU & UK Students)",
    region: "United Kingdom",
    category: "Postgraduate",
    readTime: "7 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-30",
    image: "/images/blog/tech.webp",
    imageAlt: "Laptop and printed timeline for dissertation planning",
    excerpt:
      "Break a 12,000–15,000 word Masters dissertation into calm 2-week sprints so you never fall behind between work shifts and supervisor check-ins.",
    quickAnswer:
      "Manage a 12,000–15,000 word dissertation alongside work by using a 12-week sprint plan: Weeks 1–2 Proposal & Ethics, Weeks 3–5 Literature Matrix & Draft, Weeks 6–7 Methodology & Data Prep, Weeks 8–9 Findings & Analysis, Week 10 Discussion & Conclusion, and Weeks 11–12 Proofreading, Tables & Supervisor Revision.",
    sections: [
      {
        heading: "1. Build a Supervisor Feedback Buffer",
        body: [
          "Never treat supervisor deadlines as final deadlines. Add a 5-day internal buffer before every check-in so edits feel calm rather than frantic.",
        ],
      },
      {
        heading: "2. Format As You Draft",
        body: [
          "Use Heading 1/2/3 styles, automatic Table of Contents, and Zotero/EndNote from Day 1 — retrofitting 80 references at 2 AM before submission is completely avoidable.",
        ],
      },
      {
        heading: "3. Protect Weekly Time-Management Blocks",
        body: [
          "Working students studying part-time in the UK or Australia make steadier progress with three protected 90-minute deep-writing blocks per week than one exhausted Sunday marathon. Track daily word targets inside a simple spreadsheet, keep literature PDFs tagged by theme, and schedule final proofreading 72 hours before Turnitin upload.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I draft my Introduction first or last?",
        a: "Draft a temporary 250-word roadmap early, then rewrite the polished Introduction and Abstract last once your actual findings are locked in.",
      },
    ],
    relatedServiceSlug: "dissertation-coaching",
  },
  {
    slug: "academic-integrity-au-uk",
    title: "Academic Integrity & Ethical Study Support in Australia and the UK",
    metaTitle: "Academic Integrity Guide (AU & UK)",
    region: "AU & UK",
    category: "Integrity",
    readTime: "5 min read",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-30",
    image: "/images/blog/ai.webp",
    imageAlt: "Student reviewing university academic integrity guidelines",
    excerpt:
      "Understand TEQSA (Australia) and QAA (UK) expectations on tutoring, proofreading, AI tools, and draft feedback — and how to get support ethically.",
    quickAnswer:
      "Both TEQSA (Australia) and the QAA (United Kingdom) explicitly distinguish acceptable learning support — 1-on-1 tutoring, structural feedback, referencing coaching, and light proofreading — from prohibited contract cheating. You must always write, revise, and take authorship of the final work you submit.",
    sections: [
      {
        heading: "1. Green Light vs. Red Line Support",
        body: [
          "Ethical study support strengthens your capability instead of replacing it.",
        ],
        bullets: [
          "Green Light: Clarifying rubric terms, debating essay structure, auditing citation punctuation, learning software/Excel steps, light grammar proofreading.",
          "Red Line: Paying someone to write assessed work, submitting AI-generated essays undisclosed, or altering data.",
        ],
      },
      {
        heading: "2. Documenting Your Process",
        body: [
          "Keep dated outline versions, library PDFs, and Google Docs/Word version history — if ever questioned about authorship, your revision trail speaks clearly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use AI tools to brainstorm essay outlines?",
        a: "Always verify your unit guide: some AU and UK courses allow limited brainstorming with disclosure, while others prohibit AI entirely.",
      },
    ],
    relatedServiceSlug: "assignment-support",
    sisterLink: {
      label: "Australian academic integrity deep dive",
      url: "https://helpwithmyassignments.com/blog/academic-integrity-guide-australian-universities",
      context: "Read our complementary Australian university integrity briefing:",
    },
  },
];

export function getGuideBySlug(slug: string): StudyGuide | undefined {
  return STUDY_GUIDES.find((g) => g.slug === slug);
}
