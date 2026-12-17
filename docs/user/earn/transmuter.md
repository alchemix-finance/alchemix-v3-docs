---
sidebar_position: 6
hide_title: true
title: Transmuter
description: "Redeem alUSD, alETH or alUSDb 1:1 after a known term, buying below par for a fixed return."
---

import PageBanner from "@site/src/components/PageBanner";
import TransmuterReturn from "@site/src/components/Explainers/figures/TransmuterReturn";
import TransmuterFlow from "@site/src/components/Explainers/figures/TransmuterFlow";

<PageBanner title="Transmuter" />

The Transmuter lets you redeem <Term id="alasset">alAssets</Term> (alUSD and alETH, or alUSDb on Base) at a 1:1 rate after a known waiting period.

You buy below face value and receive the full value on the maturity date, paid as an equal value of <Term id="myt">MYT</Term> that normally unwraps to the underlying asset immediately.

## Instant vs. fixed-rate liquidity

The Transmuter pays out at a **1:1 exchange rate** (no market slippage) but works over time as positions vest. Payouts are scaled down if the <Term id="alchemist">Alchemist</Term> carries bad debt (see [Edge-case handling](#edge-case-handling) below). If the Alchemist cannot cover part of a claim, that part is returned as alAssets.

| Option | Speed | Price | Who can use it |
| --- | --- | --- | --- |
| Sell through a liquidity pool (Curve, Balancer) | Instant | Market price, may have slight slippage | Any alAsset holder |
| [Deposit into the Transmuter](./fixed-yield.md) | Over a fixed period, as redemptions clear | 1 alAsset = 1 asset worth of MYT | Any alAsset holder |
| [Repay a loan](../borrow/repay.md) | Instant | 1 alAsset = 1 asset of debt | Borrowers |

## How transmutations flow

<TransmuterFlow />

The Transmutation Time is a duration set per asset and chain by the protocol admin under DAO governance and adjusted over time in response to market factors such as Transmuter capacity and demand. Always check the current term for your asset in the [app](https://alchemix.fi/fixed-yield) before depositing.

You can exit early with the vested share paid out in MYT, and the unvested share returned as alAssets minus the early exit fee.

### Early exit example

<TransmuterClaim amount={10000} term={90} />

## Why discounts exist

Borrowers often sell newly minted alAssets for working capital, pushing market price slightly below par. The spread between that market price and the Transmuter’s fixed 1:1 accounting creates a fixed-rate opportunity for buyers.

Inside Alchemix, 1 alUSD offsets 1 USD worth of debt at face value, regardless of its external market price (debt already earmarked for redemption is settled with MYT instead).

### Fixed-rate yield example

<TransmuterReturn />

These figures are **examples only**. The live market price is set by trading, and the transmutation term is set per asset and chain by the protocol admin under DAO governance. Always check the current terms in the [app](https://alchemix.fi/fixed-yield).

:::warning Transmuter deposit caps
The Transmuter has a maximum deposit cap, set per asset and chain. It also cannot hold more than its chain’s Alchemist has issued and not yet burned. If a Transmuter is full, you may need to wait for room to open before you deposit.

**Always verify available Transmuter capacity on your target chain before purchasing alAssets.**
:::

## Strategic uses

- **Arbitrage & peg maintenance** – capture fixed yield while pulling alAssets back to parity.
- **LP protection** – LPs can move alAssets from liquidity pools into the Transmuter to erase impermanent loss if the peg widens.
- **Treasury management** – DAOs can park stable reserves for a known return without rate risk.
- **Diversified yield stacking** – pair Transmuter returns with base vault yield for stacked APR.

## Edge-case handling

| Scenario                             | Result                                                                                                                | Your options                                                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Bad debt in Alchemist (exploit, etc) | Redemption pays pro-rata (e.g., 0.97:1) until debt is restored.                                                         | Claim now and take a haircut, or leave unclaimed. Once debt clears, you may redeem full 1:1.                   |
| MYT unwrap slippage                  | In some scenarios MYT cannot be immediately unwrapped for the underlying (e.g., the MYT vault lacks immediate liquidity). The claim then fails. | Turn off the Receive switch in the claim window to claim MYT and begin earning yield from it, then unwrap manually later in the app. |

There is no variable interest and no price-based liquidation affecting Transmuter positions.

## Learn more

- [Deposit into Fixed Yield](./fixed-yield.md)
- [alAssets](../protocol/alassets.md)
- [How the Peg Works](../protocol/peg.md)
- [Fees](../protocol/fees.md)
