---
sidebar_position: 1
hide_title: true
title: ALCX Token
description: "ALCX is the ERC-20 governance and incentive token for Alchemix, with a fixed weekly emission and no hard cap."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="ALCX Token" />

ALCX is the ERC-20 **governance** and **incentive** token for the Alchemix protocol. It was launched without presales or external funding, allocating the majority of supply to the people who contribute to the protocol through work or liquidity provision.

The token does not have a hard cap, but it follows an emissions schedule that gradually reduced issuance over its first three years and now continues with a fixed long-tail emission.

## Utility

ALCX gives holders governance rights over the direction of the protocol and the use of the treasury. Holders can create and vote on proposals covering vault strategies, MYT allocation and risk limits, protocol fees, collateral and LTV parameters, and protocol upgrades.

As Alchemix moves toward fully on-chain governance, ALCX will be staked into vqALCX to represent voting power and earn protocol rewards. See [On-chain Governance](../intro.md) for the target end state.

## Emissions schedule

Emissions are the rate at which new ALCX tokens are minted. They are distributed to liquidity providers, the treasury, and contributors to the protocol.

ALCX emissions (slow minting) gradually reduced issuance over three years, continuing with a long tail of fixed weekly emissions. Alchemix has been in the **long-tail period** since March 2024, where **2,200 ALCX are minted per week** indefinitely, increasing total supply by **114,400 ALCX annually**.

- During the first three years, the staking pools distributed approximately **22,344 ALCX** in their first week, with a **130 ALCX weekly decrease**. Calculations are approximate, as ALCX rewards are computed per block and network conditions, though negligible, may slightly affect the schedule.
- At the three-year point in March 2024, about 2.41 million ALCX were in circulation, so the long tail represented roughly **4.75% annual inflation**. The rate falls each year as supply grows against a fixed weekly emission.

### ALCX supply since launch

The chart shows the ALCX supply on Ethereum since launch in February 2021, as read from the token contract. Point at the chart to see the supply on any date and the amount minted in the year before it.

ALCX is minted when stakers claim their rewards, so supply on the chart rises in steps as claims come in.

A duplicate pre-mine of 478,612 ALCX was minted at launch and sent to a burn address the same day. It still counts in the token contract’s total supply, and the chart excludes it.

<AlcxSupply />

## Distribution

The token distribution allocates the majority of tokens to those who contribute to the Alchemix protocol through working or liquidity provision. It ensures no one from the development team holds enough tokens to control the protocol, while still rewarding and incentivizing contributors.

An initial supply of **478,612 ALCX** was minted as a pre-mine. Alchemix calculated that there would be approximately **2,393,060 ALCX** in circulation after three years, distributed as follows:

| Allocation | Share of supply (after 3 yrs) | Tokens (after 3 yrs) | Notes |
| --- | --- | --- | --- |
| LP staking & stakers | 64% (80% of emissions) | ~1,531,558 | Stakers and liquidity providers earn 80% of the ALCX block reward; a portion is redirected to the treasury. |
| Founders, devs & contributors | 16% (20% of emissions) | ~382,890 | An exclusive staking pool for founders, developers, and community contributors. Today it funds the core development team, along with business development, governance, reporting, and support contributors. These tokens are liquid when emitted, with no cliff or vesting. |
| DAO treasury | 15% (pre-mine) | 358,959 | Pre-mined for the Alchemix DAO. |
| Bug bounties | 5% (pre-mine) | 119,653 | Reserved for the bug bounty program. |

In short: **15%** pre-mine for the DAO, **5%** for bug bounties, and **80%** of tokens made available through emissions (**64%** through LP staking and **16%** through the founders, devs, and contributors pool).

## Contract addresses

| Network | Address |
| --- | --- |
| **Mainnet** | `0xdBdb4d16EdA451D0503b854CF79D55697F90c8DF` |
| **Optimism** | `0xE974B9b31dBFf4369b94a1bAB5e228f35ed44125` |
| **Arbitrum** | `0x27b58D226fe8f792730a795764945Cf146815AA7` |
| **Linea** | `0x303c4F39EA359155C698807168e9Dc3aA1dF2b95` |
| **Metis** | `0x303c4F39EA359155C698807168e9Dc3aA1dF2b95` |
| **Base** | `0x303c4F39EA359155C698807168e9Dc3aA1dF2b95` |

:::info Minted on Ethereum Mainnet
ALCX is minted exclusively on Ethereum Mainnet, and the staking pool contract (`0xAB8e74017a8Cc7c15FFcCd726603790d26d7DeCa`) is the only address with the minter role. The circulating supply on L2s is purely bridge-derived and cannot exceed the Ethereum-side ceiling. See [Risk Considerations](/user/trust/risks) for details on the bridge model.
:::

## Learn more

- [Governance Process](./governance-process.md)
