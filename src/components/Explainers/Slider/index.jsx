import React, { useId } from "react";
import styles from "./styles.module.css";

/**
 * A native range input, styled once for every figure. The whole row is a
 * 44px touch target; the track fills up to the thumb.
 *
 *   <Slider
 *     label="Your LTV"
 *     value={ltv}
 *     min={0}
 *     max={90}
 *     onChange={setLtv}
 *     display={`${ltv}%`}
 *     valueText={`Your LTV ${ltv}%, LTV after loss ${after}%`}
 *     ticks={[{ at: 45, label: "45%" }, { at: 90, label: "90%" }]}
 *   />
 *
 * label      visible label, also the input's accessible name
 * display    what shows at the right of the label (defaults to the value)
 * valueText  aria-valuetext: a string or (value) => string. Give the full readout,
 *            so a screen reader hears what the figure now shows
 * ticks      [{ at, label }] marks under the track
 * onChange   receives a number
 */
export default function Slider({ label, value, min = 0, max = 100, step = 1, onChange, display, valueText, ticks = [], disabled, className = "" }) {
  const id = useId();
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const text = typeof valueText === "function" ? valueText(value) : valueText;
  const pos = (at) => `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${(at - min) / (max - min || 1)})`;
  return (
    <div className={`${styles.slider} ${className}`}>
      <div className={styles.head}>
        <label htmlFor={id} className={styles.name}>
          {label}
        </label>
        <span className={styles.shown} aria-hidden="true">
          {display ?? value}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className={styles.input}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={text || undefined}
        style={{ "--fill": `${pct}%` }}
        onChange={(e) => onChange && onChange(Number(e.target.value))}
      />
      {ticks.length ? (
        <div className={styles.ticks} aria-hidden="true">
          {ticks.map((t) => (
            // A label at either end lines up with the end of the track, so it stays inside the figure.
            <span
              key={t.at}
              className={`${styles.tick} ${t.at <= min ? styles.tickStart : t.at >= max ? styles.tickEnd : ""}`}
              style={{ left: t.at <= min ? 0 : t.at >= max ? "100%" : pos(t.at) }}
            >
              {t.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
