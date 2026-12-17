import React, { useState } from "react";
import Frame from "../Frame";
import Slider from "../Slider";
import TokenLogo from "../TokenLogo";
import useChainParams from "../useChainParams";
import { say, formatValue } from "../hooks";
import styles from "./TransmuterClaim.module.css";

/**
 * Transmuter, "Early exit example": a slider for the claim day, and the split
 * between the vested and unvested parts.
 *
 *   <TransmuterClaim amount={10000} term={90} />
 *
 * Math follows Transmuter.claimRedemption:
 *   unvested = amount x daysLeft / term
 *   vested   = amount - unvested        -> paid as MYT worth that much, minus transmutationFee
 *   exit fee = unvested x exitFee       -> sent to the fee receiver, not burned
 *   returned = unvested - exit fee      -> back to you as alUSD
 * Each part is rounded to a whole alUSD so the parts add up. The exit fee is
 * read live from the Optimism alUSD Transmuter (the live market with a 90-day
 * term).
 */

const n0 = { maximumFractionDigits: 0 };
const fmt = (v) => formatValue(v, { format: n0 });

function claimAt(amount, term, day, exitFee, transmutationFee) {
  const left = Math.max(0, term - day);
  const exactUnvested = (amount * left) / term;
  const unvested = Math.round(exactUnvested);
  const vested = amount - unvested;
  const fee = Math.round(exactUnvested * exitFee);
  const mytFee = Math.round(vested * transmutationFee);
  return { day, vested, unvested, fee, returned: unvested - fee, myt: vested - mytFee };
}

export default function TransmuterClaim({
  label = "What a Transmuter claim pays at any point in the term",
  amount = 10000,
  term = 90,
  asset = "alUSD",
  underlying = "USDC",
  myt = "mixUSDC",
  chain = "optimism",
  market = "usdc",
}) {
  const p = useChainParams(chain, market);
  const exitFee = p?.exitFee ?? 0.01;
  const transmutationFee = p?.transmutationFee ?? 0;
  const feePct = formatValue(exitFee, { format: { style: "percent", maximumFractionDigits: 2 } });

  const [day, setDay] = useState(Math.round(term / 2));
  const c = claimAt(amount, term, day, exitFee, transmutationFee);
  const vestedShare = c.vested / amount;

  const describe = (x) =>
    x.unvested === 0
      ? `Claim on day ${x.day}, at maturity: MYT worth ${fmt(x.myt)} ${underlying} paid out, nothing returned, no exit fee`
      : `Claim on day ${x.day}: MYT worth ${fmt(x.myt)} ${underlying} paid out, ${fmt(x.returned)} ${asset} returned and a ${fmt(x.fee)} ${asset} early exit fee`;

  const srSummary =
    say(
      `Example: ${fmt(amount)} ${asset} deposited for a ${term}-day term`,
      "It vests in a straight line",
      describe(c),
      `Exit fee ${feePct}`,
    ) + ".";

  return (
    <Frame
      label={label}
      srSummary={srSummary}
      facts={[
        { label: "You deposit", text: `${fmt(amount)} ${asset}`, token: asset },
        { label: "Transmuter term", text: `${term} days` },
        { label: "You claim on", text: day === term ? `Day ${day}, maturity` : `Day ${day}` },
      ]}
    >
      <Slider
        label="Drag to change the day you claim"
        value={day}
        min={0}
        max={term}
        onChange={setDay}
        display=""
        valueText={() => describe(c)}
        ticks={[
          { at: 0, label: "Deposit" },
          { at: term, label: "Maturity" },
        ]}
      />

      <div className={styles.bar} aria-hidden="true">
        <div className={styles.vestedPart} style={{ flexGrow: vestedShare }} />
        <div className={styles.unvestedPart} style={{ flexGrow: 1 - vestedShare }} />
      </div>
      {/* Each half of the bar, and what it turns into. The outcome sits with its half, so
          there is no separate row of numbers and no sentence repeating them. */}
      <div className={styles.outcomes} aria-hidden="true">
        <div className={styles.outcome}>
          <p className={styles.outcomeKey}>
            <i className={styles.keyVested} /> Vested so far: {fmt(c.vested)} {asset}
          </p>
          <p className={styles.outcomeText}>
            {c.vested === 0 ? (
              "Nothing is paid out yet."
            ) : (
              <>
                You receive MYT worth{" "}
                <span className={styles.amount}>
                  <TokenLogo token={myt} size={18} /> <strong>{fmt(c.myt)} {underlying}</strong>
                </span>
                .
              </>
            )}
          </p>
        </div>
        <div className={styles.outcome}>
          <p className={styles.outcomeKey}>
            <i className={styles.keyUnvested} /> Not yet vested: {fmt(c.unvested)} {asset}
          </p>
          <p className={styles.outcomeText}>
            {c.unvested === 0 ? (
              "Nothing is returned, and there is no early exit fee."
            ) : (
              <>
                Returned to you as{" "}
                <span className={styles.amount}>
                  <TokenLogo token={asset} size={18} /> <strong>{fmt(c.returned)} {asset}</strong>
                </span>
                , after the {feePct} early exit fee ({fmt(c.fee)} {asset}).
              </>
            )}
          </p>
        </div>
      </div>
    </Frame>
  );
}
