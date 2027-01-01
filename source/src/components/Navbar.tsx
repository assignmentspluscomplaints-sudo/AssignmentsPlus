"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/calculator", label: "Calculator" },
  { href: "/australia", label: "Australia" },
  { href: "/uk", label: "UK" },
  { href: "/guides", label: "Guides" },
  { href: "/umesh-kumar", label: "Umesh Kumar" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [clocks, setClocks] = useState<{ syd: string; ldn: string }>({
    syd: "--:--",
    ldn: "--:--",
  });

  useEffect(() => {
    const updateClocks = () => {
      try {
        const now = new Date();
        const fmt = (tz: string) =>
          new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: tz,
          }).format(now);
        setClocks({
          syd: fmt("Australia/Sydney"),
          ldn: fmt("Europe/London"),
        });
      } catch {
        setClocks({ syd: "AEST", ldn: "GMT" });
      }
    };
    updateClocks();
    const timer = setInterval(updateClocks, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.clocks}>
            <span className={styles.clockItem}>
              <span className={styles.liveDot} aria-hidden="true" />
              SYD {clocks.syd}
            </span>
            <span className={styles.clockItem}>LDN {clocks.ldn}</span>
          </div>
          <span className={styles.topbarNote}>
            Ethical Tutoring, Draft Feedback &amp; Referencing Studio — AU &amp; UK Desks Open 24/7
          </span>
        </div>
      </div>

      <div className={styles.navInner}>
        <Link href="/" className={styles.brand} aria-label="AssignmentsPlus Home">
          <span className={styles.logoBox}>
            <img
              src="/logo.png"
              alt="AssignmentsPlus logo"
              width={32}
              height={32}
            />
          </span>
          <span>
            Assignments<span className={styles.brandPlus}>Plus</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.links}>
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.link} ${active ? styles.linkActive : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <Link href="/shop" className={styles.shopBtn}>
            <span className={styles.shopDot} aria-hidden="true" />
            Shop
          </Link>
          <div className={styles.regionSwitch} aria-label="Region hub switcher">
            <Link
              href="/australia"
              className={`${styles.regionLink} ${pathname === "/australia" ? styles.regionLinkActive : ""}`}
            >
              en-AU
            </Link>
            <Link
              href="/uk"
              className={`${styles.regionLink} ${pathname === "/uk" ? styles.regionLinkActive : ""}`}
            >
              en-GB
            </Link>
          </div>
          <Link href="/contact" className={styles.ctaBtn}>
            Get Quote &rarr;
          </Link>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div className={`${styles.mobileDrawer} ${styles.mobileDrawerOpen}`}>
          <Link href="/shop" className={styles.mobileLink}>
            <span>Shop — 50 Packages</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.mobileLink}>
              <span>{item.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
          <Link href="/about" className={styles.mobileLink}>
            <span>About &amp; Integrity</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link href="/contact" className="btnAccent" style={{ marginTop: "0.75rem" }}>
            Book Tutoring or Feedback &rarr;
          </Link>
        </div>
      )}
    </header>
  );
}
