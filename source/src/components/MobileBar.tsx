import Link from "next/link";
import styles from "./MobileBar.module.css";

export default function MobileBar() {
  return (
    <div className={styles.bar} role="region" aria-label="Quick actions">
      <Link href="/calculator" className={styles.calcBtn}>
        Price Calculator
      </Link>
      <Link href="/contact" className={styles.bookBtn}>
        Get Feedback &rarr;
      </Link>
    </div>
  );
}
