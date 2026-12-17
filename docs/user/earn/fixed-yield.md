---
sidebar_position: 5
hide_title: true
title: Deposit into Fixed Yield
description: "Lock in a fixed return: pick a term, deposit alETH or alUSD, and claim at maturity or exit early."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Deposit into Fixed Yield" />

<GuideStart videoId="UbSS9UJ2Zf4" videoTitle="Earn Fixed Yield with the v3 Transmuter" />

The Fixed Yield page lists every fixed-rate term on every chain, with filters for asset and chain. By depositing <Term id="alasset">alAssets</Term>, or letting the app swap ETH or USDC into their alAsset form, you lock in a known return that settles on the term’s maturity date.

While your position vests, Alchemix earmarks matching borrower debt at 1:1 so that <Term id="myt">MYT</Term> collateral covers your redemption. Payouts are made in full unless the <Term id="alchemist">Alchemist</Term> carries bad debt, in which case they are scaled down pro-rata. If the Alchemist cannot cover part of a claim, that part is returned as alAssets. In early exits, the vested share is paid out, and the unvested share is returned as alAssets minus the early exit fee.

## Prerequisites

- Connect your wallet and switch to the chain that holds the assets you plan to deposit.
- Confirm you have ETH for gas on that chain.

## Step 1: Open the Fixed Yield page

Open **Earn** in the top navigation and choose **Fixed Rate**, or go directly to [alchemix.fi/fixed-yield](https://alchemix.fi/fixed-yield). Each panel shows a fixed-rate term you can enter.

## Step 2: Pick a term

<Screenshot src="/img/redeem-alassets-01.png" alt="Fixed Yield page listing fixed-rate terms, each with its maturity date, price, and deposit box" marks={[{ x: 13.8, y: 43.6, w: 72.4, h: 26.0, label: "a term" }]} />

Each panel displays:

- Term length
- Maturity date
- Current alAsset price
- Projected fixed APR
- Deposit cap and remaining room
- Early exit fee

:::warning Prices and yields vary by chain
APRs and alAsset spot prices differ across networks. Always verify the values shown in the Fixed Yield panel on your target chain before purchasing alAssets to deposit.
:::

## Step 3: Choose a deposit asset

Use the dropdown on the right side of the panel to choose either alAsset, or its respective underlying asset. If you pick ETH or USDC, the app swaps it to the matching alAsset before depositing automatically. A Slippage setting appears for that swap, set to 0.1% by default, which you can change before you confirm. The swap includes a 0.05% fee, shown beside the price.

## Step 4: Enter your amount

Type how much of the selected asset you want to commit. The panel shows:

- **Expected output** – the alAsset amount that will redeem 1:1 at maturity (the swap output when you deposit ETH or USDC)
- Percentage return over the term
- **Asset gain** – the ETH or USDC you stand to gain at maturity

## Step 5: Submit

Click **Deposit**, or **Swap & Deposit** if you chose ETH or USDC, and approve the transaction in your wallet.

## Manage or exit a position

<Screenshot src="/img/redeem-alassets-02.png" alt="Open Fixed Yield Positions on the Dashboard, with a Claim button on each row" marks={[{ x: 83.8, y: 47.8, w: 6.2, h: 10.8, label: "Claim" }]} />

Go to the Dashboard and scroll to Open Fixed Yield Positions.

Click **Claim** on the position you want to exit, which will have a different effect depending on if the position has fully matured:

| Term state          | Modal                          | Effect                                                                                                                                      |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Matured             | Claim Transmuted Assets        | Receive the underlying asset. The Transmuter pays out <Term id="myt">MYT</Term>, which the app unwraps in the same transaction.                                    |
| Still vesting       | Early Exit Transmuter Position | The button reads **Claim with Penalty**. You receive a reduced amount, and the modal shows the Early Claim Penalty in advance. The penalty is a percentage set by the DAO, applying to untransmuted funds only. |

If the claim fails, for example when the MYT vault lacks immediate liquidity, turn off the **Receive USDC upon claim** switch (it names your asset) to receive MYT instead. You can hold it and keep earning, or unwrap it later from the Mixed Yield page, under Earn → Variable Rate.

## Learn more

- [Transmuter](./transmuter.md)
- [alAssets](../protocol/alassets.md)
- [Fees](../protocol/fees.md)
