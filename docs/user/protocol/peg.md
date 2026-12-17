---
sidebar_position: 2
hide_title: true
title: How the Peg Works
description: "Borrowing and selling push alAssets below 1.00; Transmuter redemptions and repayment arbitrage pull the price back toward par."
---

import PageBanner from "@site/src/components/PageBanner";
import MarketDiscount from "@site/src/components/Explainers/figures/MarketDiscount";

<PageBanner title="How the Peg Works" />

<Term id="alasset">alAssets</Term> are the tokens you borrow against your collateral. Their price floats near 1.00, but the protocol never forcibly pins it there. Market incentives and redemption mechanics pull price back to parity after short-term drifts.

Inside the vault 1 alAsset cancels 1 unit of debt at face value, even if that token trades at a discount on exchanges.

## Borrowing, selling, and the market discount

When you borrow, the protocol mints alAssets at face value. 1 alAsset offsets exactly 1 unit of debt inside Alchemix. Selling those tokens on an exchange may yield less than 1.00 since alAssets can trade at a market discount. For borrowers this is an upfront cost; for traders it can be a source of fixed return.

| Action        | Inside Alchemix            | On the open market                 |
| ------------- | -------------------------- | ---------------------------------- |
| Mint alAssets | 1 alAsset = 1 unit of debt | –                                  |
| Sell alAssets | –                          | Price < 1.00 → **market discount** |
| Deleveraging  | alAssets repay debt at 1:1 | Creates Transmuter opportunities   |

### Market discount example

This example shows the upfront cost of borrowing. You deposit 1,000 USDC, borrow 900 alUSD and sell it while alUSD trades at 0.97 USDC.

<MarketDiscount />

If alUSD still trades below 1.00 when you repay, [Flash Repay](../borrow/flash-repay.md) can recover part or all of it.

## Why price drifts happen

- **Loan demand** – Borrowers mint and sell alAssets for working capital.
- **Liquidity** – Low liquidity can result in more dramatic price swings.
- **Market sentiment** – Traders may discount synthetic assets during volatility.

A small, predictable discount is healthy; large discrepancies invite arbitrage.

### Expansion: Borrowing & sale {#expansion--borrowing--sale}

When vault yield and redemption terms look attractive, borrowing spikes. Newly minted alAssets are often sold for the underlying or supplied single-sided to LPs, creating sell pressure and widening the discount.

### Contraction: Transmuter demand {#contraction--transmuter-demand}

A wider discount plus a fixed-term <Term id="transmuter">Transmuter</Term> deposit produces a bond-like APR. Traders buy cheap alAssets and deposit them. As those deposits vest, the protocol earmarks a matching amount of borrower debt. When the depositor claims, the <Term id="alchemist">Alchemist</Term> pulls that value in <Term id="myt">MYT</Term> from borrower collateral, sends it to the Transmuter, and the claimed alAssets are burned. Supply contracts and price moves back toward peg.

Borrowing becomes less attractive while the redemption queue is large, so the system naturally flips between expansion and contraction until equilibrium is reached.

## Mechanisms that close the discount

- **Transmuter** – Fixed-duration redemptions let traders lock in the spread as a bond-like yield, burning alAssets when claimed.
- **Repayment arbitrage** – Borrowers can buy alAssets cheaply on secondary markets and repay unearmarked debt below face value, up to the amount of alAssets the Alchemist on that chain has issued, minus the alAssets locked in the Transmuter.

Together these forces pull market price toward 1.00 and keep borrowing capital-efficient.

## External utility: Holding instead of selling {#external-utility--holding-instead-of-selling}

alAssets are now externally priceable through dedicated [Chronicle Labs](./alassets.md#using-alassets-across-defi) oracles, so holders can deploy them as collateral in other DeFi protocols rather than selling them. Every holder who puts an alAsset to work elsewhere instead of selling it removes a unit of sell pressure, which supports the peg alongside the Transmuter.

## Learn more

- [Transmuter](../earn/transmuter.md)
- [Redemption Rate](../borrow/redemption-rate.md)
