"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ASSIGNMENT_TYPE_OPTIONS,
  CURRENCIES,
  DEADLINE_OPTIONS,
  LEVEL_OPTIONS,
  PRICING_CONFIG,
  calculateQuote,
  type AcademicLevelKey,
  type AssignmentTypeKey,
  type CurrencyCode,
  type DeadlineKey,
} from "@/lib/pricing";
import styles from "./StudioCalculator.module.css";

interface StudioCalculatorProps {
  defaultCurrency?: CurrencyCode;
  defaultType?: AssignmentTypeKey;
  theme?: "light" | "dark";
}

export default function StudioCalculator({
  defaultCurrency = "AUD",
  defaultType = "essay",
  theme = "light",
}: StudioCalculatorProps) {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);
  const [assignmentType, setAssignmentType] = useState<AssignmentTypeKey>(defaultType);
  const [level, setLevel] = useState<AcademicLevelKey>("undergraduate");
  const [deadline, setDeadline] = useState<DeadlineKey>("14_days");
  const [wordCount, setWordCount] = useState<number>(defaultType === "ppt_presentation" ? 12 : 2000);
  const [referralDiscount, setReferralDiscount] = useState<boolean>(false);

  const isPresentation = assignmentType === "ppt_presentation";

  const handleTypeChange = (nextType: AssignmentTypeKey) => {
    setAssignmentType(nextType);
    if (nextType === "ppt_presentation" && wordCount > 100) {
      setWordCount(12);
    } else if (nextType !== "ppt_presentation" && wordCount < 250) {
      setWordCount(2000);
    }
  };

  const quote = useMemo(
    () =>
      calculateQuote({
        assignmentType,
        academicLevel: level,
        wordCount,
        deadline,
        currency,
        referralDiscount,
      }),
    [assignmentType, level, wordCount, deadline, currency, referralDiscount]
  );

  const selectedType = ASSIGNMENT_TYPE_OPTIONS.find((t) => t.value === assignmentType) || ASSIGNMENT_TYPE_OPTIONS[0];
  const selectedLevel = LEVEL_OPTIONS.find((l) => l.value === level) || LEVEL_OPTIONS[1];
  const selectedDeadline = DEADLINE_OPTIONS.find((d) => d.value === deadline) || DEADLINE_OPTIONS[1];
  const selectedCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const whole = Math.floor(quote.estimatedPrice);
  const dec = (quote.estimatedPrice - whole).toFixed(2).slice(1);

  const handleLockEstimate = () => {
    try {
      sessionStorage.setItem(
        "ap_quote_prefill",
        JSON.stringify({
          type: selectedType.label,
          level: selectedLevel.label,
          count: String(quote.count),
          unit: quote.unit,
          deadline: selectedDeadline.label,
          currency: quote.currency,
          estimate: `${quote.currencySymbol}${quote.estimatedPrice.toFixed(2)}`,
        })
      );
    } catch {
      // sessionStorage may be disabled in private browsing
    }
  };

  return (
    <div className={styles.wrap} id="calculator">
      <form
        className={`${styles.controls} ${theme === "dark" ? styles.controlsDark : ""}`}
        onSubmit={(e) => e.preventDefault()}
        toolname="calculate_assignment_price"
        tooldescription="Calculate an instant ethical academic support estimate in AUD, GBP, NZD, USD, CAD, or INR."
      >
        {/* Currency selector */}
        <div>
          <div className={styles.groupLabel}>
            <span>01. Currency / Region</span>
            <span>AU &amp; UK Priority</span>
          </div>
          <div className={styles.currencyRow} role="radiogroup" aria-label="Currency">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                role="radio"
                aria-checked={currency === c.code}
                onClick={() => setCurrency(c.code)}
                className={`${styles.currPill} ${currency === c.code ? styles.currPillActive : ""}`}
              >
                {c.flag} {c.code} ({c.symbol})
              </button>
            ))}
          </div>
        </div>

        {/* Assignment Type */}
        <div>
          <label htmlFor="calc-type" className={styles.groupLabel}>
            <span>02. Support Discipline</span>
            <span>Base {quote.currencySymbol}{quote.perUnitConverted.toFixed(2)} / {isPresentation ? "slide" : "1k words"}</span>
          </label>
          <select
            id="calc-type"
            value={assignmentType}
            onChange={(e) => handleTypeChange(e.target.value as AssignmentTypeKey)}
            className={styles.select}
          >
            {ASSIGNMENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} — {opt.note}
              </option>
            ))}
          </select>
        </div>

        {/* Level */}
        <div>
          <div className={styles.groupLabel}>
            <span>03. Academic Level</span>
            <span>&times;{selectedLevel.mult.toFixed(2)} multiplier</span>
          </div>
          <div className={styles.chipGrid} role="radiogroup" aria-label="Academic level">
            {LEVEL_OPTIONS.map((l) => (
              <button
                key={l.value}
                type="button"
                role="radio"
                aria-checked={level === l.value}
                onClick={() => setLevel(l.value)}
                className={`${styles.chip} ${level === l.value ? styles.chipActive : ""}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Volume slider */}
        <div>
          <label htmlFor="calc-count" className={styles.groupLabel}>
            <span>04. {isPresentation ? "Slide Count" : "Word Count"}</span>
            <span>
              {isPresentation
                ? `₹${PRICING_CONFIG.pptSlideBaseInr} INR base/slide`
                : `≈ ${Math.max(1, Math.round(wordCount / 275))} double-spaced pages`}
            </span>
          </label>
          <div className={styles.rangeRow}>
            <input
              type="range"
              aria-label={isPresentation ? "Slide count slider" : "Word count slider"}
              min={isPresentation ? 1 : 250}
              max={isPresentation ? 60 : 15000}
              step={isPresentation ? 1 : 250}
              value={Math.min(wordCount, isPresentation ? 60 : 15000)}
              onChange={(e) => setWordCount(Number(e.target.value))}
              className={styles.range}
            />
            <input
              id="calc-count"
              type="number"
              min={isPresentation ? 1 : 250}
              max={isPresentation ? 200 : 50000}
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value) || (isPresentation ? 1 : 250))}
              className={styles.numInput}
            />
          </div>
        </div>

        {/* Deadline */}
        <div>
          <div className={styles.groupLabel}>
            <span>05. Turnaround Window</span>
            <span>{selectedDeadline.label} (&times;{selectedDeadline.mult.toFixed(2)})</span>
          </div>
          <div className={styles.deadlineGrid} role="radiogroup" aria-label="Deadline">
            {DEADLINE_OPTIONS.map((d) => (
              <button
                key={d.value}
                type="button"
                role="radio"
                aria-checked={deadline === d.value}
                onClick={() => setDeadline(d.value)}
                className={`${styles.deadlineBtn} ${deadline === d.value ? styles.deadlineBtnActive : ""}`}
              >
                {d.short}
              </button>
            ))}
          </div>
        </div>

        {/* Referral toggle */}
        <label className={styles.toggleRow}>
          <span>Apply referral / returning student code (+5% off)</span>
          <input
            type="checkbox"
            checked={referralDiscount}
            onChange={(e) => setReferralDiscount(e.target.checked)}
          />
        </label>
      </form>

      {/* Live Receipt Ticket */}
      <aside className={styles.ticket} aria-live="polite" aria-label="Live quote summary">
        <div className={styles.ticketHead}>
          <span>Studio Estimate Ticket</span>
          <span className={styles.ticketStamp}>{selectedCurrency.flag} {quote.currency}</span>
        </div>

        <div className={styles.priceDisplay}>
          <span className={styles.priceSymbol}>{quote.currencySymbol}</span>
          <span className={styles.priceWhole}>{whole}</span>
          <span className={styles.priceDec}>{dec}</span>
        </div>

        <div className={styles.strikeRow}>
          <span className={styles.strikePrice}>
            {quote.currencySymbol}{quote.originalPrice.toFixed(2)}
          </span>
          <span className={styles.savePill}>
            Save {quote.discountPercent}% ({quote.currencySymbol}{quote.savingsAmount.toFixed(2)})
          </span>
        </div>

        <div className={styles.breakdown}>
          <div className={styles.bRow}>
            <span className={styles.bKey}>Discipline</span>
            <span className={styles.bVal}>{selectedType.shortLabel}</span>
          </div>
          <div className={styles.bRow}>
            <span className={styles.bKey}>Level</span>
            <span className={styles.bVal}>{selectedLevel.label} (&times;{quote.levelMultiplier.toFixed(2)})</span>
          </div>
          <div className={styles.bRow}>
            <span className={styles.bKey}>Volume</span>
            <span className={styles.bVal}>{quote.count.toLocaleString()} {quote.unit}</span>
          </div>
          <div className={styles.bRow}>
            <span className={styles.bKey}>Window</span>
            <span className={styles.bVal}>{selectedDeadline.label} (&times;{quote.deadlineMultiplier.toFixed(2)})</span>
          </div>
        </div>

        <ul className={styles.includes}>
          {quote.included.map((item) => (
            <li key={item}>
              <span className={styles.check} aria-hidden="true">&#10003;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link href="/contact/" onClick={handleLockEstimate} className={styles.ticketCta}>
          Lock This Estimate &rarr;
        </Link>
        <p className={styles.ticketFoot}>
          Ethical tutoring &amp; draft feedback only &middot; No surprise fees
        </p>
      </aside>
    </div>
  );
}
