---
sidebar_position: 2
hide_title: true
title: Security & Audits
description: "Audit reports for the Alchemix v3 contracts and each MYT strategy, the bug bounty, bridge security and the Guardian role."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Security & Audits" />

Alchemix v3 combines an external audit suite, real-time automated threat monitoring, independent review of every yield strategy before it is whitelisted, and a bug bounty program.

<StatStrip items={[
{ label: "Auditors", value: "Spearbit/Cantina, aleph_v, yAudit, Nethermind", href: "#audit-coverage--reports" },
{ label: "Bug bounty", value: "Up to $150,000 on Immunefi", href: "#bug-bounties" },
{ label: "Threat monitoring", value: "Hypernative", href: "#real-time-threat-monitoring" },
{ label: "Who can pause", value: "Any Guardian", href: "#governance--protocol-changes" },
]} />

## Audit coverage & reports

All core smart contracts for Alchemix v3 have undergone testing and audits by external security firms, alongside an in-house security suite (see [Internal security practices](#internal-security-practices)).

### Core protocol audits

| Auditor | Reviewed | Focus | Report |
| --- | --- | --- | --- |
| **Spearbit/Cantina** | May 2025 | Public audit competition (May 1 to 15, 2025) on the Alchemix v3 core contracts, with findings on protocol fees, liquidation logic, and debt-redemption accounting. | <ButtonLink href="https://cantina.xyz/portfolio/f638950d-a8ad-4df8-a6ec-8b067e416d7b">View Report</ButtonLink> |
| **Immunefi audit competition** | October–November 2025 | Time-limited community audit competition covering the core Alchemist, Transmuter, and MYT contracts. | <ButtonLink href="https://drive.google.com/file/d/18LmIajwn6NOCbxKQJ49MVLyLSKb9gmD1/view">View Report</ButtonLink> |
| **aleph_v** (independent researcher) | October–November 2025 | Earmarking and transmutation accounting system including debt decay logic. | <ButtonLink href="https://hackmd.io/@geistermeister/SkSZiU9ybe">View Report</ButtonLink> |
| **yAudit (yAuditDAO)** | March 2026 | – | <ButtonLink href="/audits/v3-yearn.pdf" newTab>View Report</ButtonLink> |

### Strategy audits

<Term id="myt">MYT</Term> access control and strategy contracts received dedicated reviews:

| Auditor | Reviewed | Focus | Report |
| --- | --- | --- | --- |
| **Nethermind** | February 2026, final report August 2026 | MYT access-control logic and the yield-strategy adapter contracts. | <ButtonLink href="/audits/v3-nethermind.pdf" newTab>View Report</ButtonLink> |
| **Nethermind** | July–August 2026, final report August 10, 2026 | The ERC-4626 adapter used for Fluid USDC, and the Stake DAO WETH strategy (WETH into the Curve ETH+/WETH pool, LP staked in a Stake DAO RewardVault). | <ButtonLink href="/audits/v3-nethermind-stakedao-fluid.pdf" newTab>View Report</ButtonLink> |
| **yAudit (yAuditDAO)** | April 15–17, 2026, follow-up April 23–24, 2026 | – | <ButtonLink href="/audits/v3-strategies-yaudit.pdf" newTab>View Report</ButtonLink> <ButtonLink href="/audits/v3-strategies-yaudit-followup.pdf" newTab>View Follow-up Report</ButtonLink> |

### Strategy audit coverage

The table below maps every whitelisted MYT strategy to the audit that reviewed its adapter contract. Whitelisted means the strategy has passed review and is registered on the vault. It does not mean the strategy currently holds an allocation: weights change as the DAO rebalances, and the live composition of each MYT is shown on the [Mixed Yield page](https://alchemix.fi/mixed-yield), under Earn → Variable Rate. Strategies that share an implementation are covered by the same report.

| Strategy (provider)    | Whitelisted on                        | Reviewed by                             |
| :--------------------- | :------------------------------------ | :-------------------------------------- |
| Aave V3                | Mainnet (ETH), Arbitrum (USDC, ETH), Optimism (ETH, USDC) | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf) |
| Euler                  | Arbitrum (USDC, ETH)                  | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf) |
| Fluid                  | Mainnet (USDC), Arbitrum (USDC), Base (USDC) | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf), [Nethermind (Aug 2026)](/audits/v3-nethermind-stakedao-fluid.pdf) |
| Auto Finance (Tokemak) | Mainnet (USDC, ETH)                   | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf) |
| Yearn (yvWETH)         | Mainnet (ETH)                         | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf) |
| Stake DAO (ETH+/WETH)  | Mainnet (ETH)                         | [Nethermind (Aug 2026)](/audits/v3-nethermind-stakedao-fluid.pdf) |
| Lido (wstETH)          | Mainnet (ETH), Optimism (ETH)         | [yAudit strategies (Apr 2026)](/audits/v3-strategies-yaudit.pdf), [yAudit follow-up (Apr 2026)](/audits/v3-strategies-yaudit-followup.pdf) |
| Ether.fi (weETH)       | Mainnet (ETH)                         | [yAudit strategies (Apr 2026)](/audits/v3-strategies-yaudit.pdf) |
| Frax (sfrxETH)         | Mainnet (ETH)                         | [yAudit strategies (Apr 2026)](/audits/v3-strategies-yaudit.pdf) |
| InfiniFi (siUSD)       | Mainnet (USDC)                        | [yAudit strategies (Apr 2026)](/audits/v3-strategies-yaudit.pdf) |
| Yearn (yvUSD)\*        | Mainnet (USDC)                        | [Nethermind (Feb 2026)](/audits/v3-nethermind.pdf), [yAudit (Mar 2026)](/audits/v3-yearn.pdf) |
| Morpho Vaults V2 (Steakhouse, Gauntlet, Yearn OG, Re7, KPK) | Base (USDC), Optimism (ETH) | Covered by the Fluid audits above (same ERC-4626 adapter) |

\* Yearn’s yvUSD held iUSD in the past but no longer does.

{/* Check this table against the adapters registered on the vaults before each release. */}

### Continuous MYT strategy audits

Alchemix has a **long-term partnership with Nethermind**. Every new yield strategy considered for inclusion in a Mix-Yield Token (MYT) must be covered by an independent audit, by Nethermind or yAudit, before being whitelisted.

New adapter code gets its own review; a strategy that reuses an adapter already covered by one of the reports above inherits that coverage. Exposure limits are set separately through the risk-class caps.

## Internal security practices

Alongside the external audits, the team runs its own reviews:

- **Testing suites** – A large unit test suite alongside Foundry invariant suites, including invariants for individual MYT strategies.
- **Simulation & fuzzing** – Continuous mainnet-fork testing and fuzzing via Foundry to stress-test the protocol against real-world market volatility and edge cases.
- **Multi-stage code reviews** – Every line of code is reviewed by multiple internal contributors before moving to external audit.

## Real-time threat monitoring

Alchemix uses Hypernative for real-time threat detection across its contracts and dependencies. If a threat is detected, new deposits and new loans can be paused, and you can still withdraw and repay.

<PauseFlow />

In the March 2026 DolaSavings/sDOLA price-manipulation incident, before the v3 launch, Alchemix had indirect exposure through Curve liquidity pools. Hypernative detected the attacker’s preparation phase and treasury funds were withdrawn before the exploit took place, resulting in **zero losses for Alchemix**.

## Bug bounties

Our program is hosted on **Immunefi** and was relaunched for the v3 contracts.

- **Max bounty** – Up to **$150,000** for critical vulnerabilities.
- **Scope** – The core <Term id="alchemist">Alchemist</Term>, <Term id="transmuter">Transmuter</Term>, and MYT contracts, with the exclusions listed on the program page.

[View Alchemix on Immunefi →](https://immunefi.com/bug-bounty/alchemix-1/information/)

## Bridge security

### DVN coverage by chain

| Chain | Active DVNs |
| --- | --- |
| **Optimism** | LayerZero, Nethermind, Deutsche Telekom |
| **Arbitrum** | LayerZero, Nethermind, Deutsche Telekom |
| **Linea** | LayerZero, Nethermind, Deutsche Telekom |
| **Metis** | LayerZero, Nethermind |

### Security properties

- **2-of-3 DVN confirmation (Metis uses 2-of-2)** – No single messaging provider can approve a bridge transaction unilaterally. An attacker would need to compromise 2 of the 3 independent DVNs simultaneously to forge a message.
- **DAO-controlled DVN list** – AlchemixDAO owns all bridge contracts and can swap out DVNs without taking the system offline. Compromised or misbehaving validators can be replaced via governance.
- **Ethereum supply ceiling (ALCX)** – ALCX is minted only on Ethereum and locked there when bridged, so ALCX supply on other chains can never exceed what is locked on Ethereum. alUSD and alETH are minted on each chain by that chain’s Alchemist, and their remaining bridge routes are bounded by the rate limits below.
- **Rate limits & bridge capacity** – Each asset/chain pair has a 24-hour rate limit.
- **Pinned libraries** – Libraries are pinned to versions that are known to be safe.
- **xERC20 compatibility** – Our tokens are xERC20 compatible on L2s, which means we can set rate limits and pause bridging from our contracts directly. Rate limits are set per governance.
- **xERC20 limits** – xERC20 limits are set and maintained by the multisig that owns the token on each chain.

:::warning alAsset bridging is being wound down
[AIP-124](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x44b245b8062c89552ec623e291f9c6216062893d837c11767b9bd20086354cf8) deprecates alUSD and alETH bridging. [The Alchemix Bridge](./risks.md#the-alchemix-bridge) on Risk Considerations lists the routes that are still open.
:::

## Governance & protocol changes

Protocol changes go through DAO governance (Snapshot vote, multisig execution). Management actions on the MYT vault additionally use an on-chain submit-and-execute two-step; Alchemist and Transmuter parameter changes are executed directly by the admin multisig.

Of the Alchemist, Transmuter, and MYT vault contracts, only the Alchemist can be upgraded.

| Contract | Upgradeability |
| --- | --- |
| **[Alchemist](/dev/alchemist/alchemist-contract)** | Upgradeable proxy. The ProxyAdmin is held by the v3 admin multisig, acting under DAO governance |
| **[Transmuter](/dev/transmuter/transmuter-contract)** | Not upgradeable; code fixed at deployment |
| **[MYT vaults](/dev/myt/myt-contract)** | Not upgradeable; code fixed at deployment |
| **alAsset tokens** | Not upgradeable on Ethereum. Upgradeable proxies on Optimism, Arbitrum, and Base |

- **Two-step confirmation** – Management actions on the MYT vault, such as adding a strategy or raising a cap, must be submitted in one call and executed in a second, and the parameters of both must match. This double confirmation guards against mistaken or malformed changes.
- **Timelock durations** – The MYT vault inherits Morpho Vault V2’s timelock system, but all timelock durations are currently set to zero, so there is no enforced waiting period between submitting and executing a change. Governance can raise these durations on-chain if a delay is ever needed.
- **Guardian role** – On Ethereum, Optimism, and Arbitrum, the Guardians are that chain’s DAO multisig (3-of-7) and seven individual contributor wallets. On Base, the Guardians are the v3 admin multisig and the same seven wallets. Any Guardian can pause and unpause deposits and new loans in an emergency. A Guardian cannot change protocol parameters, access funds, or affect withdrawals, repayments, or liquidations, so the role is a circuit breaker only.

## Learn more

- [FAQ](../faq.md)
- [Alchemix GitHub](https://github.com/alchemix-finance)
- [Audit archive (v2 era)](https://v2-docs.alchemix.fi/resources/audits-and-reports)
