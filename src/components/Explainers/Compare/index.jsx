import React from "react";
import Frame from "../Frame";
import styles from "./styles.module.css";

/**
 * Two sides of one thing, side by side, split by one hairline. Unboxed form.
 * The sides take markdown children, so the page's own bullets stay markdown.
 * Under 560px of room the sides stack.
 *
 *   <Compare title="...">
 *   <Side title="Inside Alchemix" value="1.00">
 *
 *   - **Deleveraging** – alAssets repay debt at 1:1
 *
 *   </Side>
 *   <Side title="On the open market" value="0.97" note="Example">
 *
 *   - ...
 *
 *   </Side>
 *   </Compare>
 *
 * Compare: title (the takeaway, Frame heading), eyebrow, label, srSummary, children (two Sides)
 * Side:    title (short, in ink), value (optional, set large), note (optional small grey
 *          word beside the value, such as "Example"), children (markdown)
 */
export default function Compare({ title, eyebrow, label, srSummary, caption, children }) {
  return (
    <Frame label={label || title} heading={title} eyebrow={eyebrow} srSummary={srSummary} caption={caption}>
      <div className={styles.room}>
        <div className={styles.sides}>{children}</div>
      </div>
    </Frame>
  );
}

export function Side({ title, value, note, children }) {
  return (
    <section className={styles.side}>
      {title ? <p className={styles.sideName}>{title}</p> : null}
      {value != null ? (
        <p className={styles.big}>
          <span className={styles.bigNumber}>{value}</span>
          {note ? <span className={styles.note}>{note}</span> : null}
        </p>
      ) : null}
      {children ? <div className={styles.copy}>{children}</div> : null}
    </section>
  );
}
