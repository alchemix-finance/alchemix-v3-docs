import React, { useContext, useMemo, useRef, useState } from "react";
import Frame from "../Frame";
import BarChart from "../BarChart";
import projectLoan from "../projectLoan";
import { projectSeries } from "@site/src/components/VaultVisualizer/model";
import useChainParams from "../useChainParams";
import { formatValue, say, useWidth, PHONE_MAX } from "../hooks";
import styles from "./LoanProjection.module.css";

/**
 * A loan over time, one column per stop. Each column is the collateral, split
 * into the part that covers debt and the rest (net value, collateral minus
 * debt). Used on Self-Repaying Loans and Quick Start.
 *
 * Redemptions take debt and the same value of collateral, plus the borrower
 * redemption fee (AlchemistV3.redeem, feeCollateral = collRedeemed x
 * protocolFee). The fee is the Ethereum market's protocolFee, read from chain
 * by useChainParams. projectLoan applies rate / 12 each month, which compounds,
 * so the two rates below are the monthly-step equivalents of the labeled yearly
 * ones (20% of the debt redeemed a year: 5 -> 4 -> 3.2 alETH).
 */

const EXAMPLE = {
  collateral: 10,
  debt: 5,
  apy: 12 * (1.04 ** (1 / 12) - 1),
  redemptionRate: 12 * (1 - 0.8 ** (1 / 12)),
  periodsPerYear: 12,
  periods: 24,
};
const STOPS = [0, 6, 12, 18, 24];
const PHONE_STOPS = [0, 12, 24];
const when = (m) => (m === 0 ? "Start" : m % 12 === 0 ? `${m / 12} ${m === 12 ? "year" : "years"}` : `${m} months`);
const two = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
const fmt = (v) => formatValue(v, { format: two });
const round2 = (v) => Math.round(v * 100) / 100;

// The amount in each block, at 16px with its unit. When the number and unit
// do not fit side by side with 8px to spare at each edge, the unit goes on a
// second line under the number (at 1280 and on a phone).
// Which part of the chart the current step is about: "debt", "total" or "net".
// `cfg` is the example being drawn (units, number format, row names): the
// layers below are passed to nivo as they are, so they read it from here.
const Focus = React.createContext({ focus: null, hold: () => {}, cfg: null });
const STEP_FOCUS = [new Set(["debt"]), new Set(["net"]), new Set(["total"])];
const off = (focus, id) => (focus && !focus.has(id) ? 0.3 : 1);

// A sheet of the page ground over the blocks a step is not about; it also
// catches the pointer, so pointing at a block holds its step.
function Veil({ bars }) {
  const { focus, hold } = useContext(Focus);
  return (
    <g>
      {bars.map((b) =>
        b.data.value ? (
          <rect
            key={b.key}
            className={styles.veil}
            x={b.x}
            y={b.y}
            width={b.width}
            height={b.height}
            style={{ opacity: focus && !focus.has(b.data.id) ? 0.66 : 0 }}
            onMouseEnter={() => hold(b.data.id === "debt" ? 0 : 1)}
          />
        ) : null,
      )}
    </g>
  );
}

const CH = 8.9; // one 16px semibold character in Montserrat, measured
function Amounts({ bars }) {
  const { focus, cfg } = useContext(Focus);
  return (
    <g style={{ fontSize: 16, fontWeight: 600, pointerEvents: "none" }}>
      {bars.map((b) => {
        if (!b.data.value || b.height < 20) return null;
        const num = cfg.fmt(b.data.value);
        const unit = b.data.id === "debt" ? cfg.debtUnit : cfg.unit;
        const cx = b.x + b.width / 2;
        const cy = b.y + b.height / 2;
        const fill = b.data.id === "debt" ? "var(--b-ink)" : "var(--b-ground)";
        const oneLine = (num.length + 1 + unit.length) * CH + 16 <= b.width;
        // A block too short for two lines and too narrow for one at 16px (the
        // Quick Start example's 649 alUSD on a phone): one line at 13px.
        if (!oneLine && b.height < 42) {
          return (
            <text key={b.key} className={styles.part} x={cx} y={cy + 4} textAnchor="middle" style={{ fill, fontSize: 13, opacity: off(focus, b.data.id) }}>
              {`${num} ${unit}`}
            </text>
          );
        }
        return oneLine ? (
          <text key={b.key} className={styles.part} x={cx} y={cy + 5} textAnchor="middle" style={{ fill, opacity: off(focus, b.data.id) }}>
            {`${num} ${unit}`}
          </text>
        ) : (
          <text key={b.key} className={styles.part} x={cx} y={cy - 4} textAnchor="middle" style={{ fill, opacity: off(focus, b.data.id) }}>
            <tspan x={cx}>{num}</tspan>
            <tspan x={cx} dy={18}>
              {unit}
            </tspan>
          </text>
        );
      })}
    </g>
  );
}

// Names at the left of the first column, the collateral total over each column.
function Names({ bars, margin }) {
  const { focus, hold, cfg } = useContext(Focus);
  const columns = new Map();
  bars.forEach((b) => {
    if (!b.data.value) return;
    const list = columns.get(b.data.indexValue) || [];
    list.push(b);
    columns.set(b.data.indexValue, list);
  });
  const first = columns.get(when(0)) || [];
  const top = (list) => Math.min(...list.map((b) => b.y));
  // Body size and ink: the names and totals are what the figure is about.
  const size = 16;
  const total = (list) => `${cfg.fmt(list.reduce((s, b) => s + b.data.value, 0))} ${cfg.unit}`;
  // The row names start at the figure's left edge, the same edge as the
  // example's settings above and the page text.
  const edge = -(margin?.left ?? 100);
  // The total row sits clear of the column (18px of air), and "Collateral" is
  // set on that row in the totals' weight, so it reads as the name of the
  // whole column's amount, not of the top block. Just above the grey debt
  // block, the name reads as that block's.
  const lift = 18;
  return (
    <g>
      {[...columns.entries()].map(([id, list]) => (
        <text
          key={id}
          className={styles.part}
          x={list[0].x + list[0].width / 2}
          y={top(list) - lift}
          textAnchor="middle"
          style={{ fill: "var(--b-ink)", fontSize: size, fontWeight: 600, opacity: off(focus, "total") }}
          onMouseEnter={() => hold(2)}
        >
          {total(list)}
        </text>
      ))}
      {first.length ? (
        <g style={{ fill: "var(--b-ink)", fontSize: size, fontWeight: 500 }}>
          <text className={styles.part} x={edge} y={top(first) - lift} style={{ fontWeight: 600, opacity: off(focus, "total") }} onMouseEnter={() => hold(2)}>
            {cfg.totalName}
          </text>
          {first.map((b) => (
            <text key={b.data.id} className={styles.part} x={edge} y={b.y + b.height / 2 - 12} style={{ opacity: off(focus, b.data.id) }} onMouseEnter={() => hold(b.data.id === "debt" ? 0 : 1)}>
              {b.data.id === "debt" ? "Debt" : "Net value"}
              {(b.data.id === "debt" ? ["paid down by", "redemptions"] : cfg.netLines).map((line, n) => (
                <tspan key={line} x={edge} dy={n ? 16 : 20} style={{ fill: "var(--b-grey)", fontSize: 13, fontWeight: 400 }}>
                  {line}
                </tspan>
              ))}
            </text>
          ))}
        </g>
      ) : null}
    </g>
  );
}

const whole = (v) => formatValue(v, { format: { maximumFractionDigits: 0 } });

// The Self-Repaying Loans example, and the Quick Start one. Each is
// drawn with its own units and number format; nothing else differs.
const EXAMPLES = {
  loan: {
    market: "eth",
    unit: "ETH",
    debtUnit: "alETH",
    fmt,
    round: round2,
    totalName: "Collateral",
    netLines: ["collateral", "minus debt"],
    stops: STOPS,
    phoneStops: PHONE_STOPS,
    max: 10.4,
    height: { wide: 340, phone: 300 },
    label: "How a self-repaying loan pays itself down",
    rows: (fee) => projectLoan({ ...EXAMPLE, protocolFee: fee }),
    facts: () => [
      { label: "You deposit", text: "10 ETH", token: "ETH" },
      { label: "You borrow", text: "5 alETH", token: "alETH" },
      { label: "Vault yield", text: "4% a year" },
      { label: "Debt redeemed", text: "20% a year" },
    ],
    summary: (end, feePct) =>
      say(
        "Example. 10 ETH deposited and 5 alETH borrowed, with 4% vault yield and 20% of the debt redeemed a year",
        `After two years the debt is ${fmt(end.debt)} alETH and the collateral is ${fmt(end.collateral)} ETH`,
        `Net value, collateral minus debt, has grown from 5.00 to ${fmt(round2(end.collateral) - round2(end.debt))} ETH`,
        `Borrower redemption fee ${feePct}`,
      ),
  },
  // Quick Start, Step 3, on the Visualizer's own model (VaultVisualizer/model.js,
  // a port of the app's calculations.ts).
  quickStart: {
    market: "usdc",
    unit: "USDC",
    debtUnit: "alUSD",
    fmt: whole,
    round: Math.round,
    totalName: "Deposit",
    netLines: ["deposit", "minus debt"],
    stops: [0, 6, 12],
    phoneStops: [0, 12],
    max: 10400,
    height: { wide: 460, phone: 460 },
    label: "A 20% LTV loan over one year",
    // One row per month, read off the model's weekly points.
    rows: (fee) => {
      const points = projectSeries({ collateral: 10000, debt: 2000, leverage: 1, yieldAnnual: 0.05, redemptionAnnual: 0.8, months: 12, protocolFee: fee });
      return Array.from({ length: 13 }, (_, m) => points.reduce((a, b) => (Math.abs(b.month - m) < Math.abs(a.month - m) ? b : a)));
    },
    facts: () => [
      { label: "You deposit", text: "10,000 USDC", token: "USDC" },
      { label: "You borrow", text: "2,000 alUSD", token: "alUSD" },
      { label: "Vault yield", text: "5% APY" },
      { label: "Redemption rate", text: "80% a year" },
    ],
    summary: (end, feePct) =>
      say(
        "Example. 10,000 USDC deposited and 2,000 alUSD borrowed, a 20% LTV, with 5% vault yield APY and an 80% a year redemption rate",
        `After one year the debt is about ${whole(end.debt)} alUSD and the deposit is about ${whole(end.collateral)} USDC`,
        `Net value, deposit minus debt, has grown from 8,000 to about ${whole(Math.round(end.collateral) - Math.round(end.debt))} USDC`,
        `Borrower redemption fee on Ethereum ${feePct}`,
      ),
  },
};

export default function LoanProjection({ example = "loan" }) {
  const cfg = EXAMPLES[example] || EXAMPLES.loan;
  const p = useChainParams("ethereum", cfg.market);
  const fee = p?.protocolFee ?? 0.0025;
  const feePct = formatValue(fee, { format: { style: "percent", maximumFractionDigits: 2 } });
  const rows = useMemo(() => cfg.rows(fee), [cfg, fee]);

  const box = useRef(null);
  const width = useWidth(box);
  const phone = width < PHONE_MAX;
  const stops = phone ? cfg.phoneStops : cfg.stops;
  // The block the reader points at; the other one rests.
  const [held, setHeld] = useState(null);
  const focus = held == null ? null : STEP_FOCUS[held];

  // Rounded before they are stacked, so the printed parts add up to the printed total.
  const data = stops.map((m) => {
    const r = rows[m];
    const debt = cfg.round(r.debt);
    return { t: when(m), net: cfg.round(cfg.round(r.collateral) - debt), debt };
  });

  const end = rows[rows.length - 1];
  const srSummary = `${cfg.summary(end, feePct)}.`;

  return (
    <Frame label={cfg.label} srSummary={srSummary} facts={cfg.facts(feePct)}>
      <Focus.Provider value={{ focus, hold: setHeld, cfg }}>
        <div ref={box} aria-hidden="true" onMouseLeave={() => setHeld(null)}>
          <BarChart
            data={data}
            keys={["net", "debt"]}
            indexBy="t"
            tones={{ net: "ink", debt: "dim" }}
            height={cfg.height}
            margin={{ wide: { top: 46, right: 8, bottom: 40, left: 112 }, phone: { top: 44, right: 4, bottom: 36, left: 96 } }}
            valueScale={{ type: "linear", min: 0, max: cfg.max }}
            // Less gap between columns than BarChart's default, so the amounts have room.
            padding={0.2}
            enableLabel={false}
            isInteractive={false}
            // The layer components are passed as they are: an inline wrapper is a new
            // component on every render, and nivo would remount every label.
            layers={["axes", "bars", Veil, Amounts, Names]}
          />
        </div>
      </Focus.Provider>
    </Frame>
  );
}
