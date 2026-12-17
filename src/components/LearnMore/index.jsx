import React from "react";
import Link from "@docusaurus/Link";
import Arrow from "./Arrow";
import styles from "./styles.module.css";

// The "Learn more" closer at the end of a page: one card per link, each one
// clickable over its whole area. Pages write it as a plain markdown list; the
// remark plugin in src/plugins/remark-link-cards.mjs turns the list into
// these components and fills in `section` and `description`.

// The markdown link the plugin passes in as the card's child.
function linkIn(children) {
  return React.Children.toArray(children).find((c) => React.isValidElement(c) && c.props.href);
}

// A short note written after a dash ("how redemptions work") starts in
// lowercase; on a card it reads as a sentence. A word with a capital inside it
// is a name ("alAssets", "alETH") and keeps its own case.
const sentenceStart = (s) => {
  const first = String(s).split(/\s/)[0];
  return /^[a-z]+[,.:;]?$/.test(first) ? s.charAt(0).toUpperCase() + s.slice(1) : s;
};

export function LearnMoreCard({ section, description, external, span = 2, children }) {
  const link = linkIn(children);
  const place = { "--span": span };
  if (!link) return <li className={styles.item} style={place}>{children}</li>;
  const away = external === "true";
  return (
    <li className={styles.item} style={place}>
      <Link
        to={link.props.href}
        className={styles.card}
        {...(away ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {/* A title and one line. The section name is left off the card: it
            repeats the sidebar. */}
        <span className={styles.meta}>
          <span className={styles.title}>{link.props.children}</span>
          <Arrow external={away} className={styles.arrow} />
        </span>
        {description && <span className={styles.description}>{sentenceStart(description)}</span>}
      </Link>
    </li>
  );
}

// Rows of three, and every row full: a set that would leave one card alone
// ends on two rows of two instead (4 is 2 + 2, 5 is 3 + 2, 7 is 3 + 2 + 2).
// The grid has six tracks; a card in a row of n spans 6 / n of them.
function rowSizes(n) {
  if (n <= 3) return n ? [n] : [];
  const rows = Array(Math.floor(n / 3)).fill(3);
  const rest = n % 3;
  if (rest === 2) rows.push(2);
  if (rest === 1) rows.splice(-1, 1, 2, 2);
  return rows;
}

export default function LearnMore({ children }) {
  const items = React.Children.toArray(children).filter(React.isValidElement);
  const spans = rowSizes(items.length).flatMap((size) => Array(size).fill(6 / size));
  return (
    <div className={styles.cardsBox}>
      <ul className={styles.grid}>{items.map((item, i) => React.cloneElement(item, { span: spans[i] }))}</ul>
    </div>
  );
}
