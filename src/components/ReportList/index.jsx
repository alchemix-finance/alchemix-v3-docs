import React from "react";
import styles from "./styles.module.css";

/**
 * One year of quarterly files as a row of four quarter tiles, Q1 to Q4, like
 * a calendar: a quarter with no report yet stays an empty slot. The tile opens
 * the file in a new tab; the small arrow beside it downloads it.
 *
 *   <ReportList items={[
 *     { label: "Q2 2026", file: "/Alchemix_Q2_2026_Financial_Report.pdf" },
 *     { label: "Q3 2024", file: "/Alchemix%20Q3%202024%20Financial%20Report.pdf", saveAs: "Alchemix_Q3_2024_Financial_Report.pdf" },
 *   ]} />
 *
 * `saveAs` renames the download when the file on disk has an awkward name.
 * A label that does not start with Q1-Q4 is listed after the quarters.
 */
const quarterOf = (label) => {
  const m = /^Q([1-4])\b/.exec(label);
  return m ? Number(m[1]) : null;
};

function Download() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tile({ it }) {
  const q = quarterOf(it.label);
  return (
    <li className={styles.tile}>
      <a className={styles.open} href={it.file} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${it.label} report`}>
        {q ? `Q${q}` : it.label}
      </a>
      <a className={styles.save} href={it.file} download={it.saveAs || true} aria-label={`Download the ${it.label} report`} title="Download">
        <Download />
      </a>
    </li>
  );
}

export default function ReportList({ items = [] }) {
  const slots = [1, 2, 3, 4].map((q) => items.find((it) => quarterOf(it.label) === q) || null);
  const rest = items.filter((it) => quarterOf(it.label) === null);
  return (
    <ul className={styles.list}>
      {slots.map((it, i) => (it ? <Tile key={it.label} it={it} /> : <li key={`empty-${i}`} className={styles.empty} aria-hidden="true" />))}
      {rest.map((it) => (
        <Tile key={it.label} it={it} />
      ))}
    </ul>
  );
}
