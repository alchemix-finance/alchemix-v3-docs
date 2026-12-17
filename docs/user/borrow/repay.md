---
sidebar_position: 3
hide_title: true
title: Repay Your Loan
description: "How to repay a loan with alAssets, MYT, or the underlying asset, and which of them clears earmarked debt."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Repay Your Loan" />

<GuideStart videoId="3KR4SG2q8Vw" videoTitle="Repay Your Loan" />

Paying down or closing a loan reduces your debt and improves the metrics that govern your flexibility inside the vault: <Term id="ltv">LTV</Term>, health factor, and withdrawable collateral.

## Earmarked vs non-earmarked debt

The Repay tab accepts three asset types: <Term id="alasset">alAssets</Term>, <Term id="myt">MYT</Term>, or the underlying token. You can use whichever is most convenient or cheapest at the moment.

| Option                   | When to use                         | Effect                                                                                                                       |
| ------------------------ | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| alAsset (alUSD or alETH) | Standard (non-earmarked) debt       | Repays non-earmarked debt only. Reduces debt immediately.                                                                    |
| MYT (Mix-Yield Token)    | Earmarked debt and/or standard debt | Required for any debt already earmarked for redemption. Repays the earmarked debt and frees the collateral behind it. |
| Underlying (ETH or USDC) | Convenience                         | The app swaps to MYT behind the scenes before applying the repayment.                                                        |

If the “Earmarked” counter in the app shows a token amount, part of your debt is earmarked. If it shows 0, none of it is.

alAsset repayments are limited to the alAssets the <Term id="alchemist">Alchemist</Term> on that chain has issued, minus those locked in its <Term id="transmuter">Transmuter</Term>. Off Ethereum the app shows this as Global Burnable. If it is lower than your debt, repay the rest with MYT or the underlying asset.

Repaying <Term id="earmarked-debt">earmarked debt</Term> before maturity can keep your health factor higher. MYT and underlying repayments settle earmarked debt first. If a position crosses the liquidation threshold, [its earmarked debt is repaid from collateral first](./liquidations.md#how-a-liquidation-runs). Any wallet can repay a position, so someone else can also repay on your behalf.

## Prerequisites

- Connect your wallet and switch to the chain that holds the position.
- Confirm you have ETH for gas on that chain.

## Step 1: Open the Repay tab

<Screenshot src="/img/repay-loan-01.png" alt="Vault page with the Repay tab open, the repayment asset selector, and the Info panel" marks={[{ x: 32.4, y: 53.1, w: 4.0, h: 4.1, label: "the Repay tab" }]} />

Go to the Dashboard, click **Manage** on your vault position, and select the **Repay** tab.

## Step 2: Choose what to repay with

The asset-selector dropdown (left side of the entry box) lists the alAsset, the underlying asset, and MYT, plus ETH on WETH vaults. If all of your debt is earmarked, the panel says so, and only MYT or the underlying asset will clear it.

:::tip Repaying with alAssets
alUSD and alETH often trade a little under 1.00 on Curve (alUSDb trades on Aerodrome on Base). Buy them there and repay with them, and each unit bought below par still clears a full unit of debt. [Flash Repay](./flash-repay.md) does the buying and repaying for you in one transaction.
:::

## Step 3: Enter the amount

Type the number of tokens you want to use to repay debt. MAX will attempt to use your entire wallet balance, or the remainder of the debt balance, whichever is lower.

## Step 4: Send the transaction

Click **Repay** and confirm the transaction in your wallet.

## Flash Repay

Flash Repay pays down your loan with alAssets bought on the market below 1.00. It has its own entry box below the main Repay input.

| Option | What you need | Debt it clears | What you pay per unit of debt | Your collateral |
| --- | --- | --- | --- | --- |
| Repay tab | alAssets, MYT, or the underlying token | alAssets: non-earmarked debt only. MYT or the underlying: earmarked debt first, then the rest | 1:1, plus the borrower redemption fee on earmarked debt | Stays in your position, and more of it is free to withdraw |
| Flash Repay | An open position. A flashloan funds the purchase | Non-earmarked debt only | The alAsset’s market price | Only the collateral needed to repay the flashloan is withdrawn. The rest stays in your position |
| Self-liquidation, on the Liquidate tab | An open position | All of your debt | 1:1 from your collateral, plus the borrower redemption fee on earmarked debt | The remaining collateral is returned to you |
| Flash Close Position, on the Liquidate tab | An open position. A flashloan funds the purchase | All of your debt | The alAsset’s market price where alAssets can clear the debt, 1:1 from your collateral for the rest | All of it is withdrawn. What is left after the flashloan is returned to you |

[Read the full walkthrough →](./flash-repay.md)

## Tips

- If you plan to close a position entirely, repay any earmarked debt first (MYT) and then clear the remainder with your choice of asset.
- Repaying earmarked debt with MYT can free up borrowable capacity sooner in a high <Term id="redemption-rate">redemption rate</Term> period.

## Why repay?

- **Lower LTV, higher health factor** – each repayment moves your loan health toward green and raises the liquidation buffer.
- **Collateral freedom** – the collateral behind earmarked debt is released proportionally, so you can withdraw it or redeploy it elsewhere.
- **Room for withdrawals** – withdrawing collateral reduces your deposit and raises your LTV against the 90% LTV cap. Repaying first creates the headroom to pull principal out.

Making even a small repayment secures more control over how and when you use your collateral.

## Learn more

- [Self-Repaying Loans](./self-repaying-loans.md)
- [Withdraw](./withdraw.md)
- [Redemption Rate](./redemption-rate.md)
- [Fees](../protocol/fees.md)
