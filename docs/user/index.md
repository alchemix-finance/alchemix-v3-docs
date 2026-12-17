---
hide_title: true
title: Introduction
description: "Alchemix is a protocol for saving, borrowing, and earning fixed-yield returns."
---

import AlchemixStat from "@site/src/components/AlchemixStat";
import PageBanner from "@site/src/components/PageBanner";
import StatStrip from "@site/src/components/StatStrip";

<PageBanner title="Alchemix v3" />

Alchemix is a protocol for saving, borrowing, and earning fixed-yield returns. Building on the <Term id="self-repaying-loan">self-repaying loan</Term> it introduced in 2021, v3 combines these three functions in one app. The protocol currently secures <AlchemixStat name="tvl" /> in total value locked.

[Explore the Quick Start guide →](./quick-start.md)

## 1. Grow savings with vaults

Deposit ETH or USDC into a vault to receive <Term id="myt">Mix-Yield Tokens (MYT)</Term>. Each MYT represents a share of a portfolio of yield strategies chosen by the Alchemix DAO and is rebalanced over time. Yield accrues continuously and is reflected in the redemption value of MYT.

<StatStrip items={[
{ label: "Asset types", value: "ETH, USDC" },
{ label: "Strategy", value: "Diversified, tuned for risk-adjusted returns" },
{ label: "Lock-up", value: "None. Large withdrawals can wait on vault liquidity" },
]} />

[Learn more about Vaults and MYT →](./earn/mix-yield-token.md)

[Mixed Yield tutorial →](./earn/mixed-yield.md)

## 2. Access credit with self-repaying loans

Need liquidity but don’t want to sell your assets? Borrow Alchemix’s synthetic counterpart of your deposit. Scheduled redemptions pay the balance down from your collateral while the collateral keeps earning.

<StatStrip items={[
{ label: "Borrowable asset", value: "alETH or alUSD" },
{ label: "Maximum LTV", value: "90% of collateral" },
{ label: "Interest", value: "None" },
{ label: "Liquidations", value: "MYT loss only, not ETH or USDC price swings" },
{ label: "Early repayment", value: "Optional at any time" },
]} />

[Learn more about Self-Repaying Loans →](./borrow/self-repaying-loans.md)

[Take a Loan tutorial →](./borrow/take-a-loan.md)

## 3. Lock in fixed returns with the Transmuter

Deposit alETH or alUSD and, after a fixed term, redeem an equivalent amount of the underlying asset. The rate is locked at deposit. If alUSD trades at 0.98 USDC with a three-month term, the annualized return is roughly 8%.

<StatStrip items={[
{ label: "Deposit asset", value: "alETH or alUSD" },
{ label: "Returns", value: "Fixed rate, locked at time of deposit" },
{ label: "Peg stability", value: "Arbitrage keeps alAssets near parity" },
]} />

[Learn more about the Transmuter and Redemptions →](./earn/transmuter.md)

[Fixed Yield tutorial →](./earn/fixed-yield.md)

## Learn more

- [Alchemix app](https://alchemix.fi)
- [Risk Considerations](./trust/risks.md)
- [Glossary](./glossary.md)
- [FAQ](./faq.md)

:::info v3 vs v2
This documentation covers **Alchemix v3**. If you are looking for information on legacy v2 contracts, visit the [Legacy Docs](https://v2-docs.alchemix.fi/).
:::
