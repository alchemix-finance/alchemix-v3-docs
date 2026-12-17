import React from "react";
import Frame from "../Frame";
import styles from "./styles.module.css";

/**
 * Step line: 3 to 5 stops in order or over time, on one horizontal line.
 * Unboxed form. HTML and CSS only. Under 560px of room it turns
 * into a vertical list with the line down the left.
 *
 *   <StepLine
 *     title="Deposits and withdrawals run in two steps."
 *     rows={[
 *       { name: "Deposit", steps: [{ label: "Request" }, { wait: "Settles on the next epoch", label: "Claim", detail: "Vault shares" }] },
 *     ]}
 *   />
 *
 * title     the takeaway, the first and largest line (Frame heading)
 * steps     [{ label, detail, wait }] for one line. `label` is the stop's name in
 *           ink; `detail` a short grey line under it; `wait` labels the stretch of
 *           line that leads INTO this stop (the wait before it)
 * rows      [{ name, steps }] to stack two lines, each with a small grey name.
 *           Lines with the same number of stops share columns, so their stops
 *           line up under each other.
 * eyebrow   small grey line under the title ("Example" when numbers are made up)
 * label     accessible name (defaults to title)
 * srSummary screen-reader text (defaults to the stops written out in order)
 */

// Grid rows per line: name, wait label, dot and line, stop name, detail.
const PER_LINE = 5;

export default function StepLine({ title, steps, rows, eyebrow, label, srSummary, caption }) {
  const lines = rows && rows.length ? rows : [{ steps: steps || [] }];
  const cols = Math.max(...lines.map((r) => r.steps.length), 1);
  const summary =
    srSummary ||
    lines
      .map((r) => {
        const path = r.steps
          .map((s, i) => `${i > 0 && s.wait ? `${s.wait}, then ` : ""}${s.label}${s.detail ? ` (${s.detail})` : ""}`)
          .join(", ");
        return `${r.name ? `${r.name}: ` : ""}${path}.`;
      })
      .join(" ");

  return (
    <Frame label={label || title} heading={title} eyebrow={eyebrow} srSummary={summary} caption={caption}>
      <div className={styles.room} aria-hidden="true">
        <div className={styles.stops} style={{ "--cols": cols > 1 ? `repeat(${cols - 1}, minmax(0, 1fr)) auto` : "auto" }}>
          {lines.map((r, ri) => {
            const n = r.steps.length;
            const base = ri * PER_LINE + 1;
            const at = (k, col, o) => ({ "--row": base + k, "--col": col, "--o": ri * 100 + o });
            const anyWait = r.steps.some((s, i) => i > 0 && s.wait);
            return (
              <React.Fragment key={ri}>
                {r.name ? (
                  <span className={`${styles.rowName} ${ri > 0 ? styles.laterLine : ""}`} style={at(0, "1 / -1", 0)}>
                    {r.name}
                  </span>
                ) : null}
                {r.steps.map((s, i) => {
                  const last = i === n - 1;
                  const next = last ? null : r.steps[i + 1];
                  return (
                    <React.Fragment key={i}>
                      {/* The stretch of line from this stop to the next, with its wait label above it. */}
                      {!last ? (
                        <span className={`${styles.waitText} ${anyWait ? "" : styles.noWaits} ${styles.continues}`} style={at(1, i + 1, i * 4 + 4)}>
                          {next.wait || ""}
                        </span>
                      ) : null}
                      <span className={`${styles.mark} ${last ? styles.markLast : ""}`} style={at(2, i + 1, i * 4 + 1)} />
                      <span className={`${styles.stopName} ${last ? "" : styles.continues}`} style={at(3, i + 1, i * 4 + 2)}>
                        {s.label}
                      </span>
                      {s.detail ? (
                        <span className={`${styles.detail} ${last ? "" : styles.continues}`} style={at(4, i + 1, i * 4 + 3)}>
                          {s.detail}
                        </span>
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}
