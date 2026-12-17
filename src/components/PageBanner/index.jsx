import React from "react";
import clsx from "clsx";
import { useLocation } from "@docusaurus/router";
import BrowserOnly from "@docusaurus/BrowserOnly";
import Mark from "./Mark";
import styles from "./styles.module.css";

// The sections' opening pages, which get the large plate.
const OPENERS = new Set(["/user", "/projects", "/governance/intro", "/dev"]);

// The page's title plate: the title over a hairline, with the Alchemix mark
// at the right (see Mark.jsx). A section's opening page has the large one,
// where the mark draws itself in on arrival. These pages set hide_title, so
// the h1 here is the page's only top-level heading.
export default function PageBanner({ title }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const opener = OPENERS.has(path);

  return (
    <div className={clsx(styles.banner, opener && styles.opener, "alxPageBanner")}>
      <h1 className={styles.title}>{title}</h1>
      {/* The drawing-in starts from nothing, so it waits for the browser;
          the still mark is in the page from the start. */}
      {opener ? <BrowserOnly>{() => <Mark key={path} draw />}</BrowserOnly> : <Mark />}
    </div>
  );
}
