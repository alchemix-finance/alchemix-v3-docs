---
sidebar_position: 1
hide_title: true
title: Welcome
description: "One ETH or USDC deposit in Alchemix v3 earns yield as MYT and backs an interest-free alAsset loan."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Why Integrate Alchemix?" />

Alchemix v3 turns a single deposit of ETH or USDC into two positions.

First, funds are wrapped into a **Mix-Yield Token (MYT)**, which earns yield across a diversified set of strategies curated and risk-managed by the Alchemix DAO. This same collateral simultaneously unlocks a flexible credit line, allowing users to mint synthetic **alAssets (alETH or alUSD)** worth up to 90% of the initial deposit.

The redesigned **Transmuter** accepts these alAssets and, on a fixed schedule, returns MYT at a 1:1 ratio. This redemption path anchors alAsset prices near their underlying assets and creates predictable, bond-like yield opportunities for users who acquire alAssets below par.

With **interest-free debt** and LTVs up to 90%, users can borrow without giving up their underlying yield. Because the protocol uses like-kind borrowing (e.g., borrowing alETH against ETH), liquidation risk remains significantly lower than traditional cross-collateral looping.

The Transmuter adds a **fixed-yield arbitrage** opportunity on top, letting integrators capture a predictable spread.

## Core features

| Feature                    | Purpose                                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| Alchemist                  | The core borrowing engine. Deposit MYT collateral to mint alAssets. Each position is an NFT.          |
| Mix-Yield Token (MYT)      | ERC-4626 basket of yield strategies, which can be unwrapped for the underlying assets, subject to strategy liquidity. |
| Transmuter                 | Fixed-duration redemptions that stabilize alAsset prices and create predictable return opportunities. |
| Self-repaying CDP          | Debt is retired by scheduled Transmuter redemptions drawn from collateral, while the collateral keeps earning yield. |

## What integrators gain

Projects that build on v3 can offer ETH and USD yield through a single token. Integrators can offer returns managed by a diversified set of DAO-curated strategies without the overhead of building internal yield infrastructure.

Beyond yield, integrating alAssets as collateral or within liquidity pools gives projects direct exposure to the growth of the Alchemix v3 economy. Partners benefit from increased Total Value Locked (TVL), simplified liquidity management thanks to the low impermanent loss of like-for-like pairs, and joint marketing opportunities across the Alchemix ecosystem.

## Who benefits most

DAO treasuries, money-market protocols, vault curators, DeFi onboarders, yield aggregators, liquidity providers, and yield hunters each have a section in [Use Cases](./why-integrate/use-cases.md).

## Learn more

- [Feature Comparison](./why-integrate/feature-comparison.md)
- [Getting Started](./how-to/getting-started.md)
- [Apply to Partner](./contact/apply-to-partner.md)
