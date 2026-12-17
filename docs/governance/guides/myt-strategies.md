---
sidebar_position: 3
hide_title: true
title: MYT Launch Strategies
description: "MYT strategies are classified Conservative, Moderate, or Aggressive, and each classification caps how much of an MYT they can occupy."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="MYT Launch Strategies" />

Strategies receive risk classifications, and risk classifications create caps on MYT makeup. The available classifications are Conservative, Moderate, and Aggressive.

Every strategy is also independently audited before it is whitelisted into an MYT. The [strategy audit coverage table](/user/trust/security#strategy-audit-coverage) lists the report covering each live strategy.

The general approach to classification is based on the table below.

| Classification level | Wrap/unwrap approach | Pricing approach | Duration risk                | Other factors |
| :------------------- | :------------------- | :--------------- | :--------------------------- | :------------ |
| **Conservative (1)** | Contract             | Fundamental      | None or Utilization or Async | None          |
| **Moderate (2)**     | Dex\*                | External\*       | MultiWeek\*                  | None          |
| **Aggressive (3)**   | Dex\*                | External\*       | MultiWeek\*                  | Discretion    |

\* One of these is enough to classify a strategy as Moderate.

## Classifying a strategy

Generally, a strategy is only classified as “Conservative” if it meets all three requirements of Contract wrap/unwraps, Fundamental pricing, and “No” or “Utilization duration” risk rating, with no other factors that would make it riskier.

A strategy is classified as Moderate if it depends on a DEX to enter or exit, or on an externally priced oracle, or can lock withdrawals for a period. An Aggressive strategy meets the Moderate criteria and carries an added risk factor, such as a newer or less proven strategy.

As an example, if a strategy unwrap is “Contract”, pricing approach is “Fundamental”, and duration risk is “MultiWeek”, it would be classified as Moderate. If the strategy is also newer and less proven, it could be bumped up to Aggressive.

## Risk caps

Caps for each level are set per chain. With these caps, users can set their LTV to minimize liquidation risk due to Aggressive and/or Moderate risk strategies. The [risk caps](/user/earn/mix-yield-token#risk-caps) table in the user docs is the canonical copy of these values, read live from each chain’s contracts.

## Context for each column

### Wrap/unwrap approach

This is how you enter or exit the strategy, Contract or Dex. The typical approach is through the contract directly, however some strategies require using a dex, which introduces additional risk due to third party dependencies and potential dex manipulation.

### Pricing approach

This is how the strategy is priced - Fundamental Oracle, or Externally-Priced Oracle. A Fundamental Oracle reads the quantity of backing in a yield strategy and compares it to the quantity of outstanding yield token to determine price. This is more secure because it does not rely on externally determined prices, which could be subject to manipulations we’ve seen throughout DeFi in the past.

A traditional oracle, by contrast, prices based on a number of factors which may include CEX prices, DEX prices, etc. The ideal approach is to prioritize strategies that can be priced using fundamental oracles wherever possible.

### Duration risk

This is the risk that you may not be able to withdraw from the strategy immediately - None, Utilization, Async, or MultiWeek.

- **None** – You can be expected to withdraw from the strategy at all times.
- **Utilization** – There may be periods when liquidity is unavailable for withdrawal, but these are generally not expected to last long.
- **Async** – There is a standard delay between requesting a withdrawal and being able to withdraw.
- **MultiWeek** – There are expected situations where withdrawal would not be possible for weeks at a time.

### Other factors

Can include factors such as the age of the strategy, confidence in the team, unique mechanisms, etc. This column can ONLY be used to classify a strategy as riskier than it otherwise would be, NOT to reduce a risk classification.

## Learn more

- [Risk Considerations](/user/trust/risks)
- [Contract Roles](./contract-roles.md)
