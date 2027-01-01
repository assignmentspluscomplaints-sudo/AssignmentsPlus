"use client";

import Link from "next/link";
import { FOUNDER, SITE, SITE_URL, SISTER_SITES } from "@/lib/config";
import styles from "./Footer.module.css";

const SHARE_URL = encodeURIComponent(`${SITE_URL}/`);
const SHARE_TEXT = encodeURIComponent(
  "AssignmentsPlus — Ethical assignment help, essay feedback & proofreading for AU & UK students."
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div>
            <div className={styles.brandLockup}>
              <span className={styles.brandLogoBox}>
                <img
                  src="/logo.png"
                  alt="AssignmentsPlus logo"
                  width={32}
                  height={32}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </span>
              <span>
                Assignments<span style={{ color: "#FF7900" }}>Plus</span>
              </span>
            </div>
            <p className={styles.brandText}>{SITE.ethicalPromise}</p>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>Australia (AUD)</span>
              <span className={styles.badge}>United Kingdom (GBP)</span>
              <span className={styles.badge}>24/7 Support</span>
            </div>
          </div>

          <nav aria-label="Services links">
            <p className={styles.colTitle}>Services</p>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/services/assignment-support">Assignment Support</Link></li>
              <li><Link className={styles.link} href="/services/essay-feedback">Essay Feedback</Link></li>
              <li><Link className={styles.link} href="/services/dissertation-coaching">Dissertation Coaching</Link></li>
              <li><Link className={styles.link} href="/services/law-aglc-oscola">Law (AGLC4 / OSCOLA)</Link></li>
              <li><Link className={styles.link} href="/services/nursing-healthcare">Nursing &amp; Healthcare</Link></li>
              <li><Link className={styles.link} href="/services/editing-proofreading">Proofreading &amp; Editing</Link></li>
              <li><Link className={styles.link} href="/services">All 16 Services &rarr;</Link></li>
            </ul>
          </nav>

          <nav aria-label="Regions and tools links">
            <p className={styles.colTitle}>Regions &amp; Tools</p>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/australia">Australia Hub (en-AU)</Link></li>
              <li><Link className={styles.link} href="/uk">United Kingdom Hub (en-GB)</Link></li>
              <li><Link className={styles.link} href="/shop">Shop (50 Packages)</Link></li>
              <li><Link className={styles.link} href="/calculator">Quote Calculator</Link></li>
              <li><Link className={styles.link} href="/guides">Study Guides &amp; Blog</Link></li>
              <li><Link className={styles.link} href="/contact">Contact &amp; Book</Link></li>
              <li><Link className={styles.link} href="/sitemap/">HTML Sitemap</Link></li>
            </ul>
          </nav>

          <nav aria-label="Company and founder links">
            <p className={styles.colTitle}>Company &amp; Founder</p>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/umesh-kumar">Founder — Umesh Kumar</Link></li>
              <li><Link className={styles.link} href="/about">About &amp; Integrity Charter</Link></li>
              <li><Link className={styles.link} href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className={styles.link} href="/terms">Terms of Service</Link></li>
              <li><Link className={styles.link} href="/refund-policy">Refund Policy</Link></li>
              <li>
                <a className={styles.link} href={FOUNDER.linkedinUrl} target="_blank" rel="me noopener noreferrer">
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.sisterNote}>
          <span>
            Independent academic support network founded by{" "}
            <Link href="/umesh-kumar" className={styles.sisterLink}>
              Umesh Kumar (Bio)
            </Link>{" "}
            · Official domain: <strong>assigmentsplus.in</strong>
          </span>
          <div className={styles.sisterLinks}>
            <a
              href={SISTER_SITES.helpWithMyAssignments.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sisterLink}
            >
              Sister Hub: helpwithmyassignments.com
            </a>
          </div>
        </div>

        <div className={styles.shareRow} aria-label="Share AssignmentsPlus">
          <span className={styles.shareLabel}>Share:</span>
          <div className={styles.shareLinks}>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${SHARE_URL}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sharePill}
              aria-label="Share on LinkedIn"
            >
              Share on LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${SHARE_URL}&text=${SHARE_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sharePill}
              aria-label="Share on X"
            >
              X / Twitter
            </a>
            <a
              href={`https://api.whatsapp.com/send?text=${SHARE_TEXT}%20${SHARE_URL}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sharePill}
              aria-label="Share on WhatsApp"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${SHARE_URL}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sharePill}
              aria-label="Share on Facebook"
            >
              Facebook
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent("AssignmentsPlus — AU & UK Academic Support")}&body=${SHARE_TEXT}%20${SHARE_URL}`}
              className={styles.sharePill}
              aria-label="Share via Email"
            >
              Email
            </a>
          </div>
        </div>

        <div className={styles.giantWord} aria-hidden="true">
          Assignments<span className={styles.giantPlus}>Plus</span>
        </div>

        <div className={styles.bottomRow}>
          <span>&copy; {year} AssignmentsPlus. All rights reserved.</span>
          <div className={styles.bottomLinks}>
            <Link href="/about/">Academic Integrity</Link>
            <Link href="/sitemap/">Directory</Link>
            <Link href="/contact/">Support Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
