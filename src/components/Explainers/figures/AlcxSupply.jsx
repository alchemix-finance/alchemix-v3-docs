import React, { useState } from "react";
import TimeChart from "../TimeChart";
import { formatValue, say } from "../hooks";
import data from "./AlcxSupply.data.json";

/**
 * governance/onchain/alcx-token, "Emissions schedule".
 *
 * ALCX supply on Ethereum from launch (2021-02-27) to asOf: totalSupply() less
 * the balance of the burn address, read at archive blocks every 28 days
 * (AlcxSupply.data.json, with block numbers). No modeled schedule is drawn:
 * every point is a chain read.
 *
 * The burn address is subtracted because the 478,612 ALCX pre-mine was minted
 * twice at launch and the duplicate was sent there the same day. totalSupply()
 * still counts it, so the contract's own total is 478,612 higher than the
 * supply that can circulate (the page says so under the chart).
 *
 * The marker is the first block where StakingPools rewardRate() reads
 * 0.05 ALCX per block (block 19,357,757, 2024-03-03), the start of the long tail.
 * ALCX is minted when stakers claim, so the line moves in steps between reads.
 *
 * The readout shows the date and supply of the read under the pointer, and how
 * much was minted since the read nearest one year before it, both straight
 * from the data. (Counting back 13 reads is wrong when a read falls off the
 * four-week cadence: it reports 48 weeks as a year.) Refresh: node scripts/fetch-alcx-supply.mjs (read-only, rewrites the JSON).
 */

// x runs 0 (first read) to 1 (last read). Nivo's linear scale rounds its domain
// to "nice" values, which with day counts left a gap at both ends of the plot;
// 0 to 1 is already nice, so the line meets both edges.
const D0 = Date.parse(`${data.points[0].date}T00:00:00Z`);
const D1 = Date.parse(`${data.points[data.points.length - 1].date}T00:00:00Z`);
const toX = (date) => (Date.parse(`${date}T00:00:00Z`) - D0) / (D1 - D0);
const msOf = (x) => D0 + x * (D1 - D0);
const fmtDate = (x, opts = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(msOf(x)).toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });

const POINTS = data.points.map((p) => ({ ...p, x: toX(p.date) }));
const XS = POINTS.map((p) => p.x);
const FIRST = POINTS[0];
const LAST = POINTS[POINTS.length - 1];
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const TAIL_X = toX(data.tailStart.date);

// Index of the read nearest an x (the scrub already snaps to reads).
const indexAt = (x) => XS.reduce((best, v, i) => (Math.abs(v - x) < Math.abs(XS[best] - x) ? i : best), 0);
const yearStarts = [2022, 2023, 2024, 2025, 2026].map((y) => (Date.UTC(y, 0, 1) - D0) / (D1 - D0));
const yearTick = (v) => {
  if (v === FIRST.x || v === LAST.x) return fmtDate(v, { month: "short", year: "numeric" });
  return String(new Date(msOf(v)).getUTCFullYear());
};


const WHOLE = { maximumFractionDigits: 0 };
const alcx = (v) => formatValue(v, { format: WHOLE, suffix: " ALCX" });

// The read nearest one year before read i (the first read when the token is
// younger than that).
const DATES = POINTS.map((p) => msOf(p.x));
const yearBefore = (i) => {
  const target = DATES[i] - YEAR_MS;
  if (target <= DATES[0]) return 0;
  return DATES.reduce((best, d, j) => (Math.abs(d - target) < Math.abs(DATES[best] - target) ? j : best), 0);
};

// The note under "Minted in the past year" names the read it counts from.
const sinceNote = (i) => {
  if (i === 0) return "First read";
  const from = yearBefore(i);
  return from === 0 ? "Since launch" : `Since ${fmtDate(XS[from])}`;
};

export default function AlcxSupply() {
  // The x the readout shows, so the note can name the read it counts from.
  const [x, setX] = useState(LAST.x);
  const yearAgo = POINTS[yearBefore(POINTS.length - 1)];

  const srSummary = say(
    `ALCX supply on Ethereum, read from the token contract every four weeks from ${fmtDate(FIRST.x)} to ${fmtDate(LAST.x)}, leaving out the duplicate pre-mine that was burned at launch`,
    `Supply rose quickly in the first three years, from ${alcx(FIRST.supply)} at launch to ${alcx(data.tailStart.supply)} when the long tail started on ${fmtDate(TAIL_X)}, then more slowly to ${alcx(LAST.supply)}`,
    `${alcx(LAST.supply - yearAgo.supply)} were minted between ${fmtDate(yearAgo.x)} and ${fmtDate(LAST.x)}`,
  );

  return (
    <TimeChart
      label="ALCX supply since launch"
      srSummary={srSummary}
      series={[
        {
          id: "supply",
          label: "Supply",
          data: POINTS.map((p) => ({ x: p.x, y: p.supply })),
          style: "solid",
          token: "AlchemixMark",
        },
      ]}
      legend={false}
      xDomain={[FIRST.x, LAST.x]}
      xTicks={[FIRST.x, ...yearStarts, LAST.x]}
      phoneXTicks={[FIRST.x, yearStarts[1], yearStarts[3], LAST.x]}
      xTickFormat={yearTick}
      yTicks={[0, 1e6, 2e6, 3e6]}
      yDomain={[0, 3.2e6]}
      yFormat={(v) => (v === 0 ? "0" : `${v / 1e6}M`)}
      markers={[{ x: TAIL_X, label: "Long tail starts" }]}
      scrubLabel="Date"
      curve="monotoneX"
      onXChange={setX}
      readout={{
        title: (x) => fmtDate(XS[indexAt(x)]),
        columns: 2,
        phoneColumns: 1,
        items: [
          {
            label: "Supply",
            value: (x) => POINTS[indexAt(x)].supply,
            format: WHOLE,
            suffix: " ALCX",
            token: "AlchemixMark",
          },
          {
            label: "Minted in the past year",
            value: (x) => {
              const i = indexAt(x);
              return POINTS[i].supply - POINTS[yearBefore(i)].supply;
            },
            format: WHOLE,
            suffix: " ALCX",
            note: sinceNote(indexAt(x)),
          },
        ],
      }}
    />
  );
}
