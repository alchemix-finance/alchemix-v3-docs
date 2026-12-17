import React, { useEffect, useState } from "react";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import styles from "./styles.module.css";

/** "What is an alAsset?" -> "what-is-an-alasset" */
export function faqId(question) {
  return String(question)
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * One question on a FAQ page.
 *
 *   <Faq q="What is an alAsset?">
 *
 *   The answer, written as ordinary Markdown.
 *
 *   </Faq>
 *
 * Each question gets an id from its own words, so an answer can be linked to
 * directly (/user/faq#what-is-an-alasset). A link that lands on a question
 * opens it.
 *
 * A native <details>, not the theme's animated one: the browser keeps a closed
 * answer's text searchable, and find in page (Ctrl+F) opens the question it
 * lands in. The theme's version hides closed answers from search entirely.
 */
export default function Faq({ q, children }) {
  const id = faqId(q);
  // Register the id so the build's anchor check knows a link to it is good.
  useBrokenLinks().collectAnchor(id);
  const [linked, setLinked] = useState(false);

  useEffect(() => {
    const check = () => {
      if (decodeURIComponent(window.location.hash.slice(1)) !== id) return;
      setLinked(true);
      // Wait for the open state to render before bringing it into view.
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [id]);

  return (
    <details key={linked ? "linked" : "plain"} id={id} className={`alert ${styles.faq}`} open={linked || undefined}>
      <summary>{q}</summary>
      <div className={styles.answer}>{children}</div>
    </details>
  );
}
