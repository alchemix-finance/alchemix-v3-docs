import React, { useRef } from "react";
import styles from "./styles.module.css";

/**
 * An app screenshot on a guide.
 *
 *   <Screenshot
 *     src="/img/withdraw-01.png"
 *     alt="Dashboard showing open vault positions"
 *     marks={[{ x: 81.5, y: 52, w: 9, h: 6, label: "Manage" }]}
 *   />
 *
 * marks  where the step says to click or look, as boxes in percent of the
 *        image (x and y are the top-left corner). One box is drawn plain; two
 *        or more are numbered in the order the step names them. The number
 *        hangs off the box's lower left corner, or sits inside the top corner
 *        of a box wider than 30% of the image (a card or a table). `label` is
 *        read out to screen readers ("Highlighted: Manage").
 *
 * The capture is taken at full app width, so its text is small in the
 * column: clicking it opens it at full size, with the same marks, and a
 * second click or Escape closes it.
 */
function Marks({ marks }) {
  if (!marks?.length) return null;
  const numbered = marks.length > 1;
  return (
    <span className={styles.marks} aria-hidden="true">
      {marks.map((m, i) => (
        <span
          key={i}
          className={styles.mark}
          style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%` }}
        >
          {numbered ? <span className={`${styles.badge} ${m.w > 30 ? styles.badgeIn : ""}`}>{i + 1}</span> : null}
        </span>
      ))}
    </span>
  );
}

export default function Screenshot({ src, alt = "", marks = [] }) {
  const dialog = useRef(null);
  const open = () => dialog.current?.showModal?.();
  const close = () => dialog.current?.close?.();
  const said = marks.filter((m) => m.label).map((m) => m.label);

  return (
    <figure className={styles.shot}>
      <button type="button" className={styles.zoom} onClick={open} aria-label={`Open full size${alt ? `: ${alt}` : ""}`}>
        <span className={styles.stage}>
          <img src={src} alt={alt} className={styles.img} loading="lazy" />
          <Marks marks={marks} />
        </span>
        <span className={styles.hint} aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />
          </svg>
        </span>
      </button>
      {said.length ? <span className={styles.srOnly}>Highlighted: {said.join(", then ")}.</span> : null}

      <dialog ref={dialog} className={styles.dialog} onClick={close} aria-label={alt || "Screenshot"}>
        <span className={styles.stageFull}>
          <img src={src} alt="" className={styles.full} />
          <Marks marks={marks} />
        </span>
      </dialog>
    </figure>
  );
}
