---
sidebar_position: 4
hide_title: true
title: Redemption Rate
description: "How the redemption rate is calculated from the Transmuter balance, transmutation time, and total system debt."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Redemption Rate" />

Redemptions pull <Term id="myt">MYT</Term> collateral from positions with earmarked debt, send it to the <Term id="transmuter">Transmuter</Term>, and cancel the same amount of debt.

- **Redemption rate** – how fast the system deleverages your position.
- **Temporal leverage** – the bonus yield you earn while waiting for an earmarked redemption to settle.

Because debt and collateral are like kind, deleveraging does not lose the user any money (besides the redemption fee). This is different than many systems that charge interest rates that can at times be higher than the yield you are earning.

## How it works

The redemption rate tells borrowers what share of total system debt redemptions will repay in one year through the Transmuter. A higher rate means loans clear more quickly.

### Redemption rate example

If you borrow alETH, the redemption rate tells you how quickly redemptions will repay your loan. This example calculates it with a Transmutation Time of three months (0.25 years). Actual Transmutation Times are governance-set and vary by asset and chain.

<Formula
  label="A worked example of the redemption rate"
  rows={[
    { a: "Transmuter Balance", aValue: "1,000 alETH", op: "÷", b: "Transmutation Time", bValue: "0.25 years", is: "Annual Redemptions", isValue: "4,000 alETH/year" },
    { a: "Annual Redemptions", aValue: "4,000 alETH/year", op: "÷", b: "Total System Debt", bValue: "1,500 alETH", is: "Redemption Rate", isValue: "~267%", result: true },
  ]}
  steps={[
    { show: ["0.a", "0.b"], text: <><strong>The inputs:</strong> The formula takes the current <strong>Transmuter Balance</strong> and the <strong>Transmutation Time</strong> (how long it takes for one batch of assets to be exchanged).</> },
    { show: ["0.b"], text: <><strong>The frequency:</strong> Count how many times the Transmuter can cycle its balance in a single year (e.g., a 0.25-year duration means 4 cycles per year).</> },
    { show: ["0.a", "0.b", "0.is", "1.a"], text: <><strong>The volume:</strong> Multiplying the balance by the redemption frequency gives the <strong>Annual Redemptions</strong>, the total value the system is on track to repay over the next 12 months.</> },
    { show: ["1.a", "1.b", "1.is"], text: <><strong>The rate:</strong> Finally, that projected volume is compared against the <strong>Total System Debt</strong> to determine the percentage rate.</> },
  ]}
/>

At that rate, the scheduled redemptions would repay roughly 2.67 times the current debt over a twelve-month horizon, meaning the average loan would clear well before a year has passed, assuming queue size, Transmutation Time, and debt levels remain unchanged.

The app also reads the Transmuter’s real schedule: it takes the redemptions maturing over the next seven days, annualizes them, and divides by total debt. The formula above is the same calculation in steady state.

## What drives this number

| On-chain variable  | Effect on the rate           | Rationale                                                                                                                                          |
| ------------------ | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Queued alAssets    | ↑ Larger queue → higher rate | More alUSD or alETH waiting in the Transmuter funds more repayments. Arbitrage deposits enlarge this queue when the market price drifts below peg. |
| Total system debt  | ↓ More debt → lower rate     | A bigger denominator dilutes the impact of a fixed queue.                                                                                          |
| Transmutation time | ↑ Shorter term → higher rate | Each unit of queued alAsset cycles more often over a year.                                                                                         |

## Cover

MYT reaches the Transmuter outside of redemptions as well: when a borrower repays debt that has not been earmarked using MYT or the underlying asset, and when collateral is used to clear debt in a liquidation or self-liquidation. The <Term id="alchemist">Alchemist</Term> counts that balance as cover. Each time it earmarks, it settles matured redemptions from cover first and only earmarks borrower debt for whatever remains.

While cover is absorbing every matured redemption, the vault page shows a live rate of 0% with the rate that applies afterwards marked as future, along with an estimate of how long the cover will last.

## Temporal leverage

Earmarking in Alchemix v3 differs from typical redemption systems. In many protocols, once debt is queued for repayment the matching collateral is sold immediately and stops earning. In v3, the system only flags (earmarks) the portion of collateral needed, but leaves it earning until the Transmuter position is actually claimed. The transfer out of the vault happens at that claim, which the position holder can trigger for the vested portion at any time, including well after maturity.

Throughout that waiting period your full deposit continues to earn yield, giving you an extra return called “temporal leverage”. The longer the gap between earmark and settlement, the more additional yield you collect before the earmarked amount finally goes toward your debt.

## Learn more

- [Transmuter](../earn/transmuter.md) – How earmarking and redemption batches work.
- [Self-Repaying Loans](./self-repaying-loans.md)
- [Live charts](https://alchemix.fi/vaults) – View past and present data directly in the app.
