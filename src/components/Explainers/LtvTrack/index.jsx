import React, { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useWidth } from "../hooks";
import styles from "./styles.module.css";

/**
 * The 0-100% LTV bar. Marker styling carries over from HealthBar: Max is a
 * dashed line, Liq a heavier solid one, both in the page ink. The fixed lines
 * come from chain params and never move; only the position's LTV moves.
 *
 *   <LtvTrack
 *     value={58}
 *     from={36}
 *     markers={[{ at: 90, label: "Max", style: "dashed" }, { at: 95, label: "Liq", style: "solid" }]}
 *     buffer
 *   />
 *
 * value        the position's LTV in percent (may pass 100; the bar stops at the end)
 * from         optional second marker for a before / after (drawn as a hollow notch)
 * markers      [{ at, label, style: "dashed" | "solid" }] fixed lines, labeled above the bar
 * buffer       shade the room between value and the liquidation line
 * grow         with from: the solid fill stops at from, and the stretch from there to
 *              value is dotted (what a loss adds to the LTV). The fill then means the
 *              position's LTV today in every figure that uses this bar.
 * bufferTo     where the buffer ends (defaults to the first solid marker)
 * pastLiqStyle when value reaches the liquidation line the fill turns to full ink (default true)
 * valueLabel   label under the bar for value ("Your LTV")
 * fromLabel    label under the bar for from ("Before")
 * animated     ease the fill and markers (default true; off with reduced motion)
 * format       (percent) => string, for the labels ("36%")
 */
// Average width of one character of the 16px labels (Montserrat, digits and
// capitals included), used to keep labels apart. Labels are body size and ink.
const CHAR = 9.4;

function place(items, W) {
  // Each label is anchored at its marker, kept inside the bar's width, and
  // moved to the next row down (or up) when it would touch a neighbor.
  const rows = [];
  return items
    .slice()
    .sort((a, b) => a.at - b.at)
    .map((it) => {
      const w = it.text.length * CHAR + 6;
      const x = (Math.min(100, Math.max(0, it.at)) / 100) * W;
      // Right of center a label ends at its line, left of center it starts there,
      // so a line further right never runs through a lower label.
      let left = it.at > 60 ? x + 4 - w : it.at < 40 ? x - 4 : x - w / 2;
      let align = it.at > 60 ? "end" : it.at < 40 ? "start" : "center";
      if (left < 0) {
        left = Math.max(0, x - 4);
        align = "start";
      }
      if (left + w > W) {
        left = Math.max(0, Math.min(x + 4, W) - w);
        align = "end";
      }
      let row = 0;
      while (rows[row] && rows[row].some(([l, r]) => left < r + 8 && left + w > l - 8)) row += 1;
      (rows[row] = rows[row] || []).push([left, left + w]);
      return { ...it, left, w, row, align };
    });
}

export default function LtvTrack({
  value = 0,
  from,
  markers = [],
  buffer = false,
  grow = false,
  bufferTo,
  pastLiqStyle = true,
  valueLabel = "Your LTV",
  fromLabel = "Before",
  animated = true,
  format = (v) => `${Math.round(v)}%`,
  ariaLabel,
  className = "",
}) {
  const box = useRef(null);
  const W = useWidth(box, 600);
  const reduced = !!useReducedMotion();
  const t = { duration: animated && !reduced ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] };
  const clamp = (v) => Math.min(100, Math.max(0, v));

  const liq = markers.find((m) => m.style === "solid") || markers[markers.length - 1];
  const bufEnd = bufferTo ?? liq?.at;
  const past = pastLiqStyle && liq && value >= liq.at;
  const growing = grow && from != null;
  const solidTo = growing ? Math.min(from, value) : value;

  const above = place(
    markers.map((m) => ({ key: `m${m.at}`, at: m.at, text: `${m.label} ${format(m.at)}` })),
    W,
  );
  const below = place(
    [
      { key: "value", at: value, text: `${valueLabel} ${format(value)}`, strong: true },
      ...(from != null ? [{ key: "from", at: from, text: `${fromLabel} ${format(from)}` }] : []),
    ],
    W,
  );
  const rowsAbove = Math.max(1, ...above.map((l) => l.row + 1));
  const rowsBelow = Math.max(1, ...below.map((l) => l.row + 1));
  const ROW = 22;

  const label =
    ariaLabel ||
    [`${valueLabel} ${format(value)}`, from != null ? `${fromLabel} ${format(from)}` : null, ...markers.map((m) => `${m.label} ${format(m.at)}`)]
      .filter(Boolean)
      .join(". ");

  return (
    <div className={`${styles.ltv} ${className}`} role="img" aria-label={label}>
      <div ref={box} className={styles.inner} style={{ paddingTop: rowsAbove * ROW + 10, paddingBottom: rowsBelow * ROW + 10 }}>
        <div className={styles.bar}>
          {buffer && bufEnd != null && value < bufEnd ? (
            <motion.div
              className={styles.buffer}
              initial={false}
              animate={{ left: `${clamp(value)}%`, width: `${clamp(bufEnd) - clamp(value)}%` }}
              transition={t}
            />
          ) : null}
          {growing ? (
            <motion.div
              className={`${styles.growth} ${past ? styles.growthPast : ""}`}
              initial={false}
              animate={{ left: `${clamp(solidTo)}%`, width: `${Math.max(0, clamp(value) - clamp(solidTo))}%` }}
              transition={t}
            />
          ) : null}
          <motion.div className={`${styles.ink} ${past && !growing ? styles.inkPast : ""}`} initial={false} animate={{ width: `${clamp(solidTo)}%` }} transition={t} />
          {from != null ? (
            <motion.div
              className={growing ? styles.fromLine : styles.fromNotch}
              style={{ bottom: -10 - (below.find((l) => l.key === "from")?.row || 0) * ROW }}
              initial={false}
              animate={{ left: `${clamp(from)}%` }}
              transition={t}
            />
          ) : null}
          <motion.div
            className={styles.valueLine}
            style={{ bottom: -10 - (below.find((l) => l.key === "value")?.row || 0) * ROW }}
            initial={false}
            animate={{ left: `${clamp(value)}%` }}
            transition={t}
          />
          {markers.map((m) => (
            <div
              key={m.at}
              className={`${styles.marker} ${m.style === "dashed" ? styles.dashed : styles.solid}`}
              style={{ left: `${clamp(m.at)}%`, top: -10 - (above.find((l) => l.at === m.at)?.row || 0) * ROW }}
            />
          ))}
        </div>
        {above.map((l) => (
          <span key={l.key} className={styles.above} style={{ left: l.left, width: l.w, top: (rowsAbove - 1 - l.row) * ROW, textAlign: l.align }}>
            {l.text}
          </span>
        ))}
        {below.map((l) => (
          <motion.span
            key={l.key}
            className={`${styles.below} ${l.strong ? styles.belowStrong : ""}`}
            style={{ width: l.w, bottom: (rowsBelow - 1 - l.row) * ROW, textAlign: l.align }}
            initial={false}
            animate={{ left: l.left }}
            transition={t}
          >
            {l.text}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
