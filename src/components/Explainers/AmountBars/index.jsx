import React, { useMemo, useRef } from "react";
import Frame from "../Frame";
import BarChart from "../BarChart";
import { useWidth, formatValue } from "../hooks";
import styles from "./styles.module.css";

/**
 * Two or three amounts on one scale, the number printed on each. Unboxed
 * form, built on the BarChart block (@nivo/bar) so the site keeps one
 * bar style: the loan chart's blocks, laid on their side. A bar can be split
 * into parts, so amounts a few percent apart still read as different: the
 * extra part is its own block with its own label.
 *
 *   <AmountBars
 *     title="..."
 *     eyebrow="Example"
 *     bars={[
 *       { label: "Buy alUSD", parts: [{ value: 10000, label: "10,000 USDC" }] },
 *       { label: "At maturity", parts: [{ value: 10000, label: "10,000 USDC" }, { value: 416, label: "+416 USDC", emphasis: true }] },
 *     ]}
 *   />
 *
 * title    the takeaway, the first and largest line (Frame heading)
 * bars     [{ label, parts: [{ value, label, emphasis }] }]. `label` on a bar is its
 *          small grey name; on a part, the text printed on the block. Without a part
 *          label the value is printed with `unit`.
 * unit     appended to a value that has no label (" USDC")
 * eyebrow  small grey line under the title ("Example")
 * label, srSummary   accessible name and screen-reader text (both have defaults)
 *
 * Every bar starts at zero on one scale. Parts are faint blocks with ink type;
 * the one part marked `emphasis` is an ink block. A part too thin to hold its
 * label has it printed just past the end of the bar.
 */

const BAR = 30; // bar thickness, px
const BAND = 64; // room per bar: its name above, the bar, the gap under it
const VALUE_FONT = 15;
const NAME_FONT = 13;
const INSET = 10; // label inset inside a block
const OUTSIDE_GAP = 8;

let measureCtx = null;
function textWidth(text, size, weight = 600) {
  if (typeof document !== "undefined") {
    if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
    const family = getComputedStyle(document.body).fontFamily || "sans-serif";
    measureCtx.font = `${weight} ${size}px ${family}`;
    return measureCtx.measureText(text).width;
  }
  return text.length * size * 0.6;
}

const partText = (p, unit) => (p.label != null ? p.label : formatValue(p.value, { suffix: unit || "" }));

// Which parts hold their label, and how much room the outside labels need.
function layout(bars, unit, inner, max) {
  return bars.map((b) => {
    const outside = [];
    b.parts.forEach((p, i) => {
      const px = (p.value / max) * inner;
      const w = textWidth(partText(p, unit), VALUE_FONT);
      if (w + INSET * 2 > px) outside.push(i);
    });
    const text = outside.map((i) => partText(b.parts[i], unit)).join("   ");
    return { outside, outsideWidth: outside.length ? textWidth(text, VALUE_FONT) + OUTSIDE_GAP + 2 : 0, outsideText: text };
  });
}

function Labels({ bars: drawn, rows, unit, plan }) {
  // nivo gives one drawn rect per part; group them back by bar.
  const byBar = new Map();
  drawn.forEach((r) => {
    if (!r.data.value) return;
    const list = byBar.get(r.data.indexValue) || [];
    list.push(r);
    byBar.set(r.data.indexValue, list);
  });
  return (
    <g>
      {rows.map((b, bi) => {
        const rects = (byBar.get(b.label) || []).sort((a, c) => a.x - c.x);
        if (!rects.length) return null;
        const top = Math.min(...rects.map((r) => r.y));
        const end = Math.max(...rects.map((r) => r.x + r.width));
        const mid = top + rects[0].height / 2;
        const out = plan[bi];
        return (
          <g key={b.label}>
            <text x={0} y={top - 9} style={{ fill: "var(--b-grey)", fontSize: NAME_FONT, fontWeight: 500, letterSpacing: "0.02em" }}>
              {b.label}
            </text>
            {rects.map((r) => {
              const i = Number(String(r.data.id).slice(1));
              const p = b.parts[i];
              if (!p || out.outside.includes(i)) return null;
              return (
                <text
                  key={r.data.id}
                  x={r.x + INSET}
                  y={mid}
                  dominantBaseline="central"
                  style={{ fill: p.emphasis ? "var(--b-ground)" : "var(--b-ink)", fontSize: VALUE_FONT, fontWeight: 600 }}
                >
                  {partText(p, unit)}
                </text>
              );
            })}
            {out.outside.length ? (
              <text x={end + OUTSIDE_GAP} y={mid} dominantBaseline="central" style={{ fill: "var(--b-ink)", fontSize: VALUE_FONT, fontWeight: 600 }}>
                {out.outsideText}
              </text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

export default function AmountBars({ title, bars = [], unit, eyebrow, label, srSummary, caption }) {
  const box = useRef(null);
  const width = useWidth(box);
  const max = Math.max(...bars.map((b) => b.parts.reduce((s, p) => s + p.value, 0)), 1);
  const keys = useMemo(() => {
    const n = Math.max(...bars.map((b) => b.parts.length), 1);
    return Array.from({ length: n }, (_, i) => `p${i}`);
  }, [bars]);

  // Two passes: find the labels that do not fit, reserve room for them on the
  // right, then check again against the narrower plot.
  const first = layout(bars, unit, width, max);
  const right = Math.max(0, ...first.map((r) => r.outsideWidth));
  const plan = layout(bars, unit, Math.max(40, width - right), max);
  const margin = { top: 0, right: Math.max(0, ...plan.map((r) => r.outsideWidth)), bottom: 0, left: 0 };

  const data = bars.map((b) => {
    const row = { bar: b.label };
    b.parts.forEach((p, i) => {
      row[`p${i}`] = p.value;
      row[`t${i}`] = p.emphasis ? "ink" : "dim";
    });
    return row;
  });

  // d3's band scale pads both ends by the same gap it puts between bars; the
  // gap under the last bar is pulled back up in CSS (.plot margin-bottom).
  const height = bars.length * BAND + (BAND - BAR);
  const summary =
    srSummary ||
    `${bars
      .map((b) => `${b.label}: ${b.parts.map((p) => partText(p, unit)).join(" ")}`)
      .join(". ")}.`;

  return (
    <Frame label={label || title} heading={title} eyebrow={eyebrow} srSummary={summary} caption={caption}>
      <div ref={box} className={styles.plot} aria-hidden="true">
        <BarChart
          data={[...data].reverse()}
          keys={keys}
          indexBy="bar"
          layout="horizontal"
          tones={(bar) => bar.data[`t${String(bar.id).slice(1)}`] || "dim"}
          height={{ wide: height, phone: height }}
          margin={{ wide: margin, phone: margin }}
          padding={1 - BAR / BAND}
          innerPadding={2}
          borderRadius={2}
          valueScale={{ type: "linear", min: 0, max }}
          enableLabel={false}
          axisBottom={null}
          axisLeft={null}
          isInteractive={false}
          animate={false}
          layers={["bars", (props) => <Labels {...props} rows={bars} unit={unit} plan={plan} />]}
        />
      </div>
    </Frame>
  );
}
