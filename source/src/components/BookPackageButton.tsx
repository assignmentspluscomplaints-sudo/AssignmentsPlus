"use client";

import Link from "next/link";

interface BookPackageButtonProps {
  type: string;
  level: string;
  count: number;
  unit: string;
  deadline: string;
  currency: string;
  estimate: string;
}

export default function BookPackageButton({
  type,
  level,
  count,
  unit,
  deadline,
  currency,
  estimate,
}: BookPackageButtonProps) {
  const handleClick = () => {
    try {
      sessionStorage.setItem(
        "ap_quote_prefill",
        JSON.stringify({
          type,
          level,
          count: String(count),
          unit,
          deadline,
          currency,
          estimate,
        })
      );
    } catch {
      // sessionStorage may be unavailable
    }
  };

  return (
    <Link
      href="/contact/"
      onClick={handleClick}
      className="btnAccent"
      style={{ width: "100%" }}
    >
      Book This Package &rarr;
    </Link>
  );
}
