// Small helpers every explainer block shares.
import { useEffect, useState } from "react";
import { useColorMode } from "@docusaurus/theme-common";

/** The width a block has to draw in, kept current as the column resizes. */
export function useWidth(ref, initial = 760) {
  const [w, setW] = useState(initial);
  useEffect(() => {
    if (!ref.current || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

/** Phone layout is decided by the room a block has, not by the window. */
export const PHONE_MAX = 560;

/**
 * The --b-* tokens as plain values, for libraries that need a color string
 * (Nivo's theme). Read again whenever the color mode changes. CSS modules and
 * inline SVG styles use var(--b-*) directly instead.
 */
export function useTokens() {
  const { colorMode } = useColorMode();
  const [t, setT] = useState(null);
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const v = (n) => cs.getPropertyValue(n).trim();
    const fg = v("--b-fg-rgb");
    setT({
      ink: v("--b-ink"),
      ground: v("--b-ground"),
      surface: v("--b-surface"),
      grey: v("--b-grey"),
      dim: v("--b-dim"),
      fg,
      line: `rgba(${fg}, 0.14)`,
      lineStrong: `rgba(${fg}, 0.42)`,
      display: v("--b-display"),
    });
  }, [colorMode]);
  return t;
}

/** Joins the parts of a screen-reader summary into sentences. */
export const say = (...parts) =>
  parts
    .flat()
    .filter(Boolean)
    .map((p) => String(p).trim().replace(/[.:]$/, ""))
    .join(". ");

export const EASE = [0.4, 0, 0.2, 1];

/** A number as text with the same options NumberFlow gets, for aria-valuetext and summaries. */
export function formatValue(value, { format, prefix = "", suffix = "", locale = "en-US" } = {}) {
  if (value == null || Number.isNaN(value)) return "";
  return `${prefix}${new Intl.NumberFormat(locale, format).format(value)}${suffix}`;
}
