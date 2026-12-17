---
sidebar_position: 7
hide_title: true
title: Fees
description: "Alchemix v3 charges borrower redemption, Transmuter, MYT performance, and liquidator fees, with current rates read live on each chain."
---

import PageBanner from "@site/src/components/PageBanner";
import { FeeValue, FeeRange, FeeSchedule } from "@site/src/components/FeeValue";
import RedemptionFeeCap from "@site/src/components/Explainers/figures/RedemptionFeeCap";

<PageBanner title="Fees" />

All Alchemix v3 protocol fees are on-chain parameters set by the protocol admin multisig under DAO governance. They fall into three areas: redemption-based fees for borrowers and transmuters, an early exit fee for queued assets, and performance fees on yield generation. A separate [liquidator fee](#liquidator-fee) applies only to liquidated positions.

The app also adds a [swap fee](#app-swap-fee) to swaps it routes.

| What you do | Fee | Charged on |
| --- | --- | --- |
| Deposit ETH or USDC | [MYT performance fee](#myt-performance-fee), <FeeRange metric="myt" /> | Gross yield, set per vault |
| Take a loan | [Borrower redemption fee](#borrower-redemption-fee), <FeeRange metric="redemption" /> | The amount redeemed, set per chain |
| Deposit alAssets to the Transmuter and wait the full term | [Transmuter fee](#transmuter-fee), <FeeValue metric="transmuter" /> | The MYT you claim |
| Deposit alAssets to the Transmuter and exit early | [Early exit fee](#early-exit-fee), <FeeRange metric="earlyExit" /> | The unvested share, set per chain |
| Deposit WETH into the Ecosystem vault | [Ecosystem vault fee](#ecosystem-vault-fee), 20.00% | Yield |
| Have a position liquidated | [Liquidator fee](#liquidator-fee), <FeeValue metric="liquidator" /> | Surplus collateral in a partial liquidation, debt in a full one |
| Swap through the app | [App swap fee](#app-swap-fee), 0.05% | The amount swapped |

## Current fee schedule

These values are read live from the fee parameters on each chain’s contracts.

<FeeSchedule />

:::info Governance oversight
All parameters are subject to Alchemix DAO oversight. Any updates to the fee schedule are executed on-chain and become visible within the Alchemix UI when they take effect.
:::

## Borrower redemption fee

**Current rate:** <FeeValue metric="redemption" /> on Ethereum, <FeeValue metric="redemption" chain="optimism" /> on Optimism, <FeeValue metric="redemption" chain="arbitrum" /> on Arbitrum, <FeeValue metric="redemption" chain="base" /> on Base. The rate is set per chain by governance.

When a <Term id="transmuter">Transmuter</Term> position is claimed, the redeemed amount is canceled from outstanding loans and pulled from borrower collateral in <Term id="myt">MYT</Term>. At that moment, an additional fee, a small percentage of that value, is taken from collateral and routed to the protocol fee receiver.

The fee is charged on the amount redeemed in each event, and on that amount only. The collateral that stays in your position and the debt that has not yet been redeemed carry no fee.

The same rate applies whenever <Term id="earmarked-debt">earmarked debt</Term> is settled, whatever triggers the settlement: a force-repay during a liquidation or self-liquidation, or your own repayment of earmarked debt with MYT or the underlying asset. In each case the fee is taken on the earmarked portion being settled, so the small protocol fees you see on those events are this borrower redemption fee. Repaying debt that has not been earmarked carries no fee.

### Effective cost

An Alchemix loan charges no interest. The fee is paid as the loan is repaid: if redemptions repay 1,000 alUSD of your debt on Ethereum, <FeeValue metric="redemption" asset="usdc" of="1000" /> USDC (<FeeValue metric="redemption" asset="usdc" />) is taken from your collateral.

Once the whole loan has been repaid there is nothing left to charge, so the maximum fee is the fee rate times what you borrowed.

<RedemptionFeeCap />

How quickly the fee adds up depends on the [redemption rate](../borrow/redemption-rate.md), which is how quickly redemptions repay your loan.

## Transmuter fees

### Transmuter fee

**Current rate:** <FeeValue metric="transmuter" />

A fee governance can set, applied when a Transmuter depositor claims their MYT.

### Early exit fee

**Current rate:** <FeeValue metric="earlyExit" /> on Ethereum, Optimism, and Base, <FeeValue metric="earlyExit" chain="arbitrum" /> on Arbitrum. The rate is set per chain by governance.

A fee applied to the unvested <Term id="alasset">alAssets</Term> returned when a depositor claims before maturity. The vested portion is still paid out in MYT and is not charged this fee.

Vesting is linear over the term, so the split follows the time elapsed: exit three quarters of the way through and three quarters of the deposit is paid out in MYT in full, while the fee is charged only on the remaining quarter, which is returned as alAssets. The fee keeps the system stable and discourages short-term “queue hopping.”

## MYT performance fee

**Current rate:** <FeeValue metric="myt" /> on Ethereum. See the [fee schedule](#current-fee-schedule) for every chain.

Each Mix-Yield Token (MYT) vault skims a share of the gross yield generated by its underlying strategies before crediting the remainder to the MYT price. The fee is taken from yield only, so a vault that earns nothing charges nothing. After a loss, the recovery counts as yield. This fee funds strategy maintenance and ongoing protocol development. The rate is set per vault.

## Ecosystem vault fee

**Current rate:** 20.00% of yield

The Alchemix Ecosystem Vault is a curated vault that deploys deposited WETH across a mix of Alchemix v3 yield sources (liquidity pools, Mix-Yield Tokens, and Fixed-Yield Transmuter positions) to earn a blended yield. It takes a share of that yield before crediting the remainder to depositors. It currently runs as a single WETH vault on Ethereum.

## Liquidator fee

**Current rate:** <FeeValue metric="liquidator" />

Whoever liquidates an unhealthy position is paid a fee for doing so. In a partial liquidation the fee is a percentage of the position’s surplus collateral, meaning the collateral value above the debt, and it comes out of the position together with the collateral seized. In a full liquidation the fee is the same percentage of the position’s debt and is paid from a separate fee vault, so nothing beyond the seized collateral is taken from the position.

A self-liquidation pays no liquidator fee. A liquidation that ends once the position’s earmarked debt is repaid costs only the borrower redemption fee on that amount. See [Liquidations](../borrow/liquidations.md#how-a-liquidation-runs) for when each case applies.

## App swap fee

**Current rate:** 0.05% of the amount swapped

The Alchemix app adds this fee to every swap it routes for you: on the Trade → Swap page, in Borrow & Swap, in Swap & Deposit on the Fixed Yield page, and in Flash Repay. The app’s quote includes it. It is charged by the app, not by the protocol contracts.

## Learn more

- [Redemption Rate](../borrow/redemption-rate.md)
- [Transmuter](../earn/transmuter.md)
- [Mix-Yield Token](../earn/mix-yield-token.md)
