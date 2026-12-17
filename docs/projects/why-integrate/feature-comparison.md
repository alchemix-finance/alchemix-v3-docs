---
sidebar_position: 4
hide_title: true
title: Feature Comparison
description: "Alchemix v3 differs from money markets and CDP stablecoins on interest, fees, repayment, liquidation, LTV and fixed rates."
---

import PageBanner from "@site/src/components/PageBanner";
import { FeeValue, FeeRange } from "@site/src/components/FeeValue";

<PageBanner title="Feature Comparison" />

The table below compares Alchemix v3 against the two most common lending models, variable-rate money markets and CDP stablecoin systems, on the properties that matter to integrators and their users.

This is a comparison of *mechanisms*, not of live rates. Rates, fees, and parameters change; the structural differences below do not.

| Property | Alchemix v3 | Money markets (e.g., Aave, Compound) | CDP stablecoins |
| --- | --- | --- | --- |
| **Interest and fees** | 0% interest. Debt only moves down unless the user mints more. The [borrower redemption fee](/user/protocol/fees) is <FeeRange metric="redemption" /> of each redemption (set per chain). The MYT performance fee is <FeeRange metric="myt" /> of yield, depending on the vault. The Transmuter early exit fee is <FeeValue metric="earlyExit" /> (<FeeValue metric="earlyExit" chain="arbitrum" /> on Arbitrum). A liquidator fee of <FeeValue metric="liquidator" /> applies only to liquidated positions. | Variable, set by pool utilization. Can spike without warning. | Stability fee (variable) or one-time minting fee. |
| **Repayment** | Through redemptions or manual repayment. Transmuter redemptions retire debt from collateral as Transmuter positions mature, while the collateral keeps earning. Their pace depends on the alAssets deposited into the Transmuter. | Manual. Borrower must repay principal plus accrued interest. | Manual. Borrower must repay to unlock collateral. |
| **Liquidation trigger** | A fall in MYT value only. Like-kind borrowing means a move in the price of ETH or USDC cannot move LTV. | Price-based. Collateral price drops force liquidation. | Price-based against the collateral ratio. |
| **Maximum LTV** | Up to 90%. | Typically 50–80% depending on asset. | Varies; overcollateralization is usually mandatory well below 90%. |
| **Collateral productivity** | Collateral keeps earning inside the MYT while borrowed against. | Supplied assets earn the pool’s supply rate. | Collateral generally sits idle (some vault types excepted). |
| **Borrowable asset** | Like-kind synthetic (alETH against ETH, alUSD against USDC). | Any listed asset (cross-collateral risk). | Protocol stablecoin only. |
| **Fixed-rate instrument** | Built in. Transmuter deposits lock a 1:1 redemption at a known maturity, scaled down only if the Alchemist carries bad debt. | Not native; requires third-party protocols. | Not native. |
| **Position management burden** | Low. No interest accrual, and no liquidation from a move in the collateral asset’s price. | High. Rates and health factor need active monitoring. | Medium. Collateral ratio needs monitoring in volatile markets. |

## What this means in practice

- **For end users** – an Alchemix loan is closer to an advance on their own collateral than to a margin account. Redemptions settle it over time and yield offsets the draw. A user never wakes up to an interest bill, and a move in the price of ETH or USDC cannot trigger a liquidation.

  Liquidation follows a fall in what the MYT reports, so the residual risk sits in the strategies rather than in the market price of the collateral asset.
- **For integrators** – like-kind borrowing means positions built on Alchemix have fewer external dependencies to monitor: no utilization curves, no cross-collateral contagion.
- **For treasuries** – the Transmuter’s fixed-duration redemptions offer something neither model provides natively: a known return at a known date, backed by protocol collateral rather than counterparty credit.

## Where other models win

Alchemix is not a universal replacement. Money markets support a much wider range of collateral and let users borrow assets other than a like-kind synthetic. CDP stablecoins offer deeper liquidity in their native stablecoin.

If a user needs to borrow an arbitrary third asset against arbitrary collateral, a money market is the right tool; Alchemix is the right tool when the goal is liquidity against ETH or USDC without selling, without interest, and without liquidation driven by the collateral asset’s price.

## Learn more

- [Use Cases](./use-cases.md)
- [Self-Repaying Loans](/user/borrow/self-repaying-loans)
- [Liquidations](/user/borrow/liquidations)
