---
sidebar_position: 1
hide_title: true
title: Deposit into Mixed Yield
description: "How to deposit into a Mix-Yield Token vault from the Mixed Yield page, track the deposit, and withdraw it."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Deposit into Mixed Yield" />

<GuideStart videoId="RpVdpL9EZAY" videoTitle="Earn Passive Yield with Mix-Yield Tokens" />

The Mixed Yield page is where you deposit into <Term id="myt">Mix-Yield Token</Term> vaults. Most MYTs pool capital across several yield strategies and compound automatically, with no manual harvesting required.

## Prerequisites

- Connect your wallet and switch to the chain that holds the assets you plan to deposit.
- Confirm you have ETH for gas on that chain.

## Step 1: Open Mixed Yield

<Screenshot src="/img/use-passive-myt-01.png" alt="Mixed Yield page listing Mix USDC vaults sorted by Highest APR" marks={[{ x: 47.3, y: 1.8, w: 4.2, h: 5.1, label: "Earn" }]} />

Open **Earn** in the top navigation and choose **Variable Rate**, or go directly to [alchemix.fi/mixed-yield](https://alchemix.fi/mixed-yield).

## Step 2: Find your MYT

<Screenshot src="/img/use-passive-myt-02.png" alt="Mixed Yield list narrowed with the alUSD and OP Mainnet filters" marks={[{ x: 18.9, y: 33.9, w: 20.2, h: 5.4, label: "the asset and chain filters" }, { x: 69.3, y: 34.3, w: 11.8, h: 4.6, label: "Sort By" }, { x: 19.2, y: 47.9, w: 61.7, h: 16.9, label: "a vault card" }]} />

Use the asset filters (alUSD or alETH) and chain filters to narrow the list. Sort by Highest APR to list the highest rates first. Click any card to expand it.

## Step 3: Review strategy allocation

<Screenshot src="/img/use-passive-myt-03.png" alt="Expanded vault card with the Deposit tab, the asset selector, and the amount box" />

The expanded card shows the MYT’s current APR, total deposits across all users, and your own balance in the vault. The strategy breakdown sits on the right side, listing the strategies the vault is actively deployed in along with each strategy’s risk level and allocation percentage.

## Step 4: Enter a deposit amount

Stay on the **Deposit** tab inside the expanded card. Select your asset from the dropdown and type the deposit amount.

## Step 5: Confirm the transaction

Click **Deposit**. Your wallet shows the network, gas estimate, and amounts. Approve the transaction.

## Step 6: Track your deposit

<Screenshot src="/img/use-passive-myt-04.png" alt="Dashboard showing Mixed Yield Token Holdings" marks={[{ x: 19.2, y: 63.5, w: 61.7, h: 33.0, label: "Mixed Yield Token Holdings" }]} />

Return to the Dashboard and find your position under Mixed Yield Token Holdings. This is the primary view for monitoring balances across all your MYT deposits. As yield accrues the redemption value of each MYT increases automatically.

To borrow against your deposit, go to the [Borrow page](../borrow/take-a-loan.md).

## Withdraw

Deposits made on the Mixed Yield page do not appear under Open Vault Positions.

1. On the Dashboard, scroll to Mixed Yield Token Holdings.
2. Click **Manage** on the row you want. The Manage MYT Position window has Deposit and Withdraw tabs.
3. Open **Withdraw**.
4. Enter the amount.
5. Confirm.

The expanded vault card on the Mixed Yield page, under Earn → Variable Rate, has the same Withdraw tab. Choosing ETH instead of WETH adds an unwrap step to the transaction flow.

## Learn more

- [Mix-Yield Token](./mix-yield-token.md)
- [Withdraw](../borrow/withdraw.md)
