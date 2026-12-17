import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";

// A single marker on the right rail's line that glides to the section in
// view, in place of a marker that jumps from entry to entry. Styled by
// .alxTocMarker in src/css/custom.css.
//
// Docusaurus marks the current entry by adding a class to its link, so this
// watches for that class to move, measures the link, and lets the motion
// library spring the marker to it. With reduced motion on, it moves at once.

const GLIDE = { type: "spring", stiffness: 420, damping: 40, mass: 0.8 };

export default function TocMarker() {
  const reduced = useReducedMotion();
  const [host, setHost] = useState(null);
  const [box, setBox] = useState(null);

  useEffect(() => {
    let hostEl = null;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const toc = document.querySelector(".theme-doc-toc-desktop");
      if (!toc) {
        hostEl = null;
        setHost(null);
        setBox(null);
        return;
      }
      if (!hostEl || !hostEl.isConnected) {
        hostEl = document.createElement("div");
        toc.appendChild(hostEl);
        setHost(hostEl);
      }
      const list = toc.querySelector(".table-of-contents");
      const active = toc.querySelector(".table-of-contents__link--active");
      if (!list || !active) {
        setBox(null);
        return;
      }
      const t = toc.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      const a = active.getBoundingClientRect();
      const next = {
        x: Math.round(l.left - t.left),
        y: Math.round(a.top - t.top + toc.scrollTop),
        h: Math.round(a.height),
      };
      setBox((prev) =>
        prev && prev.x === next.x && prev.y === next.y && prev.h === next.h ? prev : next,
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      if (hostEl) hostEl.remove();
    };
  }, []);

  if (!host || !host.isConnected || !box) return null;

  return createPortal(
    <motion.div
      className="alxTocMarker"
      aria-hidden="true"
      style={{ left: box.x }}
      initial={false}
      animate={{ y: box.y, height: box.h }}
      transition={reduced ? { duration: 0 } : GLIDE}
    />,
    host,
  );
}
