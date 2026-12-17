import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

// items: [{ label, value, href }]. With href the value is a link, to the section
// of the page that covers the fact or to its source.
// columns={3} sets five or more facts three to a line (V3 Migration, six facts)
// in place of one row each.
export default function StatStrip({ items = [], columns }) {
  const many = items.length > 4 ? (columns === 3 ? styles.cols3 : styles.rows) : "";
  return (
    <div className={`${styles.strip} ${many}`}>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <div className={styles.divider} />}
          <div className={styles.stat}>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.value}>{item.href ? <Link to={item.href}>{item.value}</Link> : item.value}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
