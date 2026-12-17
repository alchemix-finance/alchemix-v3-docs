import React from "react";
import Link from "@docusaurus/Link";
import Arrow from "@site/src/components/LearnMore/Arrow";
import styles from "./styles.module.css";

// A "go there next" link on its own line ("Learn more about fees →"), drawn
// as a secondary button with its own arrow. Pages write it as a plain
// markdown link ending in "→" on its own line; the remark plugin in
// src/plugins/remark-link-cards.mjs turns that into this component. Links
// written on consecutive lines arrive together and sit in one row: the first
// is the main action (filled), the ones after it are secondary (outlined).
export default function ArrowLink({ children }) {
  const links = React.Children.toArray(children).filter((c) => React.isValidElement(c) && c.props.href);
  if (!links.length) return <p>{children}</p>;
  return (
    <p className={styles.wrap}>
      {links.map((link, i) => {
        const away = /^[a-z]+:/i.test(link.props.href);
        return (
          <Link
            key={link.props.href}
            to={link.props.href}
            className={`${styles.link} ${i > 0 ? styles.second : ""}`}
            {...(away ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span>{link.props.children}</span>
            <Arrow external={away} className={styles.arrow} />
          </Link>
        );
      })}
    </p>
  );
}
