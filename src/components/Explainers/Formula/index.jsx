import React, { useRef, useState } from "react";
import Frame from "../Frame";
import usePlay from "../usePlay";
import { say } from "../hooks";
import styles from "./styles.module.css";

// The formula sits in the same Frame as every other figure, its terms are set
// like the fact rows (small grey name over the number) and its numbered steps
// behave like a flow's (BeamStage): the figure plays through them, the current
// step is at full ink and the terms it is not about rest. The steps play by
// themselves because nothing else shows that they answer to a pointer.

function Term({ name, value, strong, rest }) {
  return (
    <span className={`${styles.term} ${strong ? styles.termStrong : ""} ${rest ? styles.termRest : ""}`}>
      {value ? <span className={styles.termName}>{name}</span> : null}
      <span className={styles.termValue}>{value || name}</span>
    </span>
  );
}

/**
 * A calculation set in type, one line per step.
 *
 *   <Formula
 *     label="How the redemption rate is calculated"
 *     rows={[
 *       { a: "Transmuter Balance", op: "÷", b: "Transmutation Time", is: "Annual Redemptions" },
 *       { a: "Annual Redemptions", op: "÷", b: "Total System Debt", is: "Redemption Rate", result: true },
 *     ]}
 *   />
 *
 * Add `aValue`, `bValue` and `isValue` for a worked example: the number is
 * set large and the name sits above it.
 *
 * steps: [{ text, show: ["0.a", "0.b", "0.is"] }] numbered under the formula.
 * Keys are row index plus a, b or is. The figure plays through the steps when
 * it comes into view and keeps going: the current step is at full ink and the
 * terms it does not list rest. Pointing at a step (hover, focus, tap) holds
 * it. With reduced motion nothing plays and everything is at full ink.
 *
 * A formula with more than two parts is written out as it reads, result first:
 *   { is: "Effective APR", eq: "≈", terms: ["Fee", "×", "(1 year ÷ Transmutation Time)", "×", "Starting LTV"] }
 */
// Time on each step. A step here is a sentence of 20 to 30 words plus a look
// up at the formula, so it needs about eight seconds. 3.2 seconds, the flows'
// pace for one short line, is too fast to read a step of this length.
const STEP_MS = 8000;

export default function Formula({ label, rows = [], steps, stepMs = STEP_MS }) {
  const box = useRef(null);
  const guided = !!steps?.length;
  const play = usePlay(box, { frames: guided ? steps.length : 1, stepMs, loop: true });
  const [held, setHeld] = useState(null);
  const on = !guided ? null : held ?? (play.reduced ? null : play.frame);
  const shown = on == null ? null : new Set(steps[on].show || []);
  const rest = (key) => !!shown && !shown.has(key);
  const text = say(
    label,
    rows.map((r) =>
      r.terms
        ? `${r.is} ${r.eq || "="} ${r.terms.join(" ")}`
        : `${r.is}${r.isValue ? ` (${r.isValue})` : ""} = ${r.a}${r.aValue ? ` (${r.aValue})` : ""} ${r.op} ${r.b}${r.bValue ? ` (${r.bValue})` : ""}`,
    ),
  );
  return (
    <Frame label={label} srSummary={text}>
      <div ref={box} className={styles.formula} aria-hidden="true">
        {rows.map((r, ri) =>
          r.terms ? (
            // Written out in the author's own order: the result, then what it is made of.
            <div key={r.is} className={`${styles.row} ${styles.rowFree}`}>
              <Term name={r.is} strong />
              {/* Each operator stays with the term after it, so a wrapped line starts with the operator. */}
              {r.terms
                .reduce((out, t, i) => (/^[×÷+\-−]$/.test(t) ? out : [...out, { op: i ? r.terms[i - 1] : r.eq || "=", t }]), [])
                .map((p, i) => (
                  <span key={i} className={styles.pair}>
                    <span className={styles.op}>{p.op}</span>
                    <Term name={p.t} />
                  </span>
                ))}
            </div>
          ) : (
            <div key={r.is} className={styles.row}>
              <Term name={r.a} value={r.aValue} rest={rest(`${ri}.a`)} />
              {/* An operator stays with the term after it, so a wrapped line starts with the operator. */}
              <span className={styles.pair}>
                <span className={`${styles.op} ${rest(`${ri}.b`) ? styles.termRest : ""}`}>{r.op}</span>
                <Term name={r.b} value={r.bValue} rest={rest(`${ri}.b`)} />
              </span>
              <span className={styles.pair}>
                <span className={`${styles.op} ${rest(`${ri}.is`) ? styles.termRest : ""}`}>=</span>
                <Term name={r.is} value={r.isValue} strong rest={rest(`${ri}.is`)} />
              </span>
            </div>
          ),
        )}
      </div>
      {guided ? (
        <ol className={styles.steps}>
          {steps.map((s, i) => {
            const hold = () => setHeld(i);
            const release = () => setHeld(null);
            return (
              <li key={i} className={on === i ? styles.stepOn : ""}>
                <button type="button" className={styles.stepButton} aria-current={on === i ? "step" : undefined} onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release} onClick={hold}>
                  {s.text}
                </button>
              </li>
            );
          })}
        </ol>
      ) : null}
    </Frame>
  );
}
