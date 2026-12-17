import React from "react";
import Link from "@docusaurus/Link";
import { motion, useReducedMotion } from "motion/react";
import styles from "./styles.module.css";

/**
 * The front door: one panel per thing a reader can do with the protocol.
 * Each panel carries a short pitch and two buttons (how it works, and the
 * guide). Keep the body to a sentence or two so all three panels fit on one
 * screen; the detail goes in the sections under them. `facts` is optional
 * and off on the Introduction.
 *
 * The buttons use the site's own secondary button, so they match every other
 * button. Give each panel the same two short labels so the row lines up, and
 * put the full wording in `name`: screen readers and the LLM text export read
 * that, since "Learn more" three times says nothing out of context.
 *
 *   <Doors items={[{
 *     tag: "Mixed yield",
 *     title: "...", body: "...",
 *     links: [{ label: "Learn more", name: "Learn more about Vaults and MYT", href: "/user/earn/mix-yield-token" }],
 *   }]} />
 */
export default function Doors({ items = [] }) {
  const reduced = useReducedMotion();
  return (
    <div className={styles.shell}>
      <div className={styles.doors}>
        {items.map((item, i) => (
          <motion.section
            key={item.title}
            className={styles.door}
            initial={reduced ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.25 }}
            variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, delay: reduced ? 0 : 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.head}>
              <span className={styles.count}>
                0{i + 1}
                {item.tag && <em>{item.tag}</em>}
              </span>
            </div>
            {/* A heading for assistive tech, but not an <h2>: the page styles for
                article headings (anchors, margins) do not belong on a panel. */}
            <p className={styles.title} role="heading" aria-level={2}>
              {item.title}
            </p>
            <p className={styles.body}>{item.body}</p>
            {item.facts?.length > 0 && (
              <dl className={styles.facts}>
                {item.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className={styles.links}>
              {(item.links || []).map((l) => (
                <Link key={l.href} to={l.href} aria-label={l.name} className="button button--secondary">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
