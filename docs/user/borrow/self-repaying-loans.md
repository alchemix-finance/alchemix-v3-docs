---
sidebar_position: 3
hide_title: true
title: Self-Repaying Loans
description: "Borrow alAssets up to 90% LTV with no interest, while Transmuter redemptions pay the debt down from your collateral."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Self-Repaying Loans" />

A self-repaying loan lets you unlock liquidity without immediately selling your core position. Deposit ETH or USDC and the vault issues a like-kind synthetic asset, alETH or alUSD, that mirrors the price of what you deposited.

## How it works

You may mint <Term id="alasset">alAssets</Term> worth up to **90%** of your collateral’s face value and deploy them however you like. Meanwhile, two things happen to the position without any action from you:

- **Scheduled redemptions** – As <Term id="transmuter">Transmuter</Term> positions mature, users redeem them, which repays your debt using your collateral.
- **Vault yield** – Your collateral is held as <Term id="myt">MYT</Term>, which earns yield continuously and refills the collateral that redemptions use.

Because debt and collateral are like-kind, each redemption reduces both by the same value. The loan never accrues interest, and the balance of your debt only moves in one direction (down) unless you choose to mint additional alAssets. The loan’s main cost is the [market discount](../protocol/peg.md#borrowing-selling-and-the-market-discount) you accepted if you sold the borrowed alAssets for less than 1.00. Redemptions also carry the [borrower redemption fee](../protocol/fees.md#borrower-redemption-fee).

### Example

<LoanProjection />

:::tip You are in control
Redemptions repay the loan over time, but you are never locked in. You can manually repay part or all of your debt at any time to unlock your collateral immediately.
:::

## Why borrow instead of selling?

- **Exposure** – Maintain exposure to the yield from your asset while deferring the actual sale of the underlying, supporting short-term cash needs.
- **Stable** – Avoid variable interest rates, liquidations from ETH or USDC price moves, and rollover risk common in other lending markets.

## What can self-repaying loans be used for?

- **Large purchases** – Access liquidity today without selling your position. No interest rate and no liquidations from ETH or USDC price moves means you don’t need to watch the loan closely.
- **Yield looping** – Swap borrowed alAssets for the underlying asset and deposit it back into your position for amplified exposure to MYT yield.
- **IL mitigation** – Combine borrowing with like-for-like liquidity pools to generate fees, with impermanent loss limited to moves in the alAsset’s peg.
- **Short-term opportunities** – Quickly move capital while keeping your underlying position intact.
- **F.I.R.E-style loans** – Schedule periodic draws while your principal continues earning.

## Key information

| Parameter | Value or behavior |
| --- | --- |
| Collateral | ETH → alETH, USDC → alUSD |
| Maximum LTV | 90% of collateral value |
| Interest rate | 0% (balance declines, never compounding) |
| Repayment sources | Scheduled Transmuter redemptions (drawn from your collateral) and manual repayments |
| Vault yield | Accrues to your MYT collateral and offsets what redemptions draw. It does not reduce debt directly |
| Early repayment | Repay at any time with alAssets (unearmarked debt), or with MYT or the underlying asset (any debt, including earmarked) |
| Position NFT | Your position is represented by an NFT available in your wallet after the transaction confirms |
| Liquidation | Only a loss of value in the MYT itself can push a position past the 95% threshold. A liquidation brings it back under that threshold. Redemptions lower your LTV, since they cancel debt and collateral in equal amounts, though a higher-LTV position gives up a larger share of its collateral to each redemption |

## Managing your position

For most borrowers, the position is low-maintenance. Deposit, mint, and check back when you need more liquidity. Active users can raise or lower their <Term id="ltv">LTV</Term>, loop alAssets back into the vault for leverage, or time repayments around redemptions.

## LTV sensitivity

A higher LTV does not, by itself, change the percentage discount an alAsset trades at. That spread is driven mainly by market liquidity and demand. What changes is your exposure to that discount and how yield interacts with redemptions over time.

Higher LTV means more capital deployed upfront. At 90% LTV on a $1,000 deposit you receive $900 in alAssets, twice what you’d get at 45%. That capital is yours to use anywhere: yield strategies, liquidity pools, purchases, or working capital. Whether high LTV makes sense depends on whether your deployed capital earns more than the discount and fees cost you over time.

Inside Alchemix, high LTV positions can erode more collateral per redemption cycle than the vault yield replaces. Each redemption cancels the same value of debt as it removes in collateral, so your LTV drifts down and you’ll need to re-borrow more often to maintain leverage. At lower LTV, vault yield can outpace redemptions entirely, so collateral grows while debt falls.

## Learn more

- [alAssets](../protocol/alassets.md) – synthetic tokens explained
- [Transmuter](../earn/transmuter.md) – how redemptions work
- [Take a Loan](./take-a-loan.md)
