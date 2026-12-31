/**
 * Shared pricing engine for AssignmentsPlus.
 * Matches the exact calculation model used across sister platform helpwithmyassignments.com:
 * - Base AUD rates per 1,000 words
 * - PPT presentations: ₹120 INR per slide converted via inrPerAud (55.0)
 * - Academic level & deadline multipliers
 * - Displayed original price = calculatedPrice * 1.25 (20% base discount)
 * - Referral discount adds +5% off (calculatedPrice * 0.95, 25% total displayed savings)
 */

export type CurrencyCode = "AUD" | "GBP" | "NZD" | "USD" | "CAD" | "INR";
export type AssignmentTypeKey =
  | "coursework"
  | "essay"
  | "lab_report"
  | "research"
  | "nursing"
  | "law"
  | "case_study"
  | "engineering"
  | "programming"
  | "mba"
  | "dissertation"
  | "thesis"
  | "ppt_presentation";
export type AcademicLevelKey = "high_school" | "undergraduate" | "masters" | "phd";
export type DeadlineKey =
  | "24_hours"
  | "48_hours"
  | "3_days"
  | "5_days"
  | "7_days"
  | "14_days"
  | "21_days";

export interface CurrencyConfig {
  code: CurrencyCode;
  countryCode: string;
  country: string;
  symbol: string;
  rate: number;
  flag: string;
  featured?: boolean;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: "AUD", countryCode: "AU", country: "Australia", symbol: "$", rate: 1.0, flag: "AU", featured: true },
  { code: "GBP", countryCode: "GB", country: "United Kingdom", symbol: "£", rate: 0.52, flag: "UK", featured: true },
  { code: "NZD", countryCode: "NZ", country: "New Zealand", symbol: "$", rate: 1.07, flag: "NZ" },
  { code: "USD", countryCode: "US", country: "United States", symbol: "$", rate: 0.66, flag: "US" },
  { code: "CAD", countryCode: "CA", country: "Canada", symbol: "$", rate: 0.9, flag: "CA" },
  { code: "INR", countryCode: "IN", country: "India", symbol: "₹", rate: 55.0, flag: "IN" },
];

export const PRICING_CONFIG = {
  wordCountBase: 1000,
  pptSlideBaseInr: 120,
  inrPerAud: 55.0,
  basePricesAudPer1000Words: {
    coursework: 16.5,
    essay: 18.15,
    lab_report: 19.8,
    research: 21.78,
    nursing: 22.5,
    law: 24.0,
    case_study: 24.2,
    engineering: 26.0,
    programming: 26.62,
    mba: 27.5,
    dissertation: 30.25,
    thesis: 33.0,
  } as Record<string, number>,
  levelMultipliers: {
    high_school: 0.85,
    undergraduate: 1.0,
    masters: 1.35,
    phd: 1.7,
  } as Record<AcademicLevelKey, number>,
  deadlineMultipliers: {
    "24_hours": 1.6,
    "48_hours": 1.4,
    "3_days": 1.3,
    "5_days": 1.2,
    "7_days": 1.1,
    "14_days": 1.0,
    "21_days": 0.95,
  } as Record<DeadlineKey, number>,
};

export const ASSIGNMENT_TYPE_OPTIONS: {
  value: AssignmentTypeKey;
  label: string;
  shortLabel: string;
  baseAud: number;
  note: string;
}[] = [
  { value: "essay", label: "Essay Feedback & Coaching", shortLabel: "Essay", baseAud: 18.15, note: "Thesis, argument & flow" },
  { value: "coursework", label: "Coursework Support", shortLabel: "Coursework", baseAud: 16.5, note: "Weekly modules & briefs" },
  { value: "research", label: "Research Paper Guidance", shortLabel: "Research", baseAud: 21.78, note: "Sources, method & synthesis" },
  { value: "law", label: "Law (AGLC4 / OSCOLA)", shortLabel: "Law", baseAud: 24.0, note: "IRAC & case citations" },
  { value: "nursing", label: "Nursing & Healthcare", shortLabel: "Nursing", baseAud: 22.5, note: "PICOT, Gibbs & care plans" },
  { value: "case_study", label: "Case Study Analysis", shortLabel: "Case Study", baseAud: 24.2, note: "Frameworks & evaluation" },
  { value: "mba", label: "MBA & Business Strategy", shortLabel: "MBA", baseAud: 27.5, note: "Reports, DCF & strategy" },
  { value: "programming", label: "Programming & CS", shortLabel: "CS / Code", baseAud: 26.62, note: "Python, SQL, AI & docs" },
  { value: "engineering", label: "Engineering Report", shortLabel: "Engineering", baseAud: 26.0, note: "Technical structure & IEEE" },
  { value: "lab_report", label: "Science Lab Report", shortLabel: "Lab Report", baseAud: 19.8, note: "Methods, stats & APA/IEEE" },
  { value: "dissertation", label: "Dissertation Coaching", shortLabel: "Dissertation", baseAud: 30.25, note: "Chapters, lit review & edit" },
  { value: "thesis", label: "Thesis / PhD Review", shortLabel: "Thesis", baseAud: 33.0, note: "Doctoral-level feedback" },
  { value: "ppt_presentation", label: "PPT Presentation Coaching", shortLabel: "PPT Slides", baseAud: 2.18, note: "₹120 INR base per slide" },
];

export const LEVEL_OPTIONS: { value: AcademicLevelKey; label: string; mult: number }[] = [
  { value: "high_school", label: "Year 12 / A-Level", mult: 0.85 },
  { value: "undergraduate", label: "Undergraduate", mult: 1.0 },
  { value: "masters", label: "Masters / MBA", mult: 1.35 },
  { value: "phd", label: "PhD / Doctoral", mult: 1.7 },
];

export const DEADLINE_OPTIONS: { value: DeadlineKey; label: string; short: string; mult: number }[] = [
  { value: "21_days", label: "21+ Days (Save 5%)", short: "21+d", mult: 0.95 },
  { value: "14_days", label: "14 Days (Standard)", short: "14d", mult: 1.0 },
  { value: "7_days", label: "7 Days", short: "7d", mult: 1.1 },
  { value: "5_days", label: "5 Days", short: "5d", mult: 1.2 },
  { value: "3_days", label: "3 Days", short: "3d", mult: 1.3 },
  { value: "48_hours", label: "48 Hours (Express)", short: "48h", mult: 1.4 },
  { value: "24_hours", label: "24 Hours (Priority)", short: "24h", mult: 1.6 },
];

export interface QuoteInput {
  assignmentType: string;
  academicLevel: string;
  wordCount: number;
  deadline: string;
  currency?: string;
  referralDiscount?: boolean;
}

export interface QuoteResult {
  assignmentType: string;
  academicLevel: string;
  deadline: string;
  unit: "words" | "slides";
  count: number;
  currency: CurrencyCode;
  currencySymbol: string;
  baseAud: number;
  levelMultiplier: number;
  deadlineMultiplier: number;
  originalPrice: number;
  estimatedPrice: number;
  savingsAmount: number;
  discountPercent: number;
  perUnitConverted: number;
  included: string[];
}

export function getCurrency(code?: string): CurrencyConfig {
  const upper = (code || "AUD").toUpperCase();
  return CURRENCIES.find((c) => c.code === upper) || CURRENCIES[0];
}

export function calculateQuote(params: QuoteInput): QuoteResult {
  const type = (params.assignmentType || "essay").toLowerCase();
  const level = (params.academicLevel || "undergraduate").toLowerCase() as AcademicLevelKey;
  const deadline = (params.deadline || "14_days").toLowerCase() as DeadlineKey;
  const currInfo = getCurrency(params.currency);

  const isPresentation = type === "ppt_presentation";
  const count = isPresentation
    ? Math.max(1, Math.min(200, Math.round(Number(params.wordCount) || 10)))
    : Math.max(250, Math.min(50000, Math.round(Number(params.wordCount) || 2000)));

  const levelMult = PRICING_CONFIG.levelMultipliers[level] ?? 1.0;
  const deadlineMult = PRICING_CONFIG.deadlineMultipliers[deadline] ?? 1.0;

  let baseCalculatedAud: number;
  let baseUnitAud: number;

  if (isPresentation) {
    baseUnitAud = PRICING_CONFIG.pptSlideBaseInr / PRICING_CONFIG.inrPerAud;
    baseCalculatedAud = baseUnitAud * levelMult * deadlineMult * count;
  } else {
    baseUnitAud =
      PRICING_CONFIG.basePricesAudPer1000Words[type] ??
      PRICING_CONFIG.basePricesAudPer1000Words.essay;
    baseCalculatedAud =
      baseUnitAud * levelMult * deadlineMult * (count / PRICING_CONFIG.wordCountBase);
  }

  const originalAud = baseCalculatedAud * 1.25;
  const finalAud = params.referralDiscount ? baseCalculatedAud * 0.95 : baseCalculatedAud;
  const discountPercent = params.referralDiscount ? 25 : 20;

  const originalPrice = Number((originalAud * currInfo.rate).toFixed(2));
  const estimatedPrice = Number((finalAud * currInfo.rate).toFixed(2));
  const savingsAmount = Number((originalPrice - estimatedPrice).toFixed(2));

  return {
    assignmentType: type,
    academicLevel: level,
    deadline,
    unit: isPresentation ? "slides" : "words",
    count,
    currency: currInfo.code,
    currencySymbol: currInfo.symbol,
    baseAud: Number(baseUnitAud.toFixed(2)),
    levelMultiplier: levelMult,
    deadlineMultiplier: deadlineMult,
    originalPrice,
    estimatedPrice,
    savingsAmount,
    discountPercent,
    perUnitConverted: Number((baseUnitAud * currInfo.rate).toFixed(2)),
    included: [
      "Rubric-aligned structural & critical-analysis feedback",
      "Clear margin notes so you revise and retain authorship",
      "Referencing check (AGLC4, APA 7th, Harvard, OSCOLA, MHRA)",
      "AU (AEST/AEDT/AWST) & UK (GMT/BST) time-zone coverage",
      "Direct follow-up clarification on every comment",
    ],
  };
}
