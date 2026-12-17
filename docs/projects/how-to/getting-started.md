---
sidebar_position: 2
hide_title: true
title: Getting Started
description: "Integrations route deposits into the MYT, list alAssets, build on the Transmuter, or license a fork of v3."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Getting Started" />

Most integrations follow one of four paths. Every integration gets a direct line to the core team.

## Route deposits into the MYT

**For:** wallets, yield aggregators, onboarding platforms.

The Mix-Yield Token is a Morpho Vaults V2 vault (ERC-4626) with an Alchemix-built curator, allocator, and strategy layer. It holds ETH or USDC deposits and spreads them across DAO-curated strategies, compounding continuously with no lock-ups. If your product can hold or route into an ERC-4626-style vault, it can offer Alchemix yield as a single standardized asset.

[How MYT works →](/user/earn/mix-yield-token)

[Live vaults and current strategy mix](https://alchemix.fi/mixed-yield)

## List alAssets as collateral or liquidity

**For:** money markets, DEXs, liquidity managers.

alUSD and alETH each have a dedicated Chronicle Labs oracle feed, so external protocols can price them verifiably. For like-for-like pools, see [Liquidity providers](../why-integrate/use-cases.md#liquidity-providers).

[alAssets and external pricing →](/user/protocol/alassets#using-alassets-across-defi)

[How the peg holds](/user/protocol/peg)

## Build fixed-income products on the Transmuter

**For:** treasuries, structured-product designers, fixed-income desks.

Deposit alAssets into the Transmuter and receive a 1:1 redemption in MYT that vests to a known maturity date, backed by borrower collateral. Acquiring alAssets below par turns that into a fixed rate known at entry, a bond-like primitive that can be wrapped, tranched, or laddered.

[Transmuter mechanics →](/user/earn/transmuter)

[Live terms and rates](https://alchemix.fi/fixed-yield)

## Deploy your own fork

**For:** teams bringing the Alchemix engine to a new chain or asset class.

Alchemix v3 is source-available under BUSL 1.1. The Friendly Fork Initiative licenses the codebase for production use, with chain exclusivity and direct technical advisory from the core team.

[Friendly Fork terms →](./friendly-fork.md)

## Before you build

- **Read the protocol docs** – The [user documentation](/user) covers mechanics; the [developer section](/dev) covers the contracts.
- **Check the code** – The v3 contracts are public at [github.com/alchemix-finance/v3](https://github.com/alchemix-finance/v3).
- **Find the contracts** – Deployed Contracts lists every v3 contract address on [Ethereum](/dev/contracts/ethereum), [Optimism](/dev/contracts/optimism), [Arbitrum](/dev/contracts/arbitrum), and [Base](/dev/contracts/base). For what each contract does and the functions it exposes, see the Core Modules pages: [AlchemistV3](/dev/alchemist/alchemist-contract), [MYTStrategy](/dev/myt/myt-contract), and [Transmuter](/dev/transmuter/transmuter-contract).
- **Understand the risk model** – [Risk considerations](/user/trust/risks) explains counterparty exposure for each role in the system, and [Security & audits](/user/trust/security) covers the audit suite and monitoring.

## Talk to us

Fill in the [partnership form](https://docs.google.com/forms/d/1QxQ2fjYckzqoAFAEY9xYXpXdw6zb4Z6o5NaIiUVhQlE/viewform) or find us in [Discord](https://discord.gg/alchemix). We pair every serious integration with a BD lead and technical contact.

## Learn more

- [Apply to Partner](../contact/apply-to-partner.md)
- [Feature Comparison](../why-integrate/feature-comparison.md)
