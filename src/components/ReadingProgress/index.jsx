import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import styles from "./styles.module.css";

/**
 * Thin progress bar pinned to the very top of the viewport that tracks how far
 * the reader has scrolled through the current page. Mounted globally via
 * src/theme/Root.js.
 *
 * The bar is full width and scaled along X, so a scroll only moves a transform
 * (no layout, no React render per frame). A spring sits between the scroll
 * position and the bar so it glides instead of stepping with each wheel tick.
 * A reader who has asked for reduced motion gets the bar tied directly to the
 * scroll position.
 */
export default function ReadingProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className={styles.track} aria-hidden="true">
      <motion.div
        className={styles.bar}
        style={{ scaleX: reduced ? scrollYProgress : smooth }}
      />
    </div>
  );
}
