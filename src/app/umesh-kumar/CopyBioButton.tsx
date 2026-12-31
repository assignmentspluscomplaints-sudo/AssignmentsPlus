"use client";

import { useState } from "react";

export default function CopyBioButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className="btnAccent">
      {copied ? "Bio Copied ✓" : "Copy Press Bio"}
    </button>
  );
}
