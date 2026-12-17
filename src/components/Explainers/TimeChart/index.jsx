import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
// Renamed: the component's own `animate` prop (Nivo transitions) would shadow it.
import { animate as tween, useMotionValue } from "motion/react";
import { ResponsiveLine } from "@nivo/line";
import { PatternDots } from "@nivo/core";
import Frame from "../Frame";
import StatReadout from "../StatReadout";
import TokenLogo from "../TokenLogo";
import usePlay from "../usePlay";
import { useTokens, useWidth, PHONE_MAX, formatValue } from "../hooks";
import styles from "./styles.module.css";

/**
 * A time series in the site's chart look: @nivo/line for scales and
 * axes, the --b-* tokens for color, a scrub crosshair that drives a readout,
 * and a clip that reveals the lines stop by stop when the chart scrolls into view.
 *
 *   <TimeChart
 *     label="Collateral and debt over two years"
 *     srSummary="Example. Collateral rises from 10 to 10.2 ETH while debt falls from 5 to 3.3 alETH."
 *     eyebrow="Example numbers"
 *     series={[
 *       { id: "collateral", label: "Collateral", data: rows.map((r) => ({ x: r.period, y: r.collateral })), style: "solid", token: "ETH" },
 *       { id: "debt", label: "Debt", data: rows.map((r) => ({ x: r.period, y: r.debt })), style: "dashed" },
 *     ]}
 *     band={{ upper: "collateral", lower: "debt", label: "Net value" }}
 *     xTicks={[0, 6, 12, 18, 24]}
 *     xTickFormat={(v) => (v === 0 ? "Start" : `${v} mo`)}
 *     yFormat={(v) => v.toFixed(0)}
 *     markers={[{ x: 12, label: "1 year" }]}
 *     readout={{
 *       title: (x) => (x === 0 ? "Today" : `Month ${x}`),
 *       items: [
 *         { label: "Collateral", series: "collateral", format: { maximumFractionDigits: 2 }, suffix: " ETH" },
 *         { label: "Net value", value: (x, at) => at("collateral") - at("debt"), format: { maximumFractionDigits: 2 } },
 *       ],
 *     }}
 *     reveal={{ stops: [0, 6, 12, 18, 24] }}
 *   />
 *
 * series     [{ id, label, data: [{ x, y }], style: "solid" | "muted" | "dashed" | "dotted", token }]
 *            x must be a number (months, periods, days since a date). Format it with xTickFormat.
 * band       { upper, lower, label, fill }: shades the gap between two series.
 *            fill: "stipple" draws it as a field of dots (Nivo's PatternDots),
 *            the site's texture for an amount; left out, it is a flat tint.
 * xTicks, yTicks        tick values (arrays). phoneXTicks replaces xTicks under 560px.
 * xTickFormat, yFormat  (value) => string. Put the unit in the tick text ("3 mo").
 * xDomain, yDomain      [min, max]. Left out, they fit the data (y gets 6% headroom).
 * markers    [{ x, label }] vertical lines with a label at the top
 * scrub      pointer, touch and arrow keys move a crosshair and the readout (default true)
 * scrubLabel accessible name of the scrub control ("Time")
 * readout    { title: (x) => string, items: [{ label, series | value: (x, at) => number, format, prefix, suffix, token, tag }], columns, phoneColumns }
 * reveal     { stops: [x], stepMs } plays once in view, or false (default) to draw at once
 * height     { wide, phone } in px (300 / 240)
 * margin     { wide, phone } Nivo margins
 * curve      Nivo curve name ("monotoneX")
 * animate    Nivo's own transitions (false: inputs redraw at once, only the numbers roll)
 * onXChange  called with the x the readout shows
 * label, heading, srSummary, eyebrow, caption, controls   passed to the Frame. bare renders without it.
 */

const STYLE = {
  solid: { tone: "ink", width: 2.25 },
  muted: { tone: "grey", width: 2 },
  dashed: { tone: "ink", width: 2, dash: "7 5" },
  dotted: { tone: "grey", width: 2, dash: "0.5 5" },
};

function yAt(data, x) {
  if (!data.length) return null;
  if (x <= data[0].x) return data[0].y;
  for (let i = 1; i < data.length; i++) {
    const a = data[i - 1];
    const b = data[i];
    if (x === b.x) return b.y;
    if (x < b.x) return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x || 1);
  }
  return data[data.length - 1].y;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The drawn line as a function of pixel x, read from the path Nivo's line
 * generator makes (M, L and C commands; monotoneX and linear curves). A cursor
 * dot placed with it sits exactly on the drawn curve, not on a straight chord
 * between data points. Returns null for a path it cannot read.
 */
function pathSampler(d) {
  if (!d) return null;
  const tok = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
  const segs = [];
  let i = 0;
  let cmd = null;
  let px = 0;
  let py = 0;
  const n = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    if (/^[a-z]$/i.test(tok[i])) cmd = tok[i++];
    if (cmd === "M") {
      px = n();
      py = n();
      cmd = "L";
    } else if (cmd === "L") {
      const x = n();
      const y = n();
      segs.push({ x0: px, y0: py, x1: x, y1: y });
      px = x;
      py = y;
    } else if (cmd === "C") {
      const c = [n(), n(), n(), n()];
      const x = n();
      const y = n();
      segs.push({ x0: px, y0: py, x1: x, y1: y, c });
      px = x;
      py = y;
    } else return null;
  }
  if (!segs.length) return null;
  const bez = (a, b, c, e, t) => {
    const u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * e;
  };
  return (x) => {
    const first = segs[0];
    const last = segs[segs.length - 1];
    if (x <= Math.min(first.x0, first.x1)) return first.x0 <= first.x1 ? first.y0 : first.y1;
    if (x >= Math.max(last.x0, last.x1)) return last.x1 >= last.x0 ? last.y1 : last.y0;
    const s = segs.find((g) => x >= Math.min(g.x0, g.x1) && x <= Math.max(g.x0, g.x1)) || last;
    if (s.x1 === s.x0) return s.y1;
    if (!s.c) return s.y0 + ((s.y1 - s.y0) * (x - s.x0)) / (s.x1 - s.x0);
    // x(t) rises (or falls) steadily along a monotone segment: bisect for t.
    const [c1x, c1y, c2x, c2y] = s.c;
    const up = s.x1 > s.x0;
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 24; k++) {
      const mid = (lo + hi) / 2;
      const bx = bez(s.x0, c1x, c2x, s.x1, mid);
      if (bx < x === up) lo = mid;
      else hi = mid;
    }
    return bez(s.y0, c1y, c2y, s.y1, (lo + hi) / 2);
  };
}

/**
 * Paints SVG attributes from a motion value without re-rendering the chart:
 * once after every render (geometry or data changed) and on every change of
 * the value (an animation frame). `paint(v)` reads the latest geometry.
 */
function Painter({ mv, paint }) {
  const ref = useRef(paint);
  ref.current = paint;
  useIsoLayoutEffect(() => {
    ref.current(mv.get());
  });
  useEffect(() => mv.on("change", (v) => ref.current(v)), [mv]);
  return null;
}

export default function TimeChart({
  series = [],
  band,
  xTicks,
  phoneXTicks,
  xTickFormat = (v) => String(v),
  yTicks,
  yFormat = (v) => String(v),
  xDomain,
  yDomain,
  markers = [],
  scrub = true,
  scrubLabel = "Time",
  readout,
  reveal = false,
  height = { wide: 300, phone: 240 },
  margin = { wide: { top: 28, right: 16, bottom: 36, left: 52 }, phone: { top: 26, right: 10, bottom: 32, left: 44 } },
  curve = "monotoneX",
  animate = false,
  legend = true,
  endLabels = false,
  onXChange,
  label,
  heading,
  srSummary,
  eyebrow,
  caption,
  controls,
  bare = false,
}) {
  const t = useTokens();
  const uid = useId().replace(/:/g, "");
  const box = useRef(null);
  const W = useWidth(box, 700);
  const phone = W < PHONE_MAX;
  const stops = reveal ? reveal.stops : null;
  const play = usePlay(box, { frames: stops ? stops.length : 1, stepMs: reveal?.stepMs ?? 1400 });
  const [hoverX, setHoverX] = useState(null);

  const allXs = useMemo(() => [...new Set(series.flatMap((s) => s.data.map((d) => d.x)))].sort((a, b) => a - b), [series]);
  const xMin = xDomain ? xDomain[0] : allXs[0];
  const xMax = xDomain ? xDomain[1] : allXs[allXs.length - 1];
  const [yMin, yMax] = useMemo(() => {
    if (yDomain) return yDomain;
    const ys = series.flatMap((s) => s.data.map((d) => d.y));
    const lo = Math.min(...ys);
    const hi = Math.max(...ys);
    const pad = (hi - lo || Math.abs(hi) || 1) * 0.06;
    return [lo - pad, hi + pad];
  }, [series, yDomain]);

  const revealX = stops ? stops[Math.min(play.frame, stops.length - 1)] : xMax;
  const stepS = (reveal?.stepMs ?? 1400) / 1000;
  const following = hoverX == null;

  // The reveal. clipX is the x the clip has drawn the lines to; it travels
  // to each stop over one step, linearly. cursorX is where the dots sit: on
  // the clip's end while the chart plays (so they ride the line tips), and on
  // the scrubbed x while the reader scrubs. arrivedX is the last stop the
  // clip has reached; the readout shows it, so its title and numbers change
  // when the dots arrive, not when they set off.
  const startX = stops ? stops[Math.min(play.frame, stops.length - 1)] : xMax;
  const clipX = useMotionValue(startX);
  const cursorX = useMotionValue(startX);
  const [arrivedX, setArrivedX] = useState(startX);
  const target = useRef(startX);
  const lastFrame = useRef(play.frame);

  useEffect(() => {
    const from = target.current;
    target.current = revealX;
    const stepped = play.frame === lastFrame.current + 1;
    lastFrame.current = play.frame;
    // Travel only for a step forward of the sequence. A replay, a scrub, a
    // changed input or reduced motion jumps.
    if (!stops || !stepped || !following || play.reduced || !(revealX > from)) {
      clipX.jump(revealX);
      setArrivedX(revealX);
      return undefined;
    }
    setArrivedX(from);
    const a = tween(clipX, revealX, { duration: stepS, ease: "linear", onComplete: () => setArrivedX(revealX) });
    return () => a.stop();
  }, [revealX, play.frame, following, play.reduced, stepS]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!following) {
      if (play.reduced) {
        cursorX.jump(hoverX);
        return undefined;
      }
      const a = tween(cursorX, hoverX, { duration: 0.12, ease: "easeOut" });
      return () => a.stop();
    }
    // Back from a scrub: glide to the line's end, then ride the clip.
    let a = null;
    if (!play.reduced && Math.abs(cursorX.get() - clipX.get()) > 1e-9) {
      a = tween(cursorX, clipX.get(), { duration: 0.2, ease: "easeOut" });
    } else cursorX.jump(clipX.get());
    const off = clipX.on("change", (v) => {
      if (a) a.stop();
      a = null;
      cursorX.jump(v);
    });
    return () => {
      off();
      if (a) a.stop();
    };
  }, [hoverX, play.reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  const shownX = hoverX ?? arrivedX;
  const at = (id) => {
    const s = series.find((q) => q.id === id);
    return s ? yAt(s.data, shownX) : null;
  };
  useEffect(() => {
    if (onXChange) onXChange(shownX);
  }, [shownX]); // eslint-disable-line react-hooks/exhaustive-deps
  const replay = () => {
    setHoverX(null);
    play.replay();
  };

  const items = readout
    ? readout.items.map((it) => ({
        ...it,
        value: it.value ? it.value(shownX, at) : at(it.series),
      }))
    : [];
  const title = readout?.title ? readout.title(shownX) : null;
  const valueText = [title, ...items.map((it) => `${it.label} ${formatValue(it.value, it)}`)].filter(Boolean).join(", ");

  const H = phone ? height.phone : height.wide;
  const M = phone ? margin.phone : margin.wide;
  const ticks = phone && phoneXTicks ? phoneXTicks : xTicks;
  // The latest geometry, for the painters between renders.
  const geo = useRef(null);
  const clipEl = useRef(null);
  const dotEls = useRef({});

  const nearest = (x) => allXs.reduce((best, v) => (Math.abs(v - x) < Math.abs(best - x) ? v : best), allXs[0]);
  const startScrub = () => {
    if (play.playing) play.setFrame(stops.length - 1);
  };

  const onKey = (e) => {
    if (!scrub) return;
    const i = allXs.indexOf(nearest(shownX));
    let n = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") n = Math.min(allXs.length - 1, i + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") n = Math.max(0, i - 1);
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = allXs.length - 1;
    if (n == null) return;
    e.preventDefault();
    startScrub();
    setHoverX(allXs[n]);
  };

  // ── Custom layers. Nivo calls each as a plain function, in order. ──
  const pathOf = (lineGenerator, xScale, yScale, data) => lineGenerator(data.map((d) => ({ x: xScale(d.x), y: yScale(d.y) })));

  // The clip starts 6px left of the plot (room for round caps) and ends at
  // xScale(v), the dot's center, so the dot covers the line's cut end.
  // Without a reveal the clip covers the whole plot.
  const clipWidth = (v) => {
    const g = geo.current;
    if (!g) return 0;
    return stops ? Math.max(0, g.xScale(v) + 6) : g.innerWidth + 12;
  };
  const paintClip = (v) => {
    if (clipEl.current) clipEl.current.setAttribute("width", clipWidth(v));
  };
  const dotAt = (s, v) => {
    const g = geo.current;
    if (!g) return null;
    const cx = g.xScale(v);
    const fromPath = g.samplers[s.id];
    const cy = fromPath ? fromPath(cx) : g.yScale(yAt(s.data, v));
    return cy == null || Number.isNaN(cy) ? null : { cx, cy };
  };
  const paintDots = (v) => {
    for (const s of series) {
      const el = dotEls.current[s.id];
      const p = el ? dotAt(s, v) : null;
      if (!p) continue;
      el.setAttribute("cx", p.cx);
      el.setAttribute("cy", p.cy);
    }
  };

  const Lines = ({ xScale, yScale, lineGenerator, innerHeight, innerWidth }) => {
    // Every line's path, and a sampler that reads y off it at a pixel x.
    const paths = {};
    const samplers = {};
    for (const s of series) {
      paths[s.id] = pathOf(lineGenerator, xScale, yScale, s.data);
      samplers[s.id] = pathSampler(paths[s.id]);
    }
    geo.current = { xScale, yScale, innerWidth, samplers };
    let bandPath = null;
    if (band) {
      const up = series.find((s) => s.id === band.upper);
      const lo = series.find((s) => s.id === band.lower);
      if (up && lo) {
        const a = pathOf(lineGenerator, xScale, yScale, up.data);
        const b = pathOf(lineGenerator, xScale, yScale, [...lo.data].reverse());
        bandPath = `${a}L${b.slice(1)}Z`;
      }
    }
    return (
      <g>
        <defs>
          <clipPath id={`clip-${uid}`}>
            <rect ref={clipEl} x={-6} y={-12} height={innerHeight + 24} width={clipWidth(clipX.get())} />
          </clipPath>
          {band?.fill === "stipple" ? <PatternDots id={`dots-${uid}`} background="none" color={t.grey} size={1.6} padding={2.2} stagger /> : null}
        </defs>
        <Painter mv={clipX} paint={paintClip} />
        <g clipPath={`url(#clip-${uid})`}>
          {bandPath ? (
            band.fill === "stipple" ? (
              <path d={bandPath} fill={`url(#dots-${uid})`} />
            ) : (
              <path d={bandPath} style={{ fill: t.ink, fillOpacity: 0.09 }} />
            )
          ) : null}
          {series.map((s) => {
            const st = STYLE[s.style] || STYLE.solid;
            return (
              <path
                key={s.id}
                d={paths[s.id]}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={st.dash}
                style={{ stroke: st.tone === "grey" ? t.grey : t.ink, strokeWidth: st.width }}
              />
            );
          })}
        </g>
        {endLabels ? <EndLabels xScale={xScale} yScale={yScale} innerHeight={innerHeight} /> : null}
      </g>
    );
  };

  // Each line's name beside its last point, pushed apart so none overlap.
  // Needs a right margin wide enough for the longest name.
  const EndLabels = ({ xScale, yScale, innerHeight }) => {
    const gap = phone ? 13 : 15;
    const rows = series
      .map((s) => {
        const last = s.data[s.data.length - 1];
        return { id: s.id, label: s.label, y: yScale(last.y), x: xScale(last.x) };
      })
      .sort((a, b) => a.y - b.y);
    for (let i = 1; i < rows.length; i++) rows[i].y = Math.max(rows[i].y, rows[i - 1].y + gap);
    const overflow = rows.length ? rows[rows.length - 1].y - innerHeight : 0;
    if (overflow > 0) for (const r of rows) r.y -= overflow;
    return (
      <g aria-hidden="true">
        {rows.map((r) => (
          <text key={r.id} x={r.x + 10} y={r.y} dominantBaseline="middle" style={{ fill: t.grey, fontSize: phone ? 12 : 13, fontWeight: 500 }}>
            {r.label}
          </text>
        ))}
      </g>
    );
  };

  const Markers = ({ xScale, innerHeight, innerWidth }) => (
    <g>
      {markers.map((m) => {
        const x = xScale(m.x);
        const anchor = x > innerWidth - 80 ? "end" : x < 80 ? "start" : "middle";
        return (
          <g key={m.label}>
            <line x1={x} x2={x} y1={0} y2={innerHeight} style={{ stroke: t.lineStrong, strokeWidth: 1 }} />
            {/* The name of a marked moment is part of what the chart says: body size, ink. */}
            <text x={x} y={-10} textAnchor={anchor} style={{ fill: t.ink, fontSize: 16, fontWeight: 500 }}>
              {m.label}
            </text>
          </g>
        );
      })}
    </g>
  );

  // The x labels: drawn here so the first and last sit inside the plot instead
  // of hanging past its edges (Nivo centers every tick).
  const XTicks = ({ xScale, innerHeight, innerWidth }) => (
    <g>
      {(ticks || []).map((v) => {
        const x = xScale(v);
        // Edge ticks align inward so their labels never spill past the plot.
        const anchor = x <= 24 ? "start" : x >= innerWidth - 24 ? "end" : "middle";
        return (
          <text key={v} x={x} y={innerHeight + 22} textAnchor={anchor} style={{ fill: t.grey, fontSize: 13 }}>
            {xTickFormat(v)}
          </text>
        );
      })}
    </g>
  );

  // The dots ride the drawn line: same x as the clip's edge while playing,
  // y read off each drawn path, repainted on every frame and every render
  // (so they also follow lines that tween to new data).
  const Cursor = ({ xScale, innerHeight }) => {
    const showDots = stops ? play.inView || hoverX != null || play.reduced : true;
    const v = cursorX.get();
    return (
      <g>
        {hoverX != null ? (
          <line
            x1={xScale(hoverX)}
            x2={xScale(hoverX)}
            y1={0}
            y2={innerHeight}
            style={{ stroke: t.ink, strokeOpacity: 0.5, strokeDasharray: "3 3" }}
          />
        ) : null}
        {showDots
          ? series.map((s) => {
              const p = dotAt(s, v);
              if (!p) return null;
              const st = STYLE[s.style] || STYLE.solid;
              return (
                <circle
                  key={s.id}
                  ref={(el) => {
                    dotEls.current[s.id] = el;
                  }}
                  r={4.5}
                  cx={p.cx}
                  cy={p.cy}
                  style={{ fill: st.tone === "grey" ? t.grey : t.ink, stroke: t.ground, strokeWidth: 2 }}
                />
              );
            })
          : null}
        <Painter mv={cursorX} paint={paintDots} />
      </g>
    );
  };

  const Scrub = ({ xScale, innerWidth, innerHeight }) => {
    if (!scrub) return null;
    const toX = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * innerWidth;
      const v = xScale.invert ? xScale.invert(px) : xMin + (px / innerWidth) * (xMax - xMin);
      return nearest(v);
    };
    return (
      <rect
        x={0}
        y={0}
        width={innerWidth}
        height={innerHeight}
        fill="transparent"
        style={{ cursor: "crosshair", touchAction: "pan-y" }}
        onPointerDown={(e) => {
          startScrub();
          setHoverX(toX(e));
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" || e.buttons) {
            startScrub();
            setHoverX(toX(e));
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setHoverX(null);
        }}
      />
    );
  };

  const chart = (
    <div className={styles.chart}>
      {readout ? (
        <div className={styles.readHead} aria-hidden="true">
          {title ? <p className={styles.readTitle}>{title}</p> : null}
          {/* Numbers set at once: a roll lags the crosshair and the redrawn lines. */}
          <StatReadout items={items} columns={readout.columns} phoneColumns={readout.phoneColumns ?? 2} animated={readout.animated ?? false} />
        </div>
      ) : null}
      {legend ? (
        <ul className={styles.legend} aria-hidden="true">
          {series.map((s) => {
            const st = STYLE[s.style] || STYLE.solid;
            return (
              <li key={s.id}>
                <svg width="26" height="8" className={styles.swatch}>
                  <line
                    x1="1"
                    y1="4"
                    x2="25"
                    y2="4"
                    strokeLinecap="round"
                    strokeDasharray={st.dash}
                    style={{ stroke: st.tone === "grey" ? "var(--b-grey)" : "var(--b-ink)", strokeWidth: st.width }}
                  />
                </svg>
                {s.token ? <TokenLogo token={s.token} size={16} /> : null}
                {s.label}
              </li>
            );
          })}
          {band?.label ? (
            <li>
              {band.fill === "stipple" ? (
                <svg width="18" height="12" className={styles.swatch}>
                  <defs>
                    <PatternDots id={`key-${uid}`} background="none" color="var(--b-grey)" size={1.6} padding={2.2} stagger />
                  </defs>
                  <rect width="18" height="12" fill={`url(#key-${uid})`} />
                </svg>
              ) : (
                <span className={styles.bandKey} />
              )}
              {band.label}
            </li>
          ) : null}
        </ul>
      ) : null}
      <div
        ref={box}
        className={styles.plot}
        style={{ height: H }}
        role={scrub ? "slider" : "img"}
        tabIndex={scrub ? 0 : undefined}
        aria-label={scrub ? scrubLabel : label}
        aria-valuemin={scrub ? xMin : undefined}
        aria-valuemax={scrub ? xMax : undefined}
        aria-valuenow={scrub ? shownX : undefined}
        aria-valuetext={scrub ? valueText || xTickFormat(shownX) : undefined}
        onKeyDown={onKey}
        onBlur={() => setHoverX(null)}
      >
        {t ? (
          <ResponsiveLine
            data={series.map((s) => ({ id: s.id, data: s.data }))}
            margin={M}
            xScale={{ type: "linear", min: xMin, max: xMax }}
            yScale={{ type: "linear", min: yMin, max: yMax }}
            curve={curve}
            enablePoints={false}
            enableGridX={false}
            gridYValues={yTicks}
            axisLeft={{ tickValues: yTicks, tickSize: 0, tickPadding: 8, format: yFormat }}
            axisBottom={null}
            isInteractive={false}
            layers={["grid", "axes", XTicks, Markers, Lines, Cursor, Scrub]}
            theme={{
              // Ticks are the only small grey type, never under 13px.
              text: { fill: t.grey, fontSize: 13, fontFamily: "inherit" },
              axis: { ticks: { text: { fill: t.grey, fontSize: 13 } } },
              grid: { line: { stroke: t.line } },
            }}
            animate={animate}
            role="presentation"
          />
        ) : null}
      </div>
    </div>
  );

  if (bare) return chart;
  return (
    <Frame
      label={label}
      heading={heading}
      srSummary={srSummary}
      eyebrow={eyebrow}
      controls={controls}
      caption={caption}
      onReplay={stops ? replay : undefined}
      replayHidden={play.reduced}
    >
      {chart}
    </Frame>
  );
}
