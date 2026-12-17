---
sidebar_position: 1
hide_title: true
title: Risk Considerations
description: "Who carries which risk in Alchemix v3, from liquidation to bridging, and what you can do about each."
---

import PageBanner from "@site/src/components/PageBanner";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";

<PageBanner title="Risk Considerations" />

Every DeFi protocol involves tradeoffs. This section breaks down who controls what in the Alchemix v3 stack, the various risks and counterparties that make up the Alchemix system, and how different failure scenarios are handled.

<p className="alx-hint">Show risks for</p>

<Tabs className="alx-role-tabs" queryString="for">
<TabItem value="myt-depositors" label="MYT depositors">

| Risk | What you can do |
| --- | --- |
| [MYT loss](#myt-loss--price-reported-correctly) | Monitor which yield strategies make up the MYT you hold |
| [Delayed unwrapping](#myt-losses--delayed-unwrapping) | Consider the unwrap time before buying <Term id="alasset">alAssets</Term> to transmute |
| [Strategy price reported incorrectly](#myt-loss--price-reported-incorrectly) | – |

</TabItem>
<TabItem value="borrowers" label="Borrowers">

| Risk | What you can do |
| --- | --- |
| [Liquidation](#alchemist-borrowers) | Use a conservative <Term id="ltv">LTV</Term> based on the risk levels of the strategies in each MYT |
| [Redemptions and redemption fees](#alchemist-borrowers) | Understand the <Term id="redemption-rate">redemption rate</Term> |
| [MYT loss](#myt-loss--price-reported-correctly) | Monitor which yield strategies make up the MYT you hold |
| [Strategy price reported incorrectly](#myt-loss--price-reported-incorrectly) | Repay some debt or unwind |

</TabItem>
<TabItem value="liquidity-providers" label="Liquidity providers">

| Risk | What you can do |
| --- | --- |
| [alAsset price moves](#liquidity-providers) | Hedge alAsset exposure by using the Transmuter, or by being a depositor within Alchemix |

</TabItem>
<TabItem value="transmuter-users" label="Transmuter users">

| Risk | What you can do |
| --- | --- |
| [MYT loss](#myt-loss--price-reported-correctly) | Monitor which yield strategies make up the MYT you hold |
| [Delayed unwrapping](#myt-losses--delayed-unwrapping) | Consider the unwrap time before buying <Term id="alasset">alAssets</Term> to transmute |
| [Global bad debt](#transmuter-users) | Proceed with the claim at the reduced rate, or wait until the <Term id="alchemist">Alchemist</Term> is re-collateralized |
| [Transmuter capacity](#transmuter-and-alchemist) | Verify there is space in the Transmuter before buying alAssets |
| [Strategy price reported incorrectly](#myt-loss--price-reported-incorrectly) | Withdraw, or wait for resolution |

</TabItem>
<TabItem value="alasset-holders" label="alAsset holders">

| Risk | What you can do |
| --- | --- |
| [Market depeg of MYT assets](#myt-arbitrage--large-depeg-of-myt-assets), if you buy or sell alAssets during the depeg | Consider the unwrap time before taking new loans or buying alAssets to transmute |
| [Bridge wind-down](#the-alchemix-bridge) | Check which routes are open before you bridge |

</TabItem>
<TabItem value="dao" label="DAO and ALCX holders">

| Risk | What you can do |
| --- | --- |
| [Protocol losses](#dao-and-alcx-holders) | – |

</TabItem>
</Tabs>

## Counterparties

Know who else is in the system, and where you sit in it. Alchemix has a few primary counterparties:

### MYT depositors

<Term id="myt">MYT</Term> Depositors provide collateral to and are thus exposed to the yield strategies that make up the MYT. If the MYT suffers a loss, that loss is distributed to all MYT Depositors. MYT Depositors are encouraged to monitor which yield strategies make up the MYT they are holding to ensure the exposure is in line with their own strategy.

### Alchemist borrowers

Borrowers supply MYT to the <Term id="alchemist">Alchemists</Term> to take <Term id="alasset">alAsset</Term> loans. Unless a depositor also wishes to act as a liquidity provider, they will typically swap their alAsset to another asset soon after taking the loan. Therefore, they are not exposed to the price of alAssets over time.

The primary risks a borrower takes are liquidation risk and redemption risk.

**Liquidation risk**

If the MYT suffers a loss then the <Term id="ltv">LTV</Term> of a borrower’s position may increase beyond the maximum LTV. Each Alchemist has a set liquidation LTV at which the user’s position is eligible for liquidation.

A liquidation first repays any <Term id="earmarked-debt">earmarked debt</Term> from collateral and stops there if that brings the position back under the threshold. Otherwise it uses collateral to repay debt, and pays the liquidator, until the user’s position is down to the target LTV. If the debt exceeds the collateral, or the whole Alchemist is under its global minimum, the whole position is liquidated. See [How a liquidation runs](../borrow/liquidations.md#how-a-liquidation-runs).

As described in [MYT strategy pricing](../../governance/guides/myt-strategies#pricing-approach), Conservative risk strategies are valued by the protocol they deposit into, with no price feed. This means only the underlying value of the strategy matters, not the dex or market price of the strategy token.

Therefore, liquidation with these strategies can only occur if the contract loses value due to an exploit or other form of loss, NOT due to dex pricing or dex manipulation. This means that liquidation risk due to Conservative risk assets is significantly lower than Aggressive and Moderate risk assets.

Users can mitigate liquidation risk by using a conservative LTV based on the risk levels of the strategies that make up each MYT. On Ethereum, Moderate risk strategies are capped at <RiskCap tier="moderate" /> of an MYT, and Aggressive strategies at <RiskCap tier="aggressive" /> (see the [risk caps](../earn/mix-yield-token.md#risk-caps) table for each chain).

If the liquidation LTV is 95% and Moderate and Aggressive risk strategies make up 60% of the MYT, then a user can take a 36% LTV. In this scenario, even if all of the Moderate and Aggressive risk strategies suffer 100% losses, the user will still have a 90% LTV and therefore not be subject to liquidation. The two caps add up, and the live share can sit above a cap, so work from the live composition of your MYT.

#### Example: your LTV after a loss in the MYT

<LossExplorer />

**Redemption rate**

Borrowers experience redemptions as <Term id="transmuter">Transmuter</Term> deposits mature, after any MYT the Transmuter already holds is used. Borrowers should understand the [redemption rate](../borrow/redemption-rate.md), which effectively will deleverage the user over time while also charging redemption fees.

Apart from MYT strategy losses and liquidation, borrowers face losses in two ways: from redemption fees, and from selling alAssets below par. The yield the users earn in the system is expected to offset these losses, but in extreme conditions, with low alAsset prices and high redemption rates, loans can be less profitable or even unprofitable.

Alchemix moves slowly, and more slowly at lower LTVs. If you would rather not watch a position, open it at a conservative LTV.

### Liquidity providers

alAsset liquidity providers are exposed to price fluctuations of alAssets. They create the liquidity for users to sell their alAssets for other tokens. alAssets can only be redeemed for underlying collateral in three ways:

1. **Loan repayment** (instant, 1 alAsset = 1 asset, unearmarked debt only)
2. **Selling through a liquidity pool** (instant, price will fluctuate)
3. **Depositing in the Transmuter** (timeline is determined at time of deposit, 1 alAsset = 1 asset worth of MYT)

A liquidity provider / alUSD holder that does not have an Alchemix position in a yield strategy does not have option 1 at their disposal. A liquidity provider has three primary steps to consider when providing liquidity:

- Price / balance of liquidity pool when entering the pool
- Yield earned from providing liquidity over the life of the liquidity provision
- Price / balance of liquidity pool when leaving the pool

If the balance of the pool moves favorably for the LPer over time, they can earn yield as well as a net positive slippage from the difference between their exit and entry position. If the balance of the pool moves unfavorably, then the net negative slippage would be subtracted from the yield earned during their liquidity provision over time.

A user can hedge alAsset exposure by using the Transmuter, or by being a depositor within Alchemix. If the alAsset pool shifts less favorably for the depositor/LPer, they can withdraw alUSD instead of stablecoins for a bonus positive slippage and repay their debt.

:::info alAsset depeg scenarios
There are scenarios where alAssets may temporarily depeg or depeg for a longer period of time. LPers should understand future outcomes in both scenarios - see sections below for MYT losses. LPers especially should understand what conditions may result in temporary alAsset depegs vs more long-term depegs so they can re-evaluate their positions accordingly.
:::

### Transmuter users

Transmuter users will deposit alAssets with a promised timeline at which they can claim MYT tokens in exchange for burning their alAssets. The value of the MYT is priced based on the combination of all strategies in the MYT.

Some strategies may be less liquid or have duration-based exits. This means that while the Transmuter user may be able to claim 1 ETH/USDC worth of MYT per 1 alETH/alUSD they deposit, the 1 ETH or 1 USDC may not be immediately available to be unwrapped from the MYT itself.

Additionally, all Transmuter users are exposed to the global collateralization of the Alchemist. Should the Alchemist detect global bad debt (the alAssets issued are worth more than the collateral locked against debt plus the MYT held by the Transmuter), then all Transmuter claims will be distributed pro-rata based on the bad debt ratio. The user can choose whether to proceed with the claim (accepting the reduced MYT distribution), or wait to claim until the Alchemist is re-collateralized.

Lastly, exiting the Transmuter prior to completion of the Transmuter timeline will result in a fee on any untransmuted assets, meaning you can exit a Transmuter position early, but not without restrictions.

### DAO and ALCX holders

The DAO may be forced to sell assets, including ALCX, if needed to cover protocol losses in some scenarios.

## MYT losses & delayed unwrapping

The sections below apply to users with Alchemix loans. For users simply holding the MYT, there are two primary risks:

- Some strategies may have a time delay on when withdrawal is possible, and the DAO is ultimately responsible for ensuring there is underlying asset available to withdraw from the MYT. Thus, users may not always be able to immediately withdraw USDC or ETH from the respective MYTs.
- If an MYT suffers a loss, MYT users will suffer the same loss pro-rata (ie, if a strategy that makes up 10% of the MYT suffers a 50% loss, then all MYT users will experience a 5% loss.)

### MYT arbitrage: large depeg of MYT assets {#myt-arbitrage--large-depeg-of-myt-assets}

Most strategies are valued by the protocol they deposit into. This means that prices are determined by the underlying assets for each strategy, rather than the market price of the strategy token.

The strategies that hold wstETH, sfrxETH or weETH use an external price feed instead. On Ethereum, the wstETH strategy uses the stETH/ETH market price and the sfrxETH strategy uses a frxETH/ETH price from Curve and Uniswap pool data, so a market depeg of either token lowers the MYT price and can move positions toward liquidation.

Transmuter users receive MYT tokens, not underlying, from the Transmuter. If the MYT is composed of assets that are not immediately withdrawable, users may require reduced alAsset prices to consider transmutation worthwhile.

If the assets that make up the MYT depeg significantly on the open market (DEXes and CEXes), then it could result in a more significant temporary depeg due to perceived arbitrage in the system - however, for strategies valued by what they unwrap to, the system will not suffer any losses in this scenario. Strategies valued at a market price (above) do lower the MYT price and can cause liquidations.

Otherwise, the only losses/profits will be between users (LPers, arbitrageurs, Transmuter users, borrowers) who elect to buy/sell alAssets during this period.

<details>
  <summary>Example</summary>

stETH can typically be unwrapped into 1 ETH, but sometimes there is a delay in how long this unwrap takes. For this reason, stETH may trade on the open market for less than 1 ETH.

For this example, we can assume the MYT is made up entirely of stETH, valued at what it unwraps to (1 ETH) instead of its market price. The live wstETH strategy on Ethereum uses the market price, so this example shows the other case. stETH has a withdrawal queue of 30 days, and thus is trading at 0.96 ETH.

Next, someone with a lot of stETH decides they can’t wait 30 days for their ETH, and sells it all now. stETH depegs down to 0.8 ETH per stETH. The following events occur:

1. No liquidations occur, as the MYT is still priced at 1 ETH per stETH, thus 1 MYT = 1 ETH.
2. Users may wish to arbitrage Alchemix, as they believe the MYT is mispriced, however, they cannot deposit stETH directly to the MYT. Thus, they deposit ETH:
   - They now have a share of the MYT
   - However, the MYT is now comprised of both ETH and stETH, thus the perceived value has moved closer to the fundamental value of 1:1
3. The users who obtain MYT by depositing ETH can now take an Alchemix loan of alETH. In their mind, they are collateralizing 0.8 ETH of real value to mint up to 0.9 alETH, thus they will mint alETH and sell it, likely until alETH drops to 0.8 ETH or even lower
4. As of now these users have generated no profit - they need to exit the system to generate profit. The only approaches they can take are:
   - Repay their loan with MYT - not viable, as the only way to get MYT is to deposit ETH, and they sold their loan for much less than 1 ETH per 1 alETH!
   - Repay their loan with alETH - not useful, as they just sold alETH!
5. Thus, the user is now in the system with no profitable way - at best, they can reverse their actions
6. stETH is still worth 1 ETH fundamentally, and thus as the dex price recovers, the price of the alAsset will also recover
7. The alAsset may still suffer some weakness in market pricing while the stETH withdrawal queue is at 30 days. Borrowers may not wish to take new loans, and Transmuter users will need to consider this additional unwrap time when purchasing alETH to transmute to MYT.

</details>

### MYT loss: price reported correctly {#myt-loss--price-reported-correctly}

In some cases, a strategy may suffer a loss (due to an exploit or another reason) which means the MYT is truly fundamentally worth less than it was previously. In this scenario, the system checks users LTVs and makes users eligible for liquidation when they exceed the liquidation LTV set in the system.

<details>
  <summary>How each counterparty is affected</summary>

**Borrowers** – If the losses are too severe or too rapid, liquidations may not properly trigger. In this scenario, users may end up with bad debt (user debt is worth more than user collateral).

**Transmuter users** – If this results in global bad debt (the alAssets issued are worth more than the collateral locked against debt plus the MYT held by the Transmuter), then Transmuter claims are scaled down. Each claim checks the Alchemist’s collateralization at the moment it is made and, while backing is short, pays out pro-rata to the bad debt ratio. New deposits and loans on the Alchemist are also rejected while the shortfall persists.

Ie, if the Alchemist is 90% collateralized, then Transmuter claims will only distribute 0.9 ETH worth of MYT for each 1 alETH transmuted. Users have the choice to trigger the claim, or wait until the Alchemist is re-collateralized to claim at 1:1.

</details>

### MYT loss: price reported incorrectly {#myt-loss--price-reported-incorrectly}

Incorrect pricing is the least expected risk in the Alchemist, but it can happen. If a strategy is reporting an invalid price that is higher than the actual value of the strategy (ie, the strategy suffers a loss but the loss is not reported to the MYT), then <Term id="guardian">Guardians</Term> will need to step in and pause deposits and new loans in the Alchemist so that no additional collateral is added to the Alchemist.

<details>
  <summary>How each counterparty is affected</summary>

**DAO** – The DAO, acting through the Allocator, may choose to de-allocate from the defunct strategy on a case-by-case basis. De-allocating realizes the loss in the MYT, which can make positions eligible for liquidation and raise the bad debt ratio. Depending on the nature of the loss, this may not always be the best option.

**Borrowers** – In this scenario borrowers may be in a state where they should be liquidated, but are not yet. They may wish to repay some debt or unwind their position to avoid liquidation when the price updates, or they may wish to do nothing if their position is already in a state of bad debt (ie, they have essentially profited by the failure in pricing).

**Transmuter users** – Transmuter users may want to withdraw from the Transmuter and sell their alAssets, or wait for resolution. If they make a claim on the Transmuter, they will receive 1 asset worth of MYT, but this is according to the incorrect pricing. Thus, regardless of whether the pricing has been updated or not, they will be receiving potentially less than one asset worth of MYT per 1 alAsset redeemed, and thus may wish to wait for proper recollateralization.

**MYT depositors** – Existing MYT depositors will suffer the loss, but arbitrageurs may seek to deposit ETH to the MYT to mint alAssets with mispriced collateral.

**Arbitrageurs** – Even so, depositing ETH to the MYT is risky as many other users will be seeking to withdraw from the MYT, so there is no guarantee the arbitrageur can access their ETH after minting debt, especially because the Alchemist does not allow a repay in the same block as a mint, or a mint in the same block as a repay.

</details>

## Alchemix on Layer 2

### The Alchemix Bridge

:::warning alAsset bridging and Arbitrum are being wound down
[AIP-124](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x44b245b8062c89552ec623e291f9c6216062893d837c11767b9bd20086354cf8) passed on September 17, 2026. It deprecates alUSD and alETH bridging and winds down v3 on Arbitrum, with each chain’s alAssets becoming independent of the others. Ethereum’s alUSD and alETH routes closed on October 26, 2026, and Arbitrum’s routes to Linea and Metis on October 29, so alUSD and alETH can now only be bridged into Optimism. Every ALCX bridge route is still open, including Base. Deposits and new loans on Arbitrum have been paused since November 5, 2026.
:::

The Alchemix Bridge is a custom implementation of the LayerZero OFT standard for cross-chain messaging. [Bridge security](./security.md#bridge-security) on the Security & Audits page lists the DVNs, rate limits and other safeguards.

**Bridgeable assets**

| Asset | Minting chains | Notes |
| --- | --- | --- |
| **ALCX** | Ethereum only | Minted exclusively on Mainnet; L2 supply is purely bridge-derived |
| **alUSD** | Ethereum, Optimism (Arbitrum paused) | Minted and burned by the Alchemist and Transmuter on those chains; Linea and Metis hold bridged supply only |
| **alETH** | Ethereum, Optimism (Arbitrum paused) | Minted and burned by the Alchemist and Transmuter on those chains; Linea and Metis hold bridged supply only |

Repaying debt and depositing into the Transmuter are possible on Ethereum, Optimism, and Arbitrum, where an Alchemist and Transmuter are deployed. Each Alchemist only accepts alAsset repayments and Transmuter deposits up to the amount it has itself issued, so alAssets bridged in from another chain may exceed what can be burned there. More context on the bridging system can be found in [AIP-120](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0xc1712a76c189e1188118e18a1ed90182360638f5ba7476ce36aa7f1ad4dc5347).

Base is a separate market. Its alAsset, [alUSDb](../protocol/alassets.md#alusdb-on-base), is minted and burned only on Base and cannot be bridged. alUSD that reached Base through the bridge cannot repay alUSDb debt or enter the Base Transmuter.

### Transmuter and Alchemist

The Alchemist behaves the same on L2 as on Mainnet. The Transmuter (on all chains), however, has a maximum deposit cap, set per asset and chain, and it cannot hold more than the Alchemist on that chain has issued and not yet burned.

Users should always verify there is adequate space in the Transmuter they intend to use prior to purchasing alAssets.

## Security & audits

All core Alchemix v3 contracts have been audited by external security firms, and a bug bounty program is active on Immunefi with a maximum payout of $150,000. New MYT strategies are independently audited, by Nethermind or yAudit, before being whitelisted. Beyond audits, the protocol is monitored in real time by Hypernative, and any [Guardian](./security.md#governance--protocol-changes) can pause new deposits and loans if suspicious on-chain activity is detected.

[Full audit reports, bounty details, and security practices →](./security.md)

## Learn more

- [Contract Roles](../../governance/guides/contract-roles)
