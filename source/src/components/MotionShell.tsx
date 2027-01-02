"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Global Kinetic Interaction Shell:
 * - Precision orange '+' custom cursor reticle
 * - Magnetic hover pull on CTAs
 * - 3D tilt + spotlight glow on [data-tilt] cards
 * - Top scroll laser progress bar
 * - Google Ads SPA route-change page_view tracking (AW-17873267812)
 */
export default function MotionShell() {
  const pathname = usePathname();
  const isFirstRoute = useRef(true);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const laserRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isFirstRoute.current) {
      isFirstRoute.current = false;
      return;
    }
    const w = window as unknown as {
      __apGtagReady?: boolean;
      gtag?: (...args: unknown[]) => void;
    };
    if (w.__apGtagReady && typeof w.gtag === "function") {
      w.gtag("config", "AW-17873267812", {
        page_path: pathname,
        page_location: window.location.href,
      });
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let rafId = 0;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let activeCard: HTMLElement | null = null;
    let activeMag: HTMLElement | null = null;

    const updateLaser = () => {
      if (!laserRef.current) return;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, window.scrollY / docH));
      laserRef.current.style.transform = `scaleX(${prog})`;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement | null;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }

      // Morph cursor reticle on interactive elements
      const interactive = target?.closest("a, button, input, select, textarea, [role='tab'], [role='radio']");
      if (ringRef.current) {
        ringRef.current.classList.toggle("isActive", Boolean(interactive));
      }

      // Spotlight + 3D tilt on [data-tilt] cards
      const card = target?.closest("[data-tilt]") as HTMLElement | null;
      if (activeCard && activeCard !== card) {
        activeCard.style.transform = "";
        activeCard = null;
      }
      if (card && !reduced) {
        activeCard = card;
        const rect = card.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const rxDeg = ((cy / rect.height) - 0.5) * -7;
        const ryDeg = ((cx / rect.width) - 0.5) * 7;
        card.style.setProperty("--mx", `${cx}px`);
        card.style.setProperty("--my", `${cy}px`);
        card.style.transform = `perspective(900px) rotateX(${rxDeg.toFixed(2)}deg) rotateY(${ryDeg.toFixed(2)}deg) translateY(-4px)`;
      }

      // Magnetic button pull
      const mag = target?.closest(".btnPrimary, .btnAccent, .btnOutline, [data-magnetic]") as HTMLElement | null;
      if (activeMag && activeMag !== mag) {
        activeMag.style.transform = "";
        activeMag = null;
      }
      if (mag && !reduced) {
        activeMag = mag;
        const rect = mag.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        mag.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const onLeave = () => {
      if (activeCard) {
        activeCard.style.transform = "";
        activeCard = null;
      }
      if (activeMag) {
        activeMag.style.transform = "";
        activeMag = null;
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    updateLaser();
    window.addEventListener("scroll", updateLaser, { passive: true });
    if (!coarse && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateLaser);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={laserRef} className="scrollLaser" aria-hidden="true" />
      <div ref={dotRef} className="customCursorDot" aria-hidden="true" />
      <div ref={ringRef} className="customCursorRing" aria-hidden="true" />
    </>
  );
}
