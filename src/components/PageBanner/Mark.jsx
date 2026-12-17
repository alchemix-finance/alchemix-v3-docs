import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MARK_PATHS } from "@site/src/components/BrandLogo";
import styles from "./styles.module.css";

/*
 * The Alchemix mark beside a page's title: the header logo's own drawing, in
 * the logo's color. Nothing else is drawn with it.
 *
 * The ring is filled with the page's flat ground color. The page carries a
 * film grain, and thin lines drawn straight onto the grain pick up its
 * speckle along their edges and read as jagged; on a flat face they are clean.
 *
 * On a section's opening page (`draw`) it draws itself in once on arrival,
 * the ring and then the lines inside it (motion's line drawing), and is still
 * from then on. On every other page, and with reduced motion, it is there
 * from the start.
 *
 * Why it is fitted to the screen's pixels. The drawing is a vector, and a
 * thin vector line can still look heavy or jagged on a screen:
 *
 *   1. A mark that lands between pixels. When its box sits at a fraction of a
 *      pixel and its upright lines are not a whole number of pixels apart,
 *      each upright is smeared over an extra pixel: heavier and soft. The
 *      stylesheet sizes the mark so the uprights are a whole number of
 *      pixels apart (--k), and `useWholePixels` below moves it the last
 *      fraction so the middle upright and the level line sit on pixel middles.
 *   2. A browser blends a line's edge pixels as if screen values were light.
 *      For a pale line on a dark ground that leaves the edge pixels too dark,
 *      and a slanted line reads as a row of beads. The `soft` filter lifts
 *      the edge pixels to where they belong (dark mode only; a dark line on a
 *      pale ground has the opposite, harmless error).
 *
 * With both, the line can be 1.5px and still read as smooth.
 */

// The mark's 61-unit box with room for the line's width.
const ORIGIN = -0.5;
const SIZE = 61.78;
const VIEW = `${ORIGIN} ${ORIGIN} ${SIZE} ${SIZE}`;
// The middle upright's x and the level line's y, in the mark's units.
const UPRIGHT = 30.39;
const LEVEL = 46.69;
const SOFT = "alx-mark-soft";

// The build: the ring first, then the lines inside it one after another.
// Both start briskly, so a line never sits as a dot at its own tip.
const RING_EASE = [0.4, 0, 0.2, 1];
const LINE_EASE = [0.33, 1, 0.68, 1];
// (Each line stays hidden until its turn: a round-ended line of no length
// would show as a dot.)
const build = (i) => {
  const delay = i === 0 ? 0.15 : 0.7 + i * 0.11;
  return {
    pathLength: { delay, duration: i === 0 ? 1.3 : 0.8, ease: i === 0 ? RING_EASE : LINE_EASE },
    opacity: { delay, duration: 0.01 },
  };
};

// Moves the mark by under a pixel so its middle upright and its level line
// fall on the screen's pixels, wherever the page's layout has put its box.
function useWholePixels(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fit = () => {
      el.style.translate = "none";
      const box = el.getBoundingClientRect();
      if (!box.width) return;
      const ratio = window.devicePixelRatio || 1;
      const scale = box.width / SIZE;
      // The line's width in the screen's pixels, to the nearest whole one (a
      // half goes down: a 1.5px line is one solid pixel with a faint one
      // either side). An odd width is centered on a pixel's middle, an even
      // one on the edge between two.
      const wide = (parseFloat(getComputedStyle(el).getPropertyValue("--line")) || 1.5) * ratio;
      const line = Math.max(1, Math.ceil(wide - 0.5));
      const nudge = (at) => {
        const px = at * ratio;
        const to = line % 2 ? Math.floor(px) + 0.5 : Math.round(px);
        return (to - px) / ratio;
      };
      const x = nudge(box.left + window.scrollX + (UPRIGHT - ORIGIN) * scale);
      const y = nudge(box.top + window.scrollY + (LEVEL - ORIGIN) * scale);
      el.style.translate = `${x.toFixed(3)}px ${y.toFixed(3)}px`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(document.documentElement);
    if (el.parentElement) watch.observe(el.parentElement);
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [ref]);
}

export default function Mark({ draw }) {
  const reduced = useReducedMotion();
  // Once drawn, the mark is set again as plain lines. A line drawn by motion
  // keeps a dash pattern, and a dashed line is not as cleanly joined.
  const [drawn, setDrawn] = useState(false);
  const still = !draw || reduced || drawn;
  const last = MARK_PATHS.length - 1;
  const svg = useRef(null);
  useWholePixels(svg);

  return (
    <svg ref={svg} className={styles.mark} viewBox={VIEW} aria-hidden="true" focusable="false">
      <defs>
        <filter id={SOFT} colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncA type="gamma" exponent="0.7" amplitude="1" offset="0" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g className={styles.markLines} filter={`url(#${SOFT})`}>
        {MARK_PATHS.map((d, i) =>
          still ? (
            <path key={d} d={d} className={i === 0 ? styles.markFace : undefined} />
          ) : (
            <motion.path
              key={d}
              d={d}
              className={i === 0 ? styles.markFace : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={build(i)}
              onAnimationComplete={i === last ? () => setDrawn(true) : undefined}
            />
          ),
        )}
      </g>
    </svg>
  );
}
