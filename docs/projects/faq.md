---
sidebar_position: 10
hide_title: true
title: Integrator FAQ
description: "Teams evaluating an Alchemix v3 integration get answers on chains, liquidation, audits, alAsset pricing, forking and partner support."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Integrator FAQ" />

Answers to the questions we hear most from projects, protocols, and treasuries evaluating an Alchemix v3 integration. For end-user questions, see the [user FAQ](/user/faq).

<Faq q="What is Alchemix v3, in one paragraph?">

Alchemix v3 is a protocol for saving, borrowing, and earning fixed-yield returns. Users deposit ETH or USDC into a Mix-Yield Token (MYT), a DAO-curated basket of yield strategies, and can borrow synthetic alAssets (alETH or alUSD) against it at up to 90% LTV with 0% interest. Debt is repaid automatically by scheduled Transmuter redemptions drawn from the collateral, with no monthly payments, while the collateral keeps earning yield.

[Learn more about how Alchemix works →](/user)

</Faq>

<Faq q="Which assets and chains does v3 support?">

v3 accepts ETH and USDC deposits and issues alETH and alUSD against them. The protocol is live on Ethereum Mainnet, Optimism, and Base. Base runs as a separate USDC-only market that issues its own alAsset, alUSDb, which cannot be bridged.

[AIP-124](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x44b245b8062c89552ec623e291f9c6216062893d837c11767b9bd20086354cf8) approved deprecating alAsset bridging and winding down v3 on Arbitrum. Both Arbitrum Alchemists have had deposits and loans paused since November 5, 2026. The Alchemix Bridge routes for alUSD and alETH were removed on Ethereum on October 26, 2026 and on Arbitrum on October 29, 2026, so alUSD and alETH can now only move into Optimism. ALCX bridge routes are still live, including Base.

An up-to-date list of networks is always visible in the [app](https://alchemix.fi).

</Faq>

<Faq q="How is v3 different from v2?">

The maximum LTV rose from 50% to 90%, collateral is now pooled in the Mix-Yield Token instead of single-strategy vaults, and the Transmuter moved to fixed-duration redemptions with known maturity dates. Existing v2 positions were migrated to v3 in April 2026.

[Read the migration record →](/user/resources/v3-migration)

</Faq>

<Faq q="Can users be liquidated?">

Not by a move in the price of ETH or USDC. Debt is denominated in the same asset as the collateral (like-kind borrowing), so a move in that asset’s price does not change a position’s LTV. Liquidation is only possible if the MYT itself loses backing, for example through a strategy exploit, and a position crosses the 95% liquidation threshold, which sits above the 90% borrowing cap.

[Learn more about liquidations →](/user/borrow/liquidations)

</Faq>

<Faq q="What can integrators actually build on?">

The main integration surfaces are:

- **MYT** – an ERC-4626-based yield token that wallets, aggregators, and treasuries can hold or route deposits into.
- **alAssets** – synthetic tokens with dedicated Chronicle Labs price feeds, usable as collateral or in liquidity pools on external protocols.
- **The Transmuter** – fixed-term 1:1 redemptions that create predictable, bond-like yield for treasuries and structured products.

[Explore the use cases →](/projects/why-integrate/use-cases)

</Faq>

<Faq q="How are alAssets priced by external protocols?">

Each alAsset has a dedicated oracle feed provided by Chronicle Labs. This lets money markets and other protocols verifiably price alUSD and alETH, so they can be listed as productive collateral rather than only traded on DEXs.

[Learn more about alAssets across DeFi →](/user/protocol/alassets#using-alassets-across-defi)

</Faq>

<Faq q="Is Alchemix v3 audited?">

Yes. The v3 codebase was reviewed by Spearbit/Cantina, Nethermind, yAudit, an Immunefi audit competition, and independent researcher aleph_v, alongside an in-house testing suite. Every new MYT strategy is independently audited, by Nethermind or yAudit, before whitelisting.

The protocol is monitored in real time by Hypernative, any Guardian can pause new deposits and loans, and an Immunefi bug bounty of up to $150,000 is active. A Guardian cannot change parameters or access funds, and pauses never block withdrawals, repayments, or liquidations.

[Full audit reports and security practices →](/user/trust/security)

</Faq>

<Faq q="Can we fork Alchemix v3?">

The v3 codebase is source-available under the Business Source License (BUSL) 1.1, so production deployments require a license agreement. The Friendly Fork Initiative provides that path: approved teams receive a commercial license, chain exclusivity for their target ecosystem, and direct technical advisory in exchange for revenue share and alignment with the Alchemix DAO.

[Read the Friendly Fork terms →](/projects/how-to/friendly-fork)

</Faq>

<Faq q="What marketing support do partners get?">

Partners get a BD lead for launch coordination, co-authored announcements and threads, invitations to community events such as Fireside chats and X Spaces, and access to brand assets and templates.

[See co-marketing and BD support →](/projects/support/co-marketing)

</Faq>

<Faq q="How do we start a conversation?">

Fill in the [partnership interest form](https://docs.google.com/forms/d/1QxQ2fjYckzqoAFAEY9xYXpXdw6zb4Z6o5NaIiUVhQlE/viewform), or reach the team directly in the [Alchemix Discord](https://discord.gg/alchemix). For Friendly Fork inquiries you can also contact our Partnerships Lead on Telegram: **@Ov3rkoalafied**.

[Apply to partner →](/projects/contact/apply-to-partner)

</Faq>

## Learn more

- [Getting Started](./how-to/getting-started.md)
