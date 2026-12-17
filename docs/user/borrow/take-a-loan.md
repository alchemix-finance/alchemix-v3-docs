---
sidebar_position: 2
hide_title: true
title: Take a Loan
description: "How to borrow alUSD or alETH against an MYT deposit, up to 90% LTV, and read the vault page."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Take a Loan" />

<GuideStart videoId="AGpP3SAmKLc" videoTitle="Take A Loan" />

After depositing into a <Term id="myt">Mix-Yield Token</Term>, you can borrow <Term id="alasset">alAssets</Term> against your position. The vault keeps your collateral earning yield and lets you mint synthetic assets (alETH against ETH, alUSD against USDC) worth up to 90% of your collateral’s face value.

For the loan’s limits, interest rate, and repayment sources, see [Key information on Self-Repaying Loans](./self-repaying-loans.md#key-information).

## Prerequisites

- Connect your wallet and switch to the chain that holds your MYT deposit.
- Confirm you have ETH for gas on that chain.
- If you don’t have an MYT deposit yet, complete the [Mixed Yield tutorial](../earn/mixed-yield.md) first.

## Step 1: Open the vault

<Screenshot src="/img/borrowing-in-alchemix-01.png" alt="Borrow page listing the Mix ETH vaults" marks={[{ x: 39.6, y: 2.0, w: 5.8, h: 5.7, label: "Borrow" }, { x: 9.9, y: 50.3, w: 80.1, h: 24.7, label: "the vault" }]} />

Click **Borrow** in the top navigation, then click the vault you want to borrow against.

## Step 2: Select the Borrow tab

Open the **Borrow** tab on the vault page. If you don’t already have a position in this vault, you can use the **Deposit/Borrow** tab to deposit and borrow in one transaction.

## Step 3: Review position stats

<Screenshot src="/img/borrowing-in-alchemix-02.png" alt="Position stats at the top of the vault page, with the health bar below them" />

The top of the detail page shows your current position: APR, Deposit, Debt, Health Factor, Earmarked, <Term id="redemption-rate">Redemption Rate</Term>, Borrowable, and <Term id="ltv">LTV</Term>. The health bar shows your position relative to the MAX LTV and liquidation LTV markers.

## Step 4: Enter a borrow amount

Type the alAsset amount you want to borrow, or click **MAX** to borrow the maximum within the current LTV limit. The token dropdown also offers the underlying asset (USDC, or ETH and WETH). Pick it and the app swaps the minted alAsset for it in the same flow, with the button reading **Borrow & Swap**. Your debt is still recorded in the alAsset.

### Example

<BorrowExplorer />

:::warning Liquidation risk
A move in the price of ETH or USDC does not liquidate an Alchemix loan. Liquidation risk comes from a yield strategy losing value, which can reduce your collateral below the liquidation threshold (95% LTV). Keeping LTV low reduces your exposure.
:::

## Step 5: Confirm

Approve the transaction in your wallet. Once it completes, the position stats update to reflect your new debt.

## Step 6: Track your position

The position is visible on the vault detail page and from your Dashboard. Use the alAsset however you like. Swap it for stablecoins, provide liquidity, or loop it back into the vault for further leverage from the Yield Looping tab on the vault page.

## Reading the vault page

The right-hand panel has six tabs:

- **Info** – the strategies the MYT is currently deployed in, with each one’s risk level, APR, and allocation, and a 30-day APR chart. View all strategies lists every strategy the vault can use, including those holding nothing right now.
- **Visualizer** – a projection of your position over time, built from your live position and the <Term id="transmuter">Transmuter</Term>’s schedule. The [Quick Start](../quick-start.md#step-3-let-it-run) explains how to read it.
- **Earmarking** – the annualized rate at which debt has been earmarked over the last 30 days.
- **Redemptions** – Schedule shows the redemptions maturing over the next three months. Realized shows the rate at which debt was actually redeemed over the last 30 days.
- **History** – the activity on your position, with yield earned, the amount redeemed, and the realized APR, and a CSV export. Recent transactions can take up to 24 hours to appear.
- **Contracts** – the addresses of the <Term id="alchemist">Alchemist</Term>, the MYT, the alAsset, the Transmuter, and each strategy, plus your position ID.

The left-hand tabs hold the actions: Deposit/Borrow, Borrow, Withdraw, Repay, Liquidate, and Yield Looping. Liquidate is a self-liquidation. It repays your debt from your own collateral and returns the remainder to you in one transaction. The same tab offers [Flash Close Position](./flash-repay.md#flash-repay-or-self-liquidation), which closes the position with alAssets bought at the market price.

## What repays the debt

Your collateral continues to earn yield in your vault. The DAO sets a period length for redemptions. When a Transmuter user claims a redemption, a slice of borrowers' MYT collateral is transferred to the Transmuter to fund it, and the same amount of debt is canceled in the process. Given enough time and redemptions, this will eventually clear a vault user’s entire debt.

## Learn more

- [Repay Your Loan](./repay.md)
- [Liquidations](./liquidations.md)
- [Redemption Rate](./redemption-rate.md)
