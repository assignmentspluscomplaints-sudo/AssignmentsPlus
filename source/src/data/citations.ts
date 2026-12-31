export interface CitationExample {
  id: string;
  label: string;
  region: "Australia" | "United Kingdom" | "AU & UK";
  sourceType: string;
  wrong: string;
  wrongNote: string;
  right: string;
  rule: string;
}

export const CITATION_EXAMPLES: CitationExample[] = [
  {
    id: "aglc4",
    label: "AGLC4",
    region: "Australia",
    sourceType: "High Court Case Footnote",
    wrong: "Mabo v. Queensland (No. 2) (1992), 175 CLR 1, page 15.",
    wrongNote: "Full stops in ‘v.’ and ‘No.’, comma before report series, and word ‘page’ violate AGLC4 rule 2.2.",
    right: "Mabo v Queensland [No 2] (1992) 175 CLR 1, 15.",
    rule: "No full stops after ‘v’ or ‘No’, square brackets for ‘[No 2]’, space-only pinpoint after comma, and terminal full stop.",
  },
  {
    id: "oscola",
    label: "OSCOLA",
    region: "United Kingdom",
    sourceType: "UK Supreme Court Case",
    wrong: "Donoghue v. Stevenson, [1932] AC 562, p. 580.",
    wrongNote: "Avoid full stop after ‘v’, extra comma after parties, and ‘p.’ before a pinpoint page.",
    right: "Donoghue v Stevenson [1932] AC 562, 580.",
    rule: "Italicise party names, omit full stop after ‘v’, omit comma before square bracket year, and give bare pinpoint number.",
  },
  {
    id: "apa7",
    label: "APA 7th",
    region: "AU & UK",
    sourceType: "Journal Article Reference",
    wrong: "Smith, John, & Jones, Amy (2024). Critical Thinking in Higher Ed. Higher Education Review, 42(3), pp. 112-129.",
    wrongNote: "Use initials (not full first names), sentence case for article title, remove ‘pp.’, and use an en-dash.",
    right: "Smith, J., & Jones, A. (2024). Critical thinking in higher education. Higher Education Review, 42(3), 112–129. https://doi.org/10.xxxx/example",
    rule: "Surname + initials, sentence-case title, italics on journal & volume only, en-dash page range, and active DOI URL.",
  },
  {
    id: "uk-harvard",
    label: "Harvard (UK)",
    region: "United Kingdom",
    sourceType: "Cite Them Right — Book",
    wrong: "Cottrell, Stella, The Study Skills Handbook, Palgrave, 2019.",
    wrongNote: "Year must follow author in brackets, initials only, edition noted if beyond 1st, and publisher location follows CTR style.",
    right: "Cottrell, S. (2019) The study skills handbook. 5th edn. London: Red Globe Press.",
    rule: "Cite Them Right puts year in parentheses, italicises book titles in sentence case, and uses ‘5th edn.’ before place: publisher.",
  },
];
