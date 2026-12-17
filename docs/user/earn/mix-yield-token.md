---
sidebar_position: 1
hide_title: true
title: Mix-Yield Token
description: "How an MYT vault spreads ETH or USDC across DAO-chosen strategies, and how risk tiers cap each one."
---

import PageBanner from "@site/src/components/PageBanner";
import ChainVariants from "@site/src/components/Explainers/figures/ChainVariants";

<PageBanner title="Mix-Yield Token" />

Mix-Yield Token (MYT) gives you passive exposure to a curated set of yield strategies without needing to manage positions yourself. Each token represents a share of assets that the Alchemix DAO allocates across multiple protocols.

## What is the MYT?

- **Open-source core** – MYT is a Morpho Vaults V2 vault (ERC-4626) with Alchemix’s own curator, allocator, and strategy adapters around it. It holds deposits of ETH or USDC and routes them into several yield sources.
- **DAO-managed allocation** – The Alchemix DAO selects strategies, sets target weights, and rebalances as markets shift. Allocation is currently executed by the v3 admin multisig and its approved operators, and is transitioning to full on-chain DAO governance.

### Example

<MytAllocation />

## Why use the MYT?

- **Passive income** – Each deposit gives you diversified yield without manual re-staking.
- **Risk management** – DAO oversight and strategy diversification reduce single-protocol exposure.
- **Flexibility** – Choose the chain and MYT that suit your goals, with no lock-up.
- **Transparency** – Strategy weights, risk levels, and historical performance are visible on-chain.

## Depositing and earning

1. Select the MYT that matches your base asset and preferred chain.
2. Deposit ETH or USDC, and the vault will mint MYT at the current exchange rate.
3. Hold MYT. As strategies earn yield, the redemption value of each token increases.
4. Redeem for your share of the vault at the current exchange rate, which reflects accumulated yield and any strategy losses.

There are no lock-ups on MYT itself, and yield compounds continuously. Withdrawals are paid from one designated strategy in each vault, so a large withdrawal may have to wait until the DAO moves funds. You can also use your MYT as collateral in an Alchemix vault to [borrow up to 90% LTV](../borrow/self-repaying-loans.md) against it while it keeps earning underneath.

## Per-chain variants

Every chain Alchemix runs on has its own MYT vaults, which you will see in the app as Mix ETH (mixWETH) and Mix USDC (mixUSDC).

<ChainVariants />

:::warning alAsset bridging and Arbitrum are being wound down
[AIP-124](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x44b245b8062c89552ec623e291f9c6216062893d837c11767b9bd20086354cf8) deprecates alUSD and alETH bridging and winds down v3 on Arbitrum.
:::

:::info Compositions change, verify in the app
The strategies inside each MYT differ by chain, and the DAO can revote strategy weights at any time. Always check the live composition, risk tiers, and allocations [on the Mixed Yield page](https://alchemix.fi/mixed-yield), under Earn → Variable Rate.
:::

## How strategies are classified

Each MYT is governed by risk classifications. Before a strategy can be added to an MYT its adapter code must be covered by an independent audit, and the strategy is assigned one of three classifications:

- **Conservative** – enters and exits through the strategy contract directly, is priced by its backing against outstanding shares, and carries no meaningful withdrawal delay.
- **Moderate** – depends on a DEX to enter or exit, or on an externally priced oracle, or can lock withdrawals for a period.
- **Aggressive** – meets the Moderate criteria and carries an added risk factor, such as a newer or less proven strategy.

Classification is driven by four inputs: how you enter and exit (contract or DEX), how the strategy is priced (by its backing or by an external price), withdrawal duration risk, and other factors such as the age of the strategy or confidence in the team. Other factors can only raise a classification, never lower it. See [MYT Launch Strategies](../../governance/guides/myt-strategies) for the full methodology.

The audit covering each live strategy is listed on the [Security & Audits](../trust/security.md#strategy-audit-coverage) page.

## Risk caps

Each classification caps how much of an MYT a strategy can occupy, both on its own and across all strategies of that tier. These caps let you set an <Term id="ltv">LTV</Term> that limits liquidation risk from higher-risk strategies. The tier total is checked on every allocation. The single-strategy cap is checked when an operator allocates. Because they are relative to vault size, user withdrawals can leave an existing allocation above its cap until the DAO rebalances.

The caps are set per chain. These values are read live from each chain’s contracts.

<RiskCaps />

Conservative strategies have no cap. The Moderate and Aggressive caps are counted separately.

## Learn more

- [Deposit into Mixed Yield](./mixed-yield.md)
- [MYTStrategy](../../dev/myt/myt-contract) – Explore technical documentation for MYT
