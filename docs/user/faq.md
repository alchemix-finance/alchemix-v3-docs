---
hide_title: true
title: FAQ
description: "Short answers on alAssets, chains, Mixed and Fixed Yield, loans, liquidation, fees, and who controls Alchemix v3."
---

import PageBanner from "@site/src/components/PageBanner";
import { FeeValue, FeeRange } from "@site/src/components/FeeValue";

<PageBanner title="FAQ" />

Use this page as a quick lookup for the questions we hear most often. It explains core ideas, such as borrowing limits, <Term id="earmarked-debt">earmarked debt</Term>, the <Term id="redemption-rate">redemption rate</Term>, and how they show up in the app.

## Basics

<Faq q="What is an alAsset?">

An <Term id="alasset">alAsset</Term> is the synthetic token you borrow from Alchemix.

- alUSD mirrors USDC.
- alETH mirrors ETH.

They track their underlying asset but can trade below, or in rare circumstances above, 1:1 on the open market.

[Learn more about alAssets →](./protocol/alassets.md)

</Faq>

<Faq q="Which chains is Alchemix v3 on?">

Alchemix v3 is live on Ethereum, Optimism, and Base. Base is a separate market with its own alAsset, [alUSDb](./protocol/alassets.md#alusdb-on-base), which cannot be bridged to or from any other chain.

Deposits and new loans on Arbitrum have been paused since November 5, 2026, and the app shows the Arbitrum vaults as closed. [AIP-124](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x44b245b8062c89552ec623e291f9c6216062893d837c11767b9bd20086354cf8) deprecates alUSD and alETH bridging, and both can now only be bridged into Optimism.

[Learn more about Alchemix on Layer 2 →](./trust/risks.md#alchemix-on-layer-2)

</Faq>

<Faq q="What happened to my v2 position?">

The v2 to v3 migration completed in April 2026 and moved existing positions into the new system. Users were credited with the exact fundamental deposit value and debt recorded during the snapshot, and new v3 position NFTs were distributed to the respective owner wallets. No user action is required.

[Learn more about the v3 migration →](./resources/v3-migration.md)

</Faq>

<Faq q="Where can I see live data?">

Vault APRs appear on the Borrow page and on your Dashboard. A vault’s current redemption rate and earmarked balance sit at the top of that vault’s own page, with fuller detail under its Earmarking, Redemptions, and History tabs. Fixed-rate terms and their projected APRs are on the Fixed Yield page, under Earn → Fixed Rate.

[View live data →](https://alchemix.fi/)

</Faq>

## Earn

<Faq q="How do Mixed Yield and Fixed Yield differ?">

On the Mixed Yield page (Earn → Variable Rate), you deposit ETH or USDC into a <Term id="myt">Mix-Yield Token</Term>. Most MYTs pool capital across several yield strategies and compound automatically, with no lock-up on withdrawals. On the Fixed Yield page (Earn → Fixed Rate), you deposit alAssets, or let the app swap ETH or USDC into their alAsset form, and lock in a known return that settles on the term’s maturity date.

[Learn more about Mixed Yield →](./earn/mixed-yield.md)

[Learn more about Fixed Yield →](./earn/fixed-yield.md)

</Faq>

<Faq q="What happens if I borrow alAssets and immediately deposit them in the Transmuter?">

In this case, you interact with both sides of the system at once:

- **Borrower side** – You mint alAssets and may “pay” a market discount, assuming the alAsset is below 1:1 at the time.
- **Redeemer side** – You lock those alAssets for a fixed return and secure their full value.

Most of the time, the cost and reward cancel out, so the net effect is similar to leaving your collateral idle, if not net-negative due to fees. It can make sense when:

- The term is very short and you prefer a sure 1:1 rate on your loan compared to selling on a DEX, or;
- Liquidity is thin, and the market discount is unusually deep.

[Learn more about the Transmuter and market discounts →](./earn/transmuter.md)

</Faq>

<Faq q="Can I withdraw from the Transmuter early?">

Yes. An early exit pays out the share that has already vested in full and charges the early exit penalty on the unvested share only, which is returned to you as alAssets. The pop-up shows the exact amount before you confirm.

[Learn more about early exits →](./earn/fixed-yield.md#manage-or-exit-a-position)

</Faq>

## Borrow

<Faq q="How much can I borrow?">

You can borrow up to 90% loan-to-value (<Term id="ltv">LTV</Term>) of your deposited collateral. The exact limit is shown on each vault page.

[Learn more about LTV →](./borrow/self-repaying-loans.md#ltv-sensitivity)

</Faq>

<Faq q="How does my loan repay itself?">

Your MYT collateral grows in value as its underlying strategies earn yield. When a redemption occurs, the <Term id="transmuter">Transmuter</Term> takes a portion of that collateral, equal in value to the queued alAssets earmarked for your position, and cancels the same amount of your outstanding debt.

Transmuter positions have maturity dates, but their owners can claim earlier or later, so the timing of redemptions against your loan varies with their activity. Until a redemption takes place, your full collateral balance continues compounding, and your debt remains unchanged unless you choose to borrow more.

[Learn more about Self-Repaying Loans →](./borrow/self-repaying-loans.md)

</Faq>

<Faq q="What is earmarked debt?">

As Transmuter deposits vest, the protocol continuously reserves (earmarks) a matching amount of debt across all open loans, in proportion to each loan’s unearmarked debt. Earmarked debt stays earmarked until it is redeemed, and the collateral behind it continues earning yield until settlement. If you choose to repay an earmarked slice early, repayment must be made in MYT or the underlying asset.

[Learn more about redemptions →](./borrow/redemption-rate.md)

</Faq>

<Faq q="What is the redemption rate?">

Redemptions in Alchemix v3 deleverage your position by using collateral to repay debt without the cost of traditional interest rates. The Redemption Rate projects how quickly this occurs by comparing annualized Transmuter volume against total system debt, with a higher rate indicating faster loan clearance.

A vault page can show a live rate of 0% with a “future” rate beside it. That means MYT the Transmuter already holds, from repayments and liquidations, is covering matured redemptions, so no new debt is being earmarked. The rate steps up to the future figure once that cover is used up.

One benefit is <Term id="temporal-leverage">Temporal Leverage</Term>, where earmarked collateral continues earning yield until the moment of settlement.

[Learn more about the redemption rate →](./borrow/redemption-rate.md)

</Faq>

<Faq q="Do I ever lose yield if a portion of my debt is earmarked?">

Never. Earmarked collateral continues to earn you yield until the moment it is redeemed. This delayed settlement creates the temporal leverage, extra yield you would not receive in most other lending platforms.

[Learn more about Temporal Leverage →](./borrow/redemption-rate.md#temporal-leverage)

</Faq>

<Faq q="Is it possible to exit or repay my loan before it is fully repaid?">

Yes. You can repay your loan at any time with MYT or the underlying asset, even before it is fully self-repaid. A self-liquidation feature, which only the position owner can trigger, repays the outstanding loan from your deposited collateral and returns the remaining collateral to you in the same transaction. There are no lock-in periods and no early repayment penalty. The standard <FeeRange metric="redemption" /> (set per chain) borrower fee still applies to any earmarked portion of the debt settled from collateral.

Open the Repay tab in a vault and choose:

- alAsset to clear normal debt.
- MYT to clear earmarked or normal debt.
- ETH or USDC for convenience.

</Faq>

<Faq q="How does Flash Repay work, and why doesn’t it return my collateral?">

Flash Repay flashloans the underlying asset, buys the alAsset below 1.00, burns it to clear your debt at 1:1, and withdraws only the collateral needed to repay the flashloan. The difference stays in your position as collateral, as the recovered part of your loan cost.

The rest of your collateral stays deposited in your position, and you can take it out from the Withdraw tab, or turn on **Withdraw available collateral** in the confirmation window to have it sent to your wallet in the same transaction. [Read the full walkthrough →](./borrow/flash-repay.md)

</Faq>

<Faq q="How do I withdraw?">

Collateral has no lock-up, though a large withdrawal can wait on MYT liquidity. On the Dashboard, click **Manage** on the vault position and switch to the Withdraw tab. Withdrawing shrinks your collateral and pushes your LTV upward, so repay a little first if the amount would cross the 90% MAX LTV line. A Mixed Yield deposit without a loan sits under Mixed Yield Token Holdings on the Dashboard, where **Manage** opens a window with its own Withdraw tab.

[Learn more about withdrawing →](./borrow/withdraw.md)

</Faq>

<Faq q="When can my loan be liquidated?">

Only a fall in the value the MYT reports, such as an exploit or a strategy reporting negative returns, can push your LTV to the 95% liquidation threshold.

A liquidation then repays any earmarked debt on the position 1:1 from its own collateral, and stops there if that brings the position back under 95%. Otherwise enough additional collateral is taken to bring it back to the target ratio, at or below the 90% maximum, plus the liquidator fee, and the rest of your position is untouched.

[Learn more about liquidations →](./borrow/liquidations.md)

</Faq>

## Fees and safety

<Faq q="What fees does Alchemix charge?">

Alchemix v3 has six protocol fees, and the app adds a 0.05% fee to swaps it routes:

- **Borrower redemption fee** – <FeeRange metric="redemption" /> (set per chain) of each amount of earmarked debt that is settled, whether through a Transmuter redemption, a force-repay during liquidation or self-liquidation, or your own MYT repayment of an earmarked amount. It is charged on that amount only. The rest of your collateral and debt carry no fee.
- **MYT performance fee** – <FeeRange metric="myt" />, set per vault (a share of the gross yield generated by strategies).
- **Early exit fee** – <FeeValue metric="earlyExit" /> on Ethereum, Optimism, and Base, <FeeValue metric="earlyExit" chain="arbitrum" /> on Arbitrum (charged only on the unvested portion if you withdraw from the Transmuter queue before maturity; the vested portion is paid out in full; set per chain).
- **Transmuter fee** – <FeeValue metric="transmuter" /> (charged when claiming transmuted assets).
- **Liquidator fee** – <FeeValue metric="liquidator" /> (paid to whoever liquidates an unhealthy position, from the position’s surplus collateral in a partial liquidation and from the fee vault in a full one).
- **Ecosystem vault fee** – 20.00% of yield (charged only by the Alchemix Ecosystem ETH vault).

[Learn more about fees →](./protocol/fees.md)

</Faq>

<Faq q="What if a vault strategy loses funds?">

Loss handling is different for each participant:

- **Vault users** – If the MYT backing your collateral drops in value, the protocol can liquidate positions that exceed the liquidation LTV.
- **Transmuter users** – Redemptions continue at 1:1 unless the loss results in bad debt. In that case, you can claim a partial redemption immediately or wait until the bad debt is cleared for full value.

</Faq>

<Faq q="Who controls the system?">

Alchemix v3 is composed of several counterparties: MYT Depositors, Borrowers, Liquidity Providers, and Transmuter Users. Each of these manage specific risks including strategy losses, liquidation at high LTVs, and potential redemption fees. These systems are governed by the Alchemix DAO.

Protocol changes go through DAO governance (Snapshot vote, multisig execution). On each chain, the v3 admin multisig, a 3-of-7 Safe, holds the admin rights.

On Ethereum, Optimism, and Arbitrum, the Guardians are that chain’s DAO multisig (3-of-7) and seven individual contributor wallets. On Base, the Guardians are the v3 admin multisig and the same seven wallets. Any Guardian can pause and unpause deposits and new loans in an emergency. A Guardian cannot change protocol parameters, access funds, or affect withdrawals, repayments, or liquidations.

The system is secured by cross-chain bridge controls using multiple decentralized verification networks (DVNs), and most MYT strategies are valued by the protocol they deposit into instead of a market price.

[Learn more about security and permissions →](./trust/risks.md)

[Learn more about the admin and Guardian roles →](./trust/security.md#governance--protocol-changes)

</Faq>

<Faq q="Is Alchemix audited?">

Yes. Alchemix v3 was audited by Spearbit/Cantina, Nethermind, yAudit, Immunefi, and aleph_v, alongside an in-house security suite. A bug bounty of up to $150,000 is active on Immunefi, and the protocol is monitored in real time by Hypernative, with any [Guardian](#who-controls-the-system) able to pause new deposits and loans if suspicious activity is detected.

[Audit reports, bounty details, and security practices →](./trust/security.md)

</Faq>

## Learn more

- [Glossary](./glossary.md)
- [Quick Start](./quick-start.md)
