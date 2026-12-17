import React from "react";
import NumberFlow from "@number-flow/react";
import TokenLogo from "../TokenLogo";
import styles from "./styles.module.css";

// Fast enough to keep up with a slider. NumberFlow's default is close to a second,
// and at that speed digits are still rolling long after a drag has moved on.
const QUICK = { duration: 180, easing: "ease-out" };

/**
 * A row of labeled numbers that roll when they change (NumberFlow, which
 * already holds still for reduced motion).
 *
 *   <StatReadout
 *     items={[
 *       { label: "Collateral", value: 10.4, format: { maximumFractionDigits: 2 }, suffix: " ETH", token: "ETH" },
 *       { label: "LTV", value: 0.36, format: { style: "percent", maximumFractionDigits: 1 }, tag: "Example" },
 *     ]}
 *     columns={4}
 *     phoneColumns={2}
 *   />
 *
 * items         label, value (number), format (Intl.NumberFormat options), prefix, suffix,
 *               token (logo key), tag (small grey tag after the label), note (grey line under
 *               the value), text (a string shown in place of a number), emphasis (larger type)
 * columns       columns on a wide column (defaults to the item count, at most 4)
 * phoneColumns  columns under 520px (2)
 * animated      false sets numbers without rolling
 * size          "md" | "lg"
 */
export default function StatReadout({ items = [], columns, phoneColumns = 2, animated = true, size = "md", className = "" }) {
  const cols = columns || Math.min(4, Math.max(1, items.length));
  return (
    <div className={`${styles.readout} ${className}`} style={{ "--cols": cols, "--phone-cols": phoneColumns }}>
      <dl className={`${styles.list} ${size === "lg" ? styles.lg : ""}`}>
        {items.map((it) => (
          <div key={it.key || it.label} className={`${styles.item} ${it.emphasis ? styles.emphasis : ""}`}>
            <dt className={styles.itemLabel}>
              {it.label}
              {it.tag ? <span className={styles.tag}>{it.tag}</span> : null}
            </dt>
            <dd className={styles.itemValue}>
              {it.token ? <TokenLogo token={it.token} size={size === "lg" ? 24 : 18} mono={it.mono} /> : null}
              {it.text != null ? (
                <span>{it.text}</span>
              ) : (
                <NumberFlow
                  className={styles.nf}
                  value={Number.isFinite(it.value) ? it.value : 0}
                  format={it.format}
                  prefix={it.prefix}
                  suffix={it.suffix}
                  animated={animated}
                  transformTiming={QUICK}
                  spinTiming={QUICK}
                  opacityTiming={{ duration: 120, easing: "ease-out" }}
                  isolate
                  willChange
                />
              )}
            </dd>
            {it.note ? <dd className={styles.note}>{it.note}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
