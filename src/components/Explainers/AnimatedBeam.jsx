// Animated Beam, from Magic UI (https://magicui.design/docs/components/animated-beam),
// MIT License, Copyright (c) 2023 Magic UI. Ported from TSX/Tailwind to plain JSX.
//
// Changes from the original, for the docs:
// - Colors default to the page ink instead of orange and purple.
// - The light runs once per `playKey` instead of repeating forever
//   (`repeat` is still there for an idle pulse, and is ignored with reduced motion).
// - With reduced motion, nothing travels: the path is drawn at its lit strength.
// - The light travels along the beam's own direction, so vertical beams (phone
//   layouts) light up too. The original only moved it left to right.
// - `lit` draws the resting path stronger, `dashed` dashes it, `badge` writes
//   a short label at the middle of the curve.
// - The light's gradient uses userSpaceOnUse with coordinates along the path,
//   so it paints on a perfectly straight beam too (an objectBoundingBox
//   gradient has nothing to scale to when the path's box has no height).
import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 1.6,
  delay = 0,
  active = true,
  lit = false,
  dashed = false,
  badge,
  playKey = 0,
  pathColor = "var(--b-ink)",
  pathWidth = 2,
  pathOpacity = 0.15,
  litOpacity = 0.5,
  gradientStartColor = "var(--b-ink)",
  gradientStopColor = "var(--b-grey)",
  repeat = 0,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  measureKey,
}) {
  const id = useId().replace(/:/g, "");
  const reduced = !!useReducedMotion();
  const [geo, setGeo] = useState(null);

  useEffect(() => {
    const update = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;
      const c = containerRef.current.getBoundingClientRect();
      const a = fromRef.current.getBoundingClientRect();
      const b = toRef.current.getBoundingClientRect();
      const sx = a.left - c.left + a.width / 2 + startXOffset;
      const sy = a.top - c.top + a.height / 2 + startYOffset;
      const ex = b.left - c.left + b.width / 2 + endXOffset;
      const ey = b.top - c.top + b.height / 2 + endYOffset;
      // Magic UI's bend: the control point sits `curvature` above the start,
      // halfway across. A mostly vertical beam (phone layouts) bends sideways
      // from its middle instead, so two beams between the same nodes can part.
      const vertical = Math.abs(ey - sy) > Math.abs(ex - sx);
      let cx = vertical ? (sx + ex) / 2 - curvature : (sx + ex) / 2;
      let cy = vertical ? (sy + ey) / 2 : sy - curvature;
      // A perfectly straight beam (curvature 0, ends level or plumb) has a box
      // with no height or width. The light's gradient is in user space, so it
      // paints anyway in Chromium, but some engines skip paint servers on an
      // empty box. A 0.01px bend keeps the box non-empty and is invisible.
      if (!curvature && (sy === ey || sx === ex)) {
        if (vertical) cx += 0.01;
        else cy -= 0.01;
      }
      setGeo({ w: c.width, h: c.height, sx, sy, ex, ey, cx, cy });
    };
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    if (fromRef.current) ro.observe(fromRef.current);
    if (toRef.current) ro.observe(toRef.current);
    update();
    // Once more after layout settles and the web fonts land (labels change size).
    const raf = requestAnimationFrame(update);
    let live = true;
    if (document.fonts?.ready) document.fonts.ready.then(() => live && update());
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset, measureKey]);

  if (!geo) return null;
  const { w, h, sx, sy, ex, ey, cx, cy } = geo;
  const d = `M ${sx},${sy} Q ${cx},${cy} ${ex},${ey}`;

  // The light: a short band that runs from one end of the beam to the other.
  const [ax, ay, bx, by] = reverse ? [ex, ey, sx, sy] : [sx, sy, ex, ey];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  const ux = (bx - ax) / len;
  const uy = (by - ay) / len;
  const band = Math.max(48, len * 0.3);
  const at = (t) => [ax + ux * t, ay + uy * t];
  const [h0x, h0y] = at(0);
  const [t0x, t0y] = at(-band);
  const [h1x, h1y] = at(len + band);
  const [t1x, t1y] = at(len);
  const travel = active && !reduced;

  // The middle of the curve by length, for the badge (t = 0.5 is not halfway
  // along when the control point sits level with the start).
  let mx = (sx + ex) / 2;
  let my = (sy + ey) / 2;
  if (badge) {
    const N = 32;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const a = (1 - u) * (1 - u);
      const b2 = 2 * (1 - u) * u;
      const c2 = u * u;
      pts.push([a * sx + b2 * cx + c2 * ex, a * sy + b2 * cy + c2 * ey]);
    }
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const half = seg.reduce((s, v) => s + v, 0) / 2;
    let acc = 0;
    for (let i = 0; i < seg.length; i++) {
      if (acc + seg[i] >= half) {
        const k = (half - acc) / (seg[i] || 1);
        mx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k;
        my = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
        break;
      }
      acc += seg[i];
    }
  }

  return (
    <svg
      fill="none"
      width={w}
      height={h}
      className={className}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", overflow: "visible" }}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
    >
      <path
        d={d}
        strokeWidth={pathWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 6" : undefined}
        style={{
          stroke: pathColor,
          strokeOpacity: lit || (active && reduced) ? litOpacity : pathOpacity,
          transition: "stroke-opacity 0.4s ease",
        }}
      />
      {travel ? (
        <>
          <path d={d} strokeWidth={pathWidth + 0.5} stroke={`url(#${id})`} strokeLinecap="round" />
          <defs>
            <motion.linearGradient
              key={playKey}
              id={id}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: h0x, y1: h0y, x2: t0x, y2: t0y }}
              animate={{ x1: h1x, y1: h1y, x2: t1x, y2: t1y }}
              transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat, repeatDelay }}
            >
              <stop stopColor={gradientStartColor} stopOpacity="0" />
              <stop stopColor={gradientStartColor} />
              <stop offset="32.5%" stopColor={gradientStopColor} />
              <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </>
      ) : null}
      {badge ? (
        <text
          x={mx}
          y={my}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{
            fill: "var(--b-ink)",
            fontSize: 11,
            fontWeight: 600,
            paintOrder: "stroke",
            stroke: "var(--b-ground)",
            strokeWidth: 5,
            strokeLinejoin: "round",
            opacity: lit || active ? 1 : 0.55,
            transition: "opacity 0.4s ease",
          }}
        >
          {badge}
        </text>
      ) : null}
    </svg>
  );
}
