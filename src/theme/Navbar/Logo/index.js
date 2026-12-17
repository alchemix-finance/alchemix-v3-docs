import React from "react";
import Link from "@docusaurus/Link";
import { AlchemixLockup, AlchemixMark } from "@site/src/components/BrandLogo";
import styles from "./styles.module.css";

// The header logo as Members and Academy draw it: lockup, hairline, "Docs".
export default function NavbarLogo() {
  return (
    <Link to="/user" className={`navbar__brand ${styles.brand}`} aria-label="Alchemix Docs">
      <span className={styles.slot}>
        <AlchemixLockup className={styles.lockup} />
        <AlchemixMark className={styles.mark} />
        <span className={styles.rule} aria-hidden="true" />
        <span className={styles.word}>Docs</span>
      </span>
    </Link>
  );
}
