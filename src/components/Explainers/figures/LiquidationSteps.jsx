// Liquidations, "Liquidation example": the health bar drawn to scale, playing
// through four numbered steps. The bar's length is the deposit, so it shortens
// as collateral leaves.
//
// The math follows AlchemistV3:
//   Step 1  _liquidate -> _forceRepay: earmarked debt repaid 1:1 from the
//           position's collateral, plus the protocol fee on that amount.
//   Step 2  _doLiquidation -> calculateLiquidation: fee = liquidatorFee x
//           surplus; debtToBurn = (m x debt - (collateral - fee)) / (m - 1),
//           m = liquidationTargetCollateralization, so the position lands on
//           the target ratio (90% LTV). Seized collateral net of the fee goes
//           to the Transmuter, the fee to the liquidator.
// Fees and LTV bounds come from useChainParams (Ethereum alUSD market).
import React, { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import Frame from "../Frame";
import usePlay from "../usePlay";
import useChainParams from "../useChainParams";
import { formatValue, EASE } from "../hooks";
import styles from "./LiquidationSteps.module.css";

// Example position in USDC. An 18% loss puts it clearly past 95%, and 400
// alUSD earmarked is not enough for step 1 alone, so both steps show. 400 also
// keeps the rounded figures consistent: deposit minus debt steps 200, 199,
// 196, and the two fees are 1.00 and 2.99.
const EXAMPLE = { collateral: 10000, debt: 8000, loss: 0.18, earmarked: 400 };

// Time on each step, the same as the redemption rate formula.
const STEP_MS = 8000;

const whole = { maximumFractionDigits: 0 };
const cents = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
const PCT1 = { style: "percent", maximumFractionDigits: 1 };
const usd = (v, f = whole) => formatValue(v, { format: f });
const pct = (v) => `${Number(v.toFixed(1))}%`;

function run({ collateral, debt, loss, earmarked, protocolFee, liquidatorFee, target }) {
  const c1 = collateral * (1 - loss);
  const credit = Math.min(earmarked, debt);
  const redemptionFee = credit * protocolFee;
  const c2 = c1 - credit - redemptionFee;
  const d2 = debt - credit;
  const fee = (c2 - d2) * liquidatorFee;
  const burn = (target * d2 - (c2 - fee)) / (target - 1);
  return {
    stages: [
      { c: collateral, d: debt, e: credit },
      { c: c1, d: debt, e: credit },
      { c: c2, d: d2, e: 0 },
      { c: c2 - fee - burn, d: d2 - burn, e: 0 },
    ],
    credit,
    redemptionFee,
    burn,
    fee,
  };
}

export default function LiquidationSteps() {
  const p = useChainParams("ethereum", "usdc");
  const liqAt = Math.round(p.liqLtv * 10000) / 100;
  const maxAt = Math.round(p.maxLtv * 10000) / 100;

  const r = useMemo(
    () =>
      run({
        ...EXAMPLE,
        protocolFee: p.protocolFee,
        liquidatorFee: p.liquidatorFee,
        target: p.liquidationTargetCollateralization,
      }),
    [p.protocolFee, p.liquidatorFee, p.liquidationTargetCollateralization],
  );

  const [s0, s1, s2] = r.stages;
  const feePct = formatValue(p.liquidatorFee, { format: { style: "percent", maximumFractionDigits: 2 } });
  // The two steps of the liquidation carry the names the page gives them.
  const steps = [
    { name: "Before", what: `The position is at ${pct((s0.d / s0.c) * 100)} LTV.` },
    { name: `MYT loses ${EXAMPLE.loss * 100}%`, what: `The deposit shrinks and the debt stays, so the LTV passes ${pct(liqAt)}.` },
    {
      name: "Earmarked debt repayment",
      what: `The ${usd(r.credit)} alUSD of earmarked debt is repaid from the deposit, plus a ${usd(r.redemptionFee, cents)} USDC borrower redemption fee. The LTV is still over ${pct(liqAt)}.`,
    },
    {
      name: "Liquidation",
      what: `${usd(r.burn)} USDC of collateral clears ${usd(r.burn)} alUSD of debt and goes to the Transmuter, which brings the LTV to ${pct(maxAt)}. The liquidator fee is ${usd(r.fee, cents)} USDC, ${feePct} of the ${usd(s2.c - s2.d)} USDC above the debt.`,
    },
  ];

  const box = useRef(null);
  const play = usePlay(box, { frames: steps.length, stepMs: STEP_MS, loop: true });
  const [held, setHeld] = useState(null);
  const on = held ?? play.frame;
  const s = r.stages[on];

  const kept = (x) => x.c - x.d;
  const cost = r.redemptionFee + r.fee;
  const summary = steps
    .map((st, i) => {
      const x = r.stages[i];
      return `${st.name}: deposit ${usd(x.c)} USDC, debt ${usd(x.d)} alUSD, earmarked debt ${usd(x.e)} alUSD, LTV ${pct((x.d / x.c) * 100)}, deposit minus debt ${usd(kept(x))} USDC.`;
    })
    .join(" ");

  return (
    <>
      <Frame
        label="A liquidation, step by step"
        srSummary={summary}
        facts={[
          { label: "Deposit", value: s.c, format: whole, suffix: " USDC", token: "USDC" },
          { label: "Debt", value: s.d, format: whole, suffix: " alUSD", token: "alUSD" },
          { label: "Earmarked debt", value: s.e, format: whole, suffix: " alUSD", token: "alUSD" },
          { label: "Deposit minus debt", value: kept(s), format: whole, suffix: " USDC" },
        ]}
      >
        {/* --c: the deposit as a share of the deposit at the start (the bar's
            length). --p: the LTV (how much of the bar the debt fills). */}
        <motion.div
          ref={box}
          className={styles.stage}
          aria-hidden="true"
          initial={false}
          animate={{ "--c": s.c / EXAMPLE.collateral, "--p": s.d / s.c }}
          transition={play.reduced ? { duration: 0 } : { duration: 0.9, ease: EASE }}
        >
          <div className={styles.pos}>
            <div className={styles.value}>
              <span className={styles.valueName}>LTV</span>
              <NumberFlow className={styles.valueNum} value={s.d / s.c} format={PCT1} isolate willChange />
            </div>
            <div className={styles.bar}>
              <div className={styles.debt} />
            </div>
            <i className={`${styles.mark} ${styles.max}`} style={{ "--at": p.maxLtv }} />
            <i className={`${styles.mark} ${styles.liq}`} style={{ "--at": p.liqLtv }} />
          </div>
        </motion.div>
        <ul className={styles.key} aria-hidden="true">
          <li>
            <i className={`${styles.dot} ${styles.dotDeposit}`} /> Deposit
          </li>
          <li>
            <i className={`${styles.dot} ${styles.dotDebt}`} /> Debt
          </li>
          <li className={styles.keyPush}>
            <i className={`${styles.tick} ${styles.max}`} /> Max LTV <strong>{pct(maxAt)}</strong>
          </li>
          <li>
            <i className={`${styles.tick} ${styles.liq}`} /> Liquidation LTV <strong>{pct(liqAt)}</strong>
          </li>
        </ul>
        <ol className={styles.steps}>
          {steps.map((st, i) => {
            const hold = () => setHeld(i);
            const release = () => setHeld(null);
            return (
              <li key={st.name} className={on === i ? styles.stepOn : ""}>
                <button type="button" className={styles.stepButton} aria-current={on === i ? "step" : undefined} onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release} onClick={hold}>
                  <strong>{st.name}:</strong> {st.what}
                </button>
              </li>
            );
          })}
        </ol>
      </Frame>
      {/* The outcome follows the figure, as page text. */}
      <p>
        The loss in the MYT takes {usd(kept(s0) - kept(s1))} USDC from this position. The liquidation takes a further{" "}
        {usd(cost, cents)} USDC in fees.
      </p>
    </>
  );
}
