---
sidebar_position: 4
hide_title: true
title: Withdraw
description: "How to withdraw collateral from a vault position, and how withdrawing raises your LTV toward the 90% cap."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Withdraw" />

<GuideStart videoId="JWfYe6PJYZ4" videoTitle="Withdrawing Collateral" />

You can withdraw collateral from Alchemix with no lock-up. A large withdrawal may have to wait for liquidity in the <Term id="myt">MYT</Term>.

- **Vault deposits with a loan** – withdrawing reduces your collateral and raises your <Term id="ltv">LTV</Term>. Check your position before pulling funds out.
- **Mixed Yield deposits without a loan** – there is no LTV to manage. Withdraw any amount up to your full balance. These deposits are not vault positions, so they are managed from a different place. See [Withdraw](../earn/mixed-yield.md#withdraw) in Deposit into Mixed Yield.

## Prerequisites

- Connect your wallet and switch to the chain that holds the position.
- Confirm you have ETH for gas on that chain.

## Step 1: Open the vault

<Screenshot src="/img/withdraw-01.png" alt="Dashboard showing open vault positions" marks={[{ x: 32.9, y: 2.1, w: 6.9, h: 5.9, label: "Dashboard" }, { x: 15.3, y: 87.6, w: 15.0, h: 5.1, label: "Manage" }]} />

Click **Dashboard** in the top navigation, then click **Manage** on the vault position you want to withdraw from.

## Step 2: Open the Withdraw tab

<Screenshot src="/img/withdraw-02.png" alt="Vault page with the Withdraw tab open and the available amount shown" marks={[{ x: 28.9, y: 52.7, w: 5.0, h: 4.1, label: "the Withdraw tab" }]} />

On the left panel, switch to the **Withdraw** tab.

## Step 3: Check your LTV

The health bar shows your current position relative to the 90% MAX LTV cap. Withdrawing does not touch your debt, but it shrinks your collateral pushing your LTV upward. If the amount you plan to withdraw will cross the MAX LTV line, repay a little first to give yourself headroom.

## Step 4: Enter an amount

Type the amount you want to withdraw into the input field. The vault returns your underlying asset, including any yield the <Term id="myt">MYT</Term> has accrued.

## Step 5: Confirm

Click **Withdraw**. Your wallet shows the network, gas estimate, and amounts. Approve the transaction.

## Learn more

- [Repay Your Loan](./repay.md)
- [Liquidations](./liquidations.md)
