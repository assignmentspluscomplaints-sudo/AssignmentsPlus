"use client";

import { useEffect } from "react";

export default function AdsConversion({ sendTo }: { sendTo: string }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as unknown as {
      __apGtagReady?: boolean;
      gtag?: (...args: unknown[]) => void;
    };
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;

    const fire = () => {
      if (cancelled) return;
      if (w.__apGtagReady && typeof w.gtag === "function") {
        w.gtag("event", "conversion", { send_to: sendTo });
        return;
      }
      if (attempts < 80) {
        attempts += 1;
        timer = setTimeout(fire, 50);
      }
    };

    fire();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [sendTo]);

  return null;
}
