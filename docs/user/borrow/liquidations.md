---
sidebar_position: 8
hide_title: true
title: Liquidations
description: "How a loss in MYT value pushes a position past 95% LTV, and how liquidation repays debt from collateral."
---

import PageBanner from "@site/src/components/PageBanner";
import { FeeValue, FeeRange } from "@site/src/components/FeeValue";

<PageBanner title="Liquidations" />

Liquidations in Alchemix v3 are a system-wide safety valve that activates only when the <Term id="myt">Mix-Yield Token</Term> loses backing. Because loans and collateral are like-kind, with ETH backing alETH and USDC backing alUSD, a move in the price of ETH or USDC does **not** force positions to close.

## What can trigger liquidation

Only a fall in the value the MYT reports, such as an exploit, a strategy reporting negative returns, or an oracle-priced strategy (a liquid staking token, for example) trading below its underlying, can push your LTV to the fixed 95% liquidation threshold.

| Event | Liquidates? | Why |
| --- | --- | --- |
| ETH or USDC price volatility | No | Debt and collateral move together. |
| alAsset drifting below peg on DEXs | No | Protocol still values alAssets at face value for repayment. |
| Hitting the 90% LTV borrowing cap | No | Borrowing stops, the position stays open and keeps earning yield. |
| Strategy loss, exploit, or severe slippage inside MYT | Yes | The MYT share price falls, raising every position’s LTV. |
| Position exceeds liquidation threshold (95% LTV) | Yes | Debt divided by collateral, valued at the MYT share price, reaches the 95% bound. Anyone can then liquidate the position. |

## Reading the health bar

The colored bar in the vault UI shows your position. Keep your current LTV well below the liquidation marker. If MYT ever records a loss, your LTV moves right, toward the Liq marker.

## How a liquidation runs

A liquidation runs in two steps.

1. **Earmarked debt repayment:** Any <Term id="earmarked-debt">earmarked debt</Term> on the position is repaid 1:1 from its own collateral, and the only cost is the [borrower redemption fee](../protocol/fees.md#borrower-redemption-fee) on that amount, currently <FeeRange metric="redemption" /> (set per chain). That collateral was already due to leave the position through redemptions. If the repayment brings the position back under the 95% threshold, the process stops here. The rest of the collateral stays in the position and keeps earning, and redemptions continue to pay down the remaining debt.
2. **Liquidation:** If the position has no earmarked debt, or is still over the threshold after step 1, enough additional collateral is taken to bring it back to the target ratio, at or below the 90% maximum. That collateral clears the same amount of debt at 1:1, and the liquidator fee is taken on top. The rest of your position is untouched.

If a position’s debt is at or above its collateral value, or the whole <Term id="alchemist">Alchemist</Term> has fallen below its global minimum collateralization, the position is liquidated in full. Collateral taken in a liquidation is sent to the <Term id="transmuter">Transmuter</Term>, where it backs redemptions, while the liquidator receives only the [fee](../protocol/fees.md#liquidator-fee), currently <FeeValue metric="liquidator" />.

| Liquidator fee | Partial liquidation | Full liquidation |
| --- | --- | --- |
| Charged on | The position’s surplus collateral, the value above the debt | The debt |
| Paid by | The position, on top of the collateral that clears debt | A separate fee vault that the DAO or anyone can fund, as with any fee the position cannot safely cover itself |

Day-to-day most users will never see a liquidation. If MYT vaults experience a loss, these mechanisms apply losses in a transparent and proportional way.

### Liquidation example

If the MYT loses value while you have a loan, a liquidation can repay part of your debt from your deposit. In this example the MYT loses 18%, and 400 alUSD of the position’s debt is already earmarked for redemption.

<LiquidationSteps />

## Lowering your risk

You can clear earmarked debt yourself at any time. A repayment with MYT or the underlying asset on the [Repay tab](./repay.md) settles earmarked debt first and lowers your LTV. Any wallet can repay a position, so someone else can also repay on your behalf.

Review the MYT strategy breakdown and risk categories before choosing your LTV. The DAO sets a maximum percentage of the MYT that may be allocated to Aggressive and Moderate risk categories, which gives you a starting point for choosing an LTV below the liquidation threshold.

## Learn more

- [Risk Considerations](../trust/risks.md)
- [Mix-Yield Token](../earn/mix-yield-token.md)
