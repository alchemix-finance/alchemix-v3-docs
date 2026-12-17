// Redemption Rate, Cover: the cover balance running down, with the rate the
// vault shows under each half.
//
// Order of operations, AlchemistV3._earmark:
// 1. Any rise in the Transmuter's MYT balance since the last earmark is added
//    to _pendingCoverShares (repays of unearmarked debt, liquidations,
//    self-liquidations; earmarked repays bypass it via
//    _syncEarmarkedTransmuterTransfer).
// 2. The amount maturing in this window (queryGraph) is taken from cover
//    first; only what remains is earmarked from borrower debt.
// The app shows a live rate of 0% while cover lasts, with the future rate
// beside it.
//
// Example: 200 MYT of cover, 100 MYT of redemptions maturing each week, an 8%
// future rate. The cover runs out at the end of week 2.
import React from "react";
import Frame from "../Frame";
import TimeChart from "../TimeChart";
import styles from "./CoverFlow.module.css";

const WEEKLY = 100;
const COVER_START = 200;
const FUTURE = "8%";
const WEEKS = 4;
const EMPTY_AT = COVER_START / WEEKLY; // week 2

const COVER = Array.from({ length: WEEKS + 1 }, (_, w) => ({ x: w, y: Math.max(0, COVER_START - WEEKLY * w) }));
const FLOOR = COVER.map((p) => ({ x: p.x, y: 0 }));

const PHASES = [
  { title: "Settled from cover", line: "Rate shown 0%" },
  { title: "Earmarked from borrowers", line: `Rate shown ${FUTURE}` },
];

const SR =
  `Example: ${COVER_START} MYT of cover, ${WEEKLY} MYT of redemptions maturing each week, a future rate of ${FUTURE}. ` +
  `For the first ${EMPTY_AT} weeks matured redemptions are settled from cover and the vault shows 0%. ` +
  `After the cover is used up they are earmarked from borrowers and the vault shows ${FUTURE}.`;

// The chart's left margin, so the two lists line up with the two halves of the plot.
const LEFT = { wide: 64, phone: 56 };

export default function CoverFlow() {
  return (
    <Frame label="Cover settles matured redemptions first" srSummary={SR} eyebrow="Example">
      <div aria-hidden="true">
        <TimeChart
          bare
          label="Cover settles matured redemptions first"
          series={[
            { id: "floor", label: "0", data: FLOOR, style: "muted" },
            { id: "cover", label: "Cover", data: COVER, style: "solid" },
          ]}
          band={{ upper: "cover", lower: "floor", fill: "stipple" }}
          legend={false}
          scrub={false}
          curve="linear"
          xDomain={[0, WEEKS]}
          xTicks={[]}
          yTicks={[0, COVER_START]}
          yDomain={[-8, COVER_START * 1.08]}
          yFormat={(v) => (v === 0 ? "0" : `${v} MYT`)}
          markers={[{ x: EMPTY_AT, label: "" }]}
          margin={{
            wide: { top: 12, right: 16, bottom: 8, left: LEFT.wide },
            phone: { top: 10, right: 10, bottom: 8, left: LEFT.phone },
          }}
          height={{ wide: 170, phone: 150 }}
        />
        <div className={styles.phases} style={{ "--left-wide": `${LEFT.wide}px`, "--left-phone": `${LEFT.phone}px` }}>
          {PHASES.map((ph) => (
            <div key={ph.title} className={styles.phase}>
              <p className={styles.name}>{ph.title}</p>
              <p className={styles.line}>{ph.line}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
