import React from "react";
import { MotionConfig } from "motion/react";
import StatReadout from "../StatReadout";
import styles from "./styles.module.css";

/**
 * The wrapper every figure uses. The figure's title and setup are page text in
 * the markdown; the Frame adds the example's settings (facts), the drawing and
 * what a control produces (result).
 *
 *   <Frame label="Borrow amount and LTV" srSummary="..." facts={[{ label: "You deposited", text: "1.00 WETH", token: "ETH" }]}>
 *     ...
 *   </Frame>
 *
 * label      accessible name of the figure (aria-label on the <figure>)
 * srSummary  one or two sentences that describe the final state, read by screen readers
 * facts      [{ label, text, token }] the example's settings (StatReadout items)
 * result     [{ label, text, token, note }] what the control produces
 * controls   node placed at the right above the drawing (a MarketToggle)
 * onReplay   shows a quiet "Play again" button under the drawing (hide it with replayHidden)
 * footer     extra node under the drawing, left of Play again
 */
const row = (items) => <StatReadout columns={Math.min(4, items.length)} phoneColumns={items.length > 1 ? 2 : 1} items={items} />;

export default function Frame({ label, srSummary, facts, result, controls, onReplay, replayHidden, footer, className = "", children }) {
  const showReplay = onReplay && !replayHidden;
  return (
    <MotionConfig reducedMotion="user">
      <figure className={`${styles.frame} ${className}`} role="group" aria-label={label}>
        {facts?.length ? (
          <div className={styles.facts} aria-hidden="true">
            {row(facts)}
          </div>
        ) : null}
        {controls ? (
          <div className={styles.head}>
            <span />
            <div className={styles.controls}>{controls}</div>
          </div>
        ) : null}
        {children}
        {result?.length ? (
          <div className={styles.result} aria-hidden="true">
            {row(result)}
          </div>
        ) : null}
        {srSummary ? <p className={styles.sr}>{srSummary}</p> : null}
        {footer || showReplay ? (
          <div className={styles.foot}>
            {footer ? <div className={styles.footer}>{footer}</div> : null}
            {showReplay ? (
              <button type="button" className={styles.replay} onClick={onReplay}>
                Play again
              </button>
            ) : null}
          </div>
        ) : null}
      </figure>
    </MotionConfig>
  );
}

/** Visually hidden text, for a screen-reader line outside a Frame. */
export function SrOnly({ children }) {
  return <span className={styles.sr}>{children}</span>;
}
