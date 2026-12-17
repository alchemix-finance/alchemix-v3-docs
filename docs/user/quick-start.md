---
hide_title: true
title: Quick Start
description: "A first loan in three steps: deposit ETH or USDC, borrow at 20% LTV, and let redemptions pay it down."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Quick Start" />

Make a small deposit, borrow a modest amount, and let redemptions reduce your balance over time.

If you already know what you’re looking for, jump straight to the relevant tutorial:

[Earn yield with Mixed Yield →](./earn/mixed-yield.md)

[Buy alAssets below peg for fixed returns →](./earn/fixed-yield.md)

## Prerequisites

- Connect a wallet on the target chain and keep a small balance of the native gas token.
- Hold ETH or USDC for your deposit.

## Step 1: Deposit to the MYT

<Screenshot src="/img/quick-start-01.png" alt="Borrow page listing the available vaults" marks={[{ x: 41.5, y: 2.0, w: 4.7, h: 5.7, label: "Borrow" }, { x: 17.2, y: 50.3, w: 65.6, h: 24.7, label: "a Mix vault" }]} />

Open **Borrow**, choose a Mix vault for ETH or USDC on your chain, and deposit. The vault mints <Term id="myt">MYT</Term> at a rate equivalent to your underlying assets. Each MYT represents a growing claim on the underlying as strategies earn.

## Step 2: Borrow at 20% LTV

<Screenshot src="/img/quick-start-02.png" alt="Deposit/Borrow tab with a 1 WETH deposit and a 0.20 alETH borrow entered, a 20% LTV" marks={[{ x: 35.2, y: 68.1, w: 12.4, h: 5.6, label: "the borrow amount" }, { x: 23.2, y: 76.2, w: 24.4, h: 4.2, label: "Deposit & Borrow" }]} />

On the same vault page stay on **Deposit/Borrow**. Enter a borrow near 20% <Term id="ltv">LTV</Term>, then mint [alETH or alUSD](./protocol/alassets.md), respectively (alUSDb on Base). (The protocol allows up to **90%** LTV; this guide uses ~20% as a conservative starting point.)

:::warning Before you confirm

- **Strategy mix** – open the vault’s Info panel to see the strategies the MYT is deployed in, with each one’s risk level and allocation.
- **Health bar** – note the Liquidation LTV marker. Keep a wide buffer to reduce the need for active position management.

:::

If you need spendable funds, swap the <Term id="alasset">alAsset</Term> to ETH or USDC, or choose ETH or USDC as the borrow asset and the app swaps it for you in the same flow.

:::tip Check the alAsset market price first
alAssets can trade slightly below 1:1 on the open market. If alETH trades at 0.99 ETH, selling 0.20 alETH yields ~0.198 ETH, which is a ~0.002 ETH upfront cost relative to your 0.20 alETH of recorded debt. The Trade → Swap page shows the current price and estimated proceeds before you confirm.
:::

Each redemption charges a small borrower fee on the amount redeemed, and on that amount only. See [Fees](./protocol/fees.md).

## Step 3: Let it run

A vault’s **Visualizer** tab projects your position over the term: your **Deposit** (collateral, earning yield), your **Debt** (paid down by scheduled redemptions), and your **Net Value**. It runs on your own position and the <Term id="transmuter">Transmuter</Term>’s real near-term redemption schedule, and adds an **External APY** input for modeling the loan earning yield outside Alchemix. With External APY above zero, its default, Net Value counts those returns as well.

### Example: one year at 20% LTV

Scheduled redemptions pay your debt down out of your deposit, while the deposit keeps earning underneath.

<LoanProjection example="quickStart" />

## Learn more

- [Take a Loan](./borrow/take-a-loan.md)
- [Redemption Rate](./borrow/redemption-rate.md)
- [Repay Your Loan](./borrow/repay.md)
- [Liquidations](./borrow/liquidations.md)
