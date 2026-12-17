---
sidebar_position: 1
hide_title: true
title: On-chain Governance
description: "Alchemix v3 is built around transparency, decentralization, and immutability, and the multisig executes DAO decisions until on-chain governance is live."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="On-chain Governance" />

Alchemix v3 is built around transparency, decentralization, and immutability: every interaction is public, no single party should control user funds or protocol parameters, and code that holds value should be fixed wherever possible.

On-chain governance for Alchemix v3 is being introduced incrementally. See the [governance process](./onchain/governance-process.md) for how proposals work today.

<GovernancePath />

The system entered audit in September 2026. Final on-chain contract addresses, quorum context, and voting timelines will be added here as the on-chain system comes online.

## Why on-chain governance

A large portion of DeFi still relies on multisignature wallets that can upgrade contracts at will. Even in instances of non-upgradeable contracts, these wallets often take on full ownership of having power and bias over user funds. This is typically a better choice than immutable code due to the sheer number of dependencies that DeFi protocols often have, though it still leaves a small group with power and bias over user funds.

## Governance design principles

Alchemix v3 has been designed with on-chain governance specifically in mind, under the following design philosophy:

1. Anything that can be immutable, should be immutable
2. Anything that cannot be immutable should be managed by Decentralized Autonomous Organization
   - **Decentralized** – controlled by several authorities instead of a single one.
   - **Autonomous** – having the freedom to govern itself or control its own affairs.
3. Anything non-fiduciary duties that cannot be done by the DAO shall allow the DAO to elect a centralized service provider to carry out the duty
4. Scenarios where fiduciary duties are required and cannot be done by the DAO represent flawed design and should be eliminated

When this design flow is followed, then protocol users are primarily trusting the EVM (Ethereum Virtual Machine) and the DAO with control over their funds, and centralized entities are only used for on-chain responsibilities such as protocol efficiency and an extra layer of security, and off-chain responsibilities such as payroll, marketing, and product development.

## Layers of governance

The table below describes the target model. Today, adjustable parameters are changed by the Alchemix multisig after a Snapshot vote.

| Layer                                                                    | Control model                              | Rationale                                                          |
| ------------------------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------ |
| Adjustable parameters (redemption periods, fee rates, collateral limits) | On-chain DAO vote                          | Keeps policy decisions in the hands of token holders.              |
| External Integrations                                                    | DAO-elected executor with a narrow mandate | Allows fast responses while remaining accountable to the DAO.      |

## Learn more

- [ALCX Token](./onchain/alcx-token.md)
- [Contract Roles](./guides/contract-roles.md)
- [MYT Launch Strategies](./guides/myt-strategies.md)
