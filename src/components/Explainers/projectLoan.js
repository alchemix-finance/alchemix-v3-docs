/**
 * One loan, projected period by period, for the loan chart (LoanProjection).
 * Quick Start keeps its own model.js, which mirrors the app's calculations.ts.
 *
 * Each period, in this order:
 *   1. collateral grows by vault yield:      collateral += collateral x apy / periodsPerYear
 *   2. redemptions settle part of the debt:  redeemed = debt x redemptionRate / periodsPerYear
 *   3. debt falls by what was redeemed:      debt -= redeemed
 *   4. collateral pays for it, plus the borrower redemption fee:
 *                                            collateral -= redeemed x (1 + protocolFee)
 *
 * Yield only ever adds to collateral. Debt falls only through redemptions.
 * (In v3, debt falls through redemptions or a manual repay, never through yield.)
 *
 *   projectLoan({ collateral: 10, debt: 5, apy: 0.04, redemptionRate: 0.2, protocolFee: 0.0025, periodsPerYear: 12, periods: 24 })
 *
 * Returns periods + 1 rows (row 0 is the start):
 *   { period, collateral, debt, netValue, ltv, redeemed, fee, yieldEarned }
 * where redeemed, fee and yieldEarned are for that period (0 on row 0), and
 * ltv is a fraction (0.5 = 50%).
 */
export default function projectLoan({
  collateral,
  debt,
  apy = 0,
  redemptionRate = 0,
  protocolFee = 0,
  periodsPerYear = 12,
  periods = 12,
}) {
  let c = collateral;
  let d = debt;
  const row = (period, redeemed, fee, yieldEarned) => ({
    period,
    collateral: c,
    debt: d,
    netValue: c - d,
    ltv: c > 0 ? d / c : 0,
    redeemed,
    fee,
    yieldEarned,
  });
  const out = [row(0, 0, 0, 0)];
  for (let p = 1; p <= periods; p++) {
    const yieldEarned = (c * apy) / periodsPerYear;
    c += yieldEarned;
    const redeemed = Math.min(d, (d * redemptionRate) / periodsPerYear);
    const fee = redeemed * protocolFee;
    d -= redeemed;
    c -= redeemed + fee;
    out.push(row(p, redeemed, fee, yieldEarned));
  }
  return out;
}
