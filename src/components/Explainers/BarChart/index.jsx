import React, { useRef } from "react";
import { ResponsiveBar } from "@nivo/bar";
import { useTokens, useWidth, PHONE_MAX } from "../hooks";
import styles from "./styles.module.css";

/**
 * Columns in the site's chart look: @nivo/bar for scales, bars, axes and the
 * hover box, the --b-* tokens for color. Use it for amounts compared side by
 * side (a split that changes over time, a change above or below a baseline).
 * A trend over time stays a TimeChart.
 *
 *   <BarChart
 *     data={[{ t: "Start", net: 5, debt: 5 }, { t: "2 years", net: 5.74, debt: 3.2 }]}
 *     keys={["net", "debt"]}
 *     indexBy="t"
 *     tones={{ net: "ink", debt: "dim" }}
 *     height={{ wide: 320, phone: 280 }}
 *   />
 *
 * data, keys, indexBy   as @nivo/bar
 * tones      { key: "ink" | "mid" | "dim" } or (bar) => "ink" | "mid" | "dim".
 *            ink is the page ink, mid a half-strength ink, dim a faint fill.
 *            No green, red or copper: direction is shown by position, not hue.
 * height     { wide, phone } in px (300 / 260)
 * margin     { wide, phone } Nivo margins
 * children   not used. Every other prop goes straight to ResponsiveBar
 *            (layers, markers, axisBottom, tooltip, valueScale, label, ...).
 *
 * A custom layer gets `tokens` and `phone` through the `layerProps` helper:
 *   layers={["grid", "axes", "bars", "markers", withTokens(MyLayer)]}
 * or simply reads CSS variables with `style={{ fill: "var(--b-grey)" }}`.
 */
export default function BarChart({
  data,
  keys,
  indexBy,
  tones = {},
  height = { wide: 300, phone: 260 },
  margin = { wide: { top: 24, right: 16, bottom: 44, left: 16 }, phone: { top: 24, right: 8, bottom: 44, left: 8 } },
  phoneProps,
  className = "",
  ...rest
}) {
  const box = useRef(null);
  const width = useWidth(box);
  const phone = width < PHONE_MAX;
  const t = useTokens();
  const toneOf = (bar) => (typeof tones === "function" ? tones(bar) : tones[bar.id]) || "ink";
  const fill = (tone) => (tone === "dim" ? `rgba(${t.fg}, 0.2)` : tone === "mid" ? `rgba(${t.fg}, 0.5)` : t.ink);
  const extra = phone && phoneProps ? phoneProps : {};

  return (
    <div ref={box} className={`${styles.chart} ${className}`} style={{ height: phone ? height.phone : height.wide }}>
      {t ? (
        <ResponsiveBar
          data={data}
          keys={keys}
          indexBy={indexBy}
          margin={phone ? margin.phone : margin.wide}
          padding={0.28}
          colors={(bar) => fill(toneOf(bar))}
          // Type on an ink bar is the page ground; on a faint bar, the page ink.
          labelTextColor={(bar) => (toneOf(bar.data) === "dim" ? t.ink : t.ground)}
          borderRadius={2}
          enableGridY={false}
          axisLeft={null}
          axisBottom={{ tickSize: 0, tickPadding: 12 }}
          // Ticks are the only small grey type (13px). Amounts printed on the bars
          // are body size, so they read like the text around the figure.
          theme={{
            text: { fill: t.grey, fontSize: 13, fontFamily: "inherit" },
            axis: { ticks: { text: { fill: t.grey, fontSize: 13 } } },
            labels: { text: { fontSize: 16, fontWeight: 600, fontFamily: "inherit" } },
            grid: { line: { stroke: t.line } },
            tooltip: { container: { background: "transparent", boxShadow: "none", padding: 0 } },
          }}
          motionConfig="gentle"
          role="presentation"
          {...rest}
          {...extra}
        />
      ) : null}
    </div>
  );
}

/** The hover box, in the site's surface. Use inside a `tooltip` render prop. */
export function BarTip({ title, rows = [] }) {
  return (
    <div className={styles.tip}>
      {title ? <p className={styles.tipTitle}>{title}</p> : null}
      <dl className={styles.tipRows}>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
