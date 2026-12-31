import Link from "next/link";
import { FOUNDER, SITE, SISTER_SITES } from "@/lib/config";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.7rem",
                fontWeight: 800,
                fontSize: "1.28rem",
                letterSpacing: "-0.03em",
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  overflow: "hidden",
                  background: "#fff",
                  display: "inline-flex",
                  boxShadow: "0 0 20px rgba(255,121,0,0.4)",
                }}
              >
                <img src="/logo.png" alt="AssignmentsPlus logo" width={34} height={34} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </span>
              <span>
                Assignments<span style={{ color: "#FF7900" }}>Plus</span>
              </span>
            </Link>
            <p className={styles.brandText}>
              {SITE.ethicalPromise}
            </p>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>Australia (AUD)</span>
              <span className={styles.badge}>United Kingdom (GBP)</span>
              <span className={styles.badge}>24/7 Support</span>
            </div>
          </div>

          <div>
            <h2 className={styles.colTitle}>Services</h2>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/services/assignment-support">Assignment Support</Link></li>
              <li><Link className={styles.link} href="/services/essay-feedback">Essay Feedback</Link></li>
              <li><Link className={styles.link} href="/services/dissertation-coaching">Dissertation Coaching</Link></li>
              <li><Link className={styles.link} href="/services/law-aglc-oscola">Law (AGLC4 / OSCOLA)</Link></li>
              <li><Link className={styles.link} href="/services/nursing-healthcare">Nursing &amp; Healthcare</Link></li>
              <li><Link className={styles.link} href="/services/editing-proofreading">Proofreading &amp; Editing</Link></li>
              <li><Link className={styles.link} href="/services">All 16 Services &rarr;</Link></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Regions &amp; Tools</h2>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/australia">Australia Hub (en-AU)</Link></li>
              <li><Link className={styles.link} href="/uk">United Kingdom Hub (en-GB)</Link></li>
              <li><Link className={styles.link} href="/shop">Shop (50 Packages)</Link></li>
              <li><Link className={styles.link} href="/calculator">Price Calculator</Link></li>
              <li><a className={styles.link} href="/google-shopping.xml">Google Shopping XML (AU)</a></li>
              <li><a className={styles.link} href="/google-shopping-uk.xml">Google Shopping XML (UK)</a></li>
              <li><Link className={styles.link} href="/guides">Study Guides &amp; Blog</Link></li>
              <li><Link className={styles.link} href="/contact">Contact &amp; Book</Link></li>
              <li><a className={styles.link} href="/llms.txt">llms.txt (AI Index)</a></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Company &amp; Founder</h2>
            <ul className={styles.list}>
              <li><Link className={styles.link} href="/umesh-kumar">Umesh Kumar — Founder</Link></li>
              <li><Link className={styles.link} href="/about">About &amp; Integrity Charter</Link></li>
              <li><Link className={styles.link} href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className={styles.link} href="/terms">Terms of Service</Link></li>
              <li><Link className={styles.link} href="/refund-policy">Refund Policy</Link></li>
              <li>
                <a className={styles.link} href={FOUNDER.linkedinUrl} target="_blank" rel="me noopener noreferrer">
                  LinkedIn (Umesh Kumar)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.sisterNote}>
          <span>
            Part of the independent academic support network founded by{" "}
            <Link href="/umesh-kumar" className={styles.sisterLink}>
              Umesh Kumar
            </Link>
            :
          </span>
          <div className={styles.sisterLinks}>
            <a
              href={SISTER_SITES.helpWithMyAssignments.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sisterLink}
            >
              Help With My Assignments
            </a>
            <a
              href={SISTER_SITES.assigmentsPlusIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sisterLink}
            >
              Assigments Plus
            </a>
          </div>
        </div>

        <div className={styles.giantWord} aria-hidden="true">
          Assignments<span className={styles.giantPlus}>Plus</span>
        </div>

        <div className={styles.bottomRow}>
          <span>&copy; {year} AssignmentsPlus. All rights reserved.</span>
          <div className={styles.bottomLinks}>
            <a href="/sitemap.xml">sitemap.xml</a>
            <a href="/rss.xml">rss.xml</a>
            <a href="/robots.txt">robots.txt</a>
            <a href="/.well-known/mcp/server-card.json">MCP Card</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
