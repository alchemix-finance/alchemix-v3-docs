import React, { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import NumberFlow from "@number-flow/react";
import styles from "./styles.module.css";

// Fast enough to keep up with a drag. NumberFlow's default is close to a second.
export const QUICK = { duration: 180, easing: "ease-out" };

/**
 * The health bar, with a handle. One pill: its full width is the deposit, the
 * debt fills it from the left, and the max LTV and liquidation LTV lines cross
 * it (the app's health bar, Step 3 screenshot on Take a Loan, in the site's
 * palette). The reader drags the edge of the debt; there is no second track.
 * Motion, and what it must never do:
 *   - While the pointer drags, the handle, the fill and the label sit exactly
 *     under the pointer. No easing, so nothing trails the hand.
 *   - A click on the bar, an arrow key and the first time the bar is seen
 *     ease, handle and fill together, so no gap opens between them.
 *   - Numbers roll fast (QUICK below) and are isolated, so a number never
 *     slides behind a label that is itself moving.
 *
 *   <HealthSlider label="Drag to change the amount you borrow" value={50} max={90} onChange={setLtv}
 *     markers={[{ at: 90, label: "Max LTV", tone: "max" }, { at: 95, label: "Liquidation LTV", tone: "liq" }]} />
 *
 * label       the visible instruction, and the input's name
 * value       the LTV in percent (0 to 100)
 * max         where the handle stops (the max LTV)
 * onChange    (percent) => void
 * markers     [{ at, label, tone: "max" | "liq" }] fixed lines (dashed, solid), named in the key
 * valueLabel  what rides above the handle ("Your LTV")
 * valueText   aria-valuetext for the input
 *
 * The rest are for a figure with two bars (risks, the loss example). The
 * borrow slider passes none of them; keep it drawn as it is when adding to
 * this file.
 * min           where the handle stops at the low end (0)
 * parts         the key's dots, [{ tone: "deposit" | "debt", label }]. Defaults to Deposit and Debt.
 * after         { value, label }: a second point at or past the handle. A lighter stretch runs
 *               from the handle to it, and its label and value sit under the bar at its end.
 * instant       true while another control of the same figure is being dragged, so this
 *               bar follows that pointer without easing too
 * onDragChange  (dragging) => void
 */
const PARTS = [
  { tone: "deposit", label: "Deposit" },
  { tone: "debt", label: "Debt" },
];
const NF = { transformTiming: QUICK, spinTiming: QUICK, opacityTiming: { duration: 120, easing: "ease-out" }, isolate: true, willChange: true };

export default function HealthSlider({
  label,
  value,
  min = 0,
  max = 100,
  onChange,
  markers = [],
  parts = PARTS,
  after,
  instant = false,
  onDragChange,
  valueLabel = "Your LTV",
  valueText,
}) {
  const id = useId();
  const box = useRef(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const reduced = !!useReducedMotion();
  // down: the pointer is pressed on the bar. dragging: it has also moved.
  const down = useRef(false);
  const [dragging, setDragging] = useState(false);
  const release = () => {
    down.current = false;
    setDragging(false);
  };
  useEffect(() => {
    if (onDragChange) onDragChange(dragging);
  }, [dragging]); // eslint-disable-line react-hooks/exhaustive-deps
  const ease = dragging || instant || reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36, mass: 0.7 };
  // --p is the LTV as 0 to 1. The stylesheet places the fill, the handle, the
  // label and the lines from it with one mapping: the handle's center travels
  // from half a handle inside one end of the bar to half a handle inside the other.
  const at = (v) => Math.min(100, Math.max(0, v)) / 100;
  const shown = seen || reduced;
  const target = { "--p": shown ? at(value) : 0 };
  if (after) target["--q"] = shown ? at(Math.max(value, after.value)) : 0;
  return (
    <div className={styles.health}>
      <label htmlFor={id} className={styles.hint}>
        {label}
      </label>
      <motion.div ref={box} className={`${styles.stage} ${after ? styles.hasAfter : ""} ${after && after.value >= 100 ? styles.over : ""}`} initial={after ? { "--p": 0, "--q": 0 } : { "--p": 0 }} animate={target} transition={ease}>
        <div className={styles.value} aria-hidden="true">
          <span className={styles.valueName}>{valueLabel}</span>
          <NumberFlow
            className={styles.valueNum}
            value={value / 100}
            format={{ style: "percent" }}
            transformTiming={QUICK}
            spinTiming={QUICK}
            opacityTiming={{ duration: 120, easing: "ease-out" }}
            isolate
            willChange
          />
        </div>
        <div className={styles.bar} aria-hidden="true">
          {after ? <div className={styles.after} /> : null}
          <div className={styles.debt} />
        </div>
        {after ? (
          <div className={styles.afterValue} aria-hidden="true">
            <span className={styles.valueName}>{after.label}</span>
            <NumberFlow className={styles.valueNum} value={after.value / 100} format={{ style: "percent", maximumFractionDigits: 1 }} {...NF} />
          </div>
        ) : null}
        {markers.map((m) => (
          <i key={m.at} className={`${styles.mark} ${styles[m.tone] || ""}`} style={{ "--at": at(m.at) }} aria-hidden="true" />
        ))}
        <input
          id={id}
          type="range"
          className={styles.input}
          min={0}
          max={100}
          step={1}
          value={value}
          aria-valuetext={valueText || undefined}
          onChange={(e) => onChange && onChange(Math.max(min, Math.min(max, Number(e.target.value))))}
          onPointerDown={() => {
            down.current = true;
          }}
          onPointerMove={() => {
            if (down.current && !dragging) setDragging(true);
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onBlur={release}
        />
        {/* The handle is drawn here, so it can ease together with the fill. The input's own thumb is not painted. */}
        <div className={styles.knob} aria-hidden="true">
          <i className={styles.knobDot} />
        </div>
      </motion.div>
      {parts.length || markers.length ? (
        <ul className={styles.key} aria-hidden="true">
          {parts.map((part) => (
            <li key={part.label}>
              <i className={`${styles.dot} ${part.tone === "debt" ? styles.dotDebt : styles.dotDeposit}`} /> {part.label}
            </li>
          ))}
          {markers.map((m) => (
            <li key={m.at} className={parts.length && m === markers[0] ? styles.keyPush : ""}>
              <i className={`${styles.tick} ${styles[m.tone] || ""}`} /> {m.label} <strong>{m.at}%</strong>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
