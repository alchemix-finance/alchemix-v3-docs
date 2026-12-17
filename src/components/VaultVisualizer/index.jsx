import React, { useMemo, useState } from "react";
import Frame from "@site/src/components/Explainers/Frame";
import TimeChart from "@site/src/components/Explainers/TimeChart";
import StatReadout from "@site/src/components/Explainers/StatReadout";
import { FALLBACK as FEE_TABLE } from "@site/src/components/FeeValue/useAlchemixFees";
import { say, formatValue } from "@site/src/components/Explainers/hooks";
import styles from "./styles.module.css";
import { projectSeries, computeMetrics } from "./model";

// Illustrative example position. In the app these come from your actual
// deposit/borrow; here they are fixed so the projection tells the loan story.
const DEPOSIT = 10000; // USDC collateral
const DEBT = 2000; // alUSD borrowed (20% LTV)
const UNDERLYING = "USDC";
const SYNTH = "alUSD";
// The borrower redemption fee (Ethereum alUSD market) comes from the shared
// dated fee table, not a live read: the card's note says "no live protocol
// state". To read it live, use useChainParams("ethereum", "usdc").protocolFee
// and print its asOf, once that note is reworded.
const FEE = FEE_TABLE.ethereum.usdc.redemption;

const WHOLE = { maximumFractionDigits: 0 };

function fmtFull(v) {
  return `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function trim(n) {
  return String(Math.round(n * 100) / 100);
}

// y-axis labels: 0, 2.5K, 10K.
function fmtAxis(v) {
  if (v === 0) return "0";
  if (Math.abs(v) >= 1000) return `${trim(v / 1000)}K`;
  return trim(v);
}

function niceStep(raw) {
  if (raw <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pow;
}

// The model returns a point every 7 days. The chart reads it at whole months
// (finer for short terms), so a scrub lands on "Month 3" rather than day 91.
function sample(points, x) {
  if (x <= points[0].month) return points[0];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (x <= b.month) {
      const k = (x - a.month) / (b.month - a.month || 1);
      const lerp = (key) => a[key] + (b[key] - a[key]) * k;
      return { collateral: lerp("collateral"), debt: lerp("debt"), netValue: lerp("netValue") };
    }
  }
  return points[points.length - 1];
}

function NumberField({ label, value, onChange, step, min, max, hint }) {
  return (
    <label className={styles.field} title={hint}>
      <span className={styles.fieldName}>{label}</span>
      <input
        className={styles.fieldInput}
        type="number"
        inputMode="decimal"
        value={value}
        step={step}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default function VaultVisualizer() {
  const [yieldPct, setYieldPct] = useState("5");
  const [redemptionPct, setRedemptionPct] = useState("80");
  const [price, setPrice] = useState("0.95");
  const [months, setMonths] = useState("12");
  // The app's Loop Multiplier lives on another tab; the docs example stays unlevered.
  const boost = 1;
  const fee = FEE;

  const y = Math.max(0, parseFloat(yieldPct) || 0) / 100;
  const r = Math.max(0, parseFloat(redemptionPct) || 0) / 100;
  const p = Math.min(1, Math.max(0, parseFloat(price) || 0));
  // Capped at 24 to match the app's Duration slider range.
  const mo = Math.min(24, Math.max(1, Math.round(parseFloat(months) || 12)));

  const { points, metrics } = useMemo(() => {
    const pts = projectSeries({
      collateral: DEPOSIT,
      debt: DEBT,
      leverage: boost,
      yieldAnnual: y,
      redemptionAnnual: r,
      months: mo,
      protocolFee: fee,
    });
    return {
      points: pts,
      metrics: computeMetrics({ points: pts, collateral: DEPOSIT, debt: DEBT, leverage: boost, price: p }),
    };
  }, [y, r, p, mo, boost, fee]);

  const chart = useMemo(() => {
    const step = mo <= 3 ? 0.25 : mo <= 6 ? 0.5 : 1;
    const xs = [];
    for (let i = 0; i * step < mo - 1e-9; i++) xs.push(Math.round(i * step * 100) / 100);
    xs.push(mo);
    const last = points[points.length - 1];
    const rows = xs.map((x) => (x === mo ? last : sample(points, x)));
    const line = (key) => rows.map((row, i) => ({ x: xs[i], y: row[key] }));

    const hi = Math.max(...points.map((d) => Math.max(d.collateral, d.debt, d.netValue)), 1);
    const lo = Math.min(0, ...points.map((d) => d.netValue));
    const yStep = niceStep((hi - lo) / 4);
    const yTicks = [];
    for (let v = Math.floor(lo / yStep) * yStep; v <= hi + 1e-9; v += yStep) yTicks.push(Math.round(v * 100) / 100);

    const tickStep = mo <= 6 ? 1 : mo <= 12 ? 3 : 6;
    const xTicks = [];
    for (let t = 0; t < mo; t += tickStep) xTicks.push(t);
    if (mo - xTicks[xTicks.length - 1] < tickStep / 2 && xTicks.length > 1) xTicks.pop();
    xTicks.push(mo);
    const mid = Math.round(mo / 2);
    const phoneXTicks = mo >= 4 ? [0, mid, mo] : [0, mo];

    return {
      series: [
        { id: "deposit", label: "Deposit", data: line("collateral"), style: "muted" },
        { id: "netValue", label: "Net Value", data: line("netValue"), style: "solid" },
        { id: "debt", label: "Debt", data: line("debt"), style: "dashed" },
      ],
      yTicks,
      yDomain: [lo, hi * 1.08],
      xTicks,
      phoneXTicks,
    };
  }, [points, mo]);

  const first = points[0];
  const end = points[points.length - 1];
  const profitLabel = "Expected Value";
  const pct = `${metrics.profitPercent >= 0 ? "+" : ""}${metrics.profitPercent.toFixed(2)}%`;
  const usdc = (v) => formatValue(v, { format: WHOLE, suffix: ` ${UNDERLYING}` });
  const alusd = (v) => formatValue(v, { format: WHOLE, suffix: ` ${SYNTH}` });

  const srSummary = say(
    `Example position: deposit ${fmtFull(DEPOSIT * boost)} ${UNDERLYING}, borrow ${fmtFull(DEBT * boost)} ${SYNTH} (20% LTV)`,
    `Over ${mo} months, Deposit goes from ${usdc(first.collateral)} to ${usdc(end.collateral)}, Debt falls from ${alusd(first.debt)} to ${alusd(end.debt)} through redemptions, and Net Value goes from ${usdc(first.netValue)} to ${usdc(end.netValue)}`,
    `Loan Cost ${usdc(metrics.costOfLoan)}. ${profitLabel} ${usdc(metrics.profit)} (${pct})`,
  );

  const monthText = (x) => {
    if (x === 0) return "Today";
    return `Month ${trim(x)}`;
  };

  return (
    <Frame
      label="Projected Deposit, Debt and Net Value over the loan term"
      srSummary={srSummary}
      eyebrow={`Example position: deposit ${fmtFull(DEPOSIT * boost)} ${UNDERLYING}, borrow ${fmtFull(DEBT * boost)} ${SYNTH} (20% LTV)`}
    >
      <div className={styles.stack}>
        {/* The four inputs stay in view above the chart, as on the app's
            Visualizer tab: the step's copy tells the reader to adjust them. */}
        <div className={styles.inputs}>
          <NumberField label="Yield APY (%)" value={yieldPct} onChange={setYieldPct} step="0.5" min="0"
            hint="The assumed APY earned from collateral deposited into the MYT." />
          <NumberField label="Redemption (%)" value={redemptionPct} onChange={setRedemptionPct} step="5" min="0"
            hint="The assumed yearly rate at which your collateral repays your debt beyond the near-term redemption schedule. In the app this defaults to the current redemption rate, and near-term redemptions use the real on-chain schedule instead." />
          <NumberField label={`${SYNTH}:${UNDERLYING}`} value={price} onChange={setPrice} step="0.01" min="0" max="1"
            hint="The market price of alUSD. Below 1.00 means a discount when you sell the loan." />
          <NumberField label="Duration (Months)" value={months} onChange={setMonths} step="1" min="1" max="24"
            hint="The duration of time in months that you wish to track vault performance for." />
        </div>

        <TimeChart
          bare
          label="Projected Deposit, Debt and Net Value over the loan term"
          scrubLabel="Month"
          series={chart.series}
          xTicks={chart.xTicks}
          phoneXTicks={chart.phoneXTicks}
          xTickFormat={(v) => (v === 0 ? "Today" : `${v} mo`)}
          yTicks={chart.yTicks}
          yDomain={chart.yDomain}
          yFormat={fmtAxis}
          legend={false}
          endLabels
          margin={{
            wide: { top: 16, right: 84, bottom: 36, left: 48 },
            phone: { top: 14, right: 72, bottom: 32, left: 40 },
          }}
          readout={{
            title: monthText,
            columns: 3,
            phoneColumns: 2,
            items: [
              { label: "Deposit", series: "deposit", format: WHOLE, suffix: ` ${UNDERLYING}` },
              { label: "Debt", series: "debt", format: WHOLE, suffix: ` ${SYNTH}` },
              { label: "Net Value", series: "netValue", format: WHOLE, suffix: ` ${UNDERLYING}` },
            ],
          }}
        />

        <StatReadout
          className={styles.metrics}
          columns={2}
          phoneColumns={2}
          animated={false}
          items={[
            // Each of the app's two result labels says what it is made of, so
            // a reader can tell what each number is.
            {
              label: "Loan Cost",
              value: metrics.costOfLoan,
              format: WHOLE,
              suffix: ` ${UNDERLYING}`,
              note: `${formatValue(DEBT, { format: WHOLE })} ${SYNTH} sold at ${p.toFixed(2)}`,
            },
            {
              label: "Expected Value",
              value: metrics.profit,
              format: WHOLE,
              suffix: ` ${UNDERLYING}`,
              note: `Change in Net Value minus Loan Cost (${pct})`,
            },
          ]}
        />

        <p className={styles.scenario}>
          Example only. Borrower redemption fee{" "}
          {formatValue(fee, { format: { style: "percent", maximumFractionDigits: 2 } })} (Ethereum). Check a vault’s Visualizer tab in the{" "}
          <a href="https://alchemix.fi" target="_blank" rel="noreferrer">
            Alchemix app
          </a>{" "}
          before building a position.
        </p>
      </div>
    </Frame>
  );
}
