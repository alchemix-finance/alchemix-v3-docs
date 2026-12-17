---
sidebar_position: 6
hide_title: true
title: Deposit into Ecosystem Vaults
description: "Deposit WETH into the Alchemix Ecosystem ETH vault, with its request-and-claim cycle and 20% yield fee."
---

import PageBanner from "@site/src/components/PageBanner";
import Screenshot from "@site/src/components/Screenshot";

<PageBanner title="Deposit into Ecosystem Vaults" />

Ecosystem vaults are curated by the Alchemix team and sit alongside the core protocol. One is live today: the **Alchemix Ecosystem ETH vault**, a WETH vault on Ethereum that earns a blended yield from across the Alchemix ecosystem.

## Alchemix Ecosystem ETH vault

This vault is curated by the Alchemix team. It puts your deposited WETH to work across the Alchemix ecosystem to earn a blended yield, and rebalances the allocation over time.

The vault takes a 20% share of the yield it earns before crediting the remainder to depositors. See the [ecosystem vault fee](../protocol/fees.md#ecosystem-vault-fee) for details.

:::info Deposits and withdrawals run on a cycle
Deposits settle on the next epoch, and withdrawals are processed about every two weeks, though some have taken longer. Both run in two steps: you request, wait for the cycle to settle, then claim. Nothing reaches your wallet until you claim. Plan around this if you may need the funds at short notice.
:::

## Prerequisites

- Connect your wallet.
- Confirm you have ETH for gas.
- Hold WETH to deposit.

## Step 1: Open the vault

<Screenshot src="/img/ecosystem-vaults-01.png" alt="Ecosystem page with the ETH vault card" marks={[{ x: 60.0, y: 2.4, w: 8.6, h: 6.8, label: "Ecosystem" }, { x: 11.2, y: 38.7, w: 77.7, h: 21.3, label: "the vault card" }]} />

Open it from the top navigation under **Ecosystem → Vaults**, or go directly to [alchemix.fi/ecosystem](https://alchemix.fi/ecosystem), then click the card to expand it.

## Step 2: Review the vault

<Screenshot src="/img/ecosystem-vaults-02.png" alt="Expanded ETH vault showing APR, TVL, allocation, and the deposit form" />

Check the APR and TVL at the top of the card. The deposit form is on the left. The allocation chart on the right lists where the capital sits, including any undeployed balance shown as Wallet, with each row’s current value and percentage. These weights shift as the team rebalances.

## Step 3: Deposit WETH

1. Stay on the **Deposit** tab.
2. Enter the amount of WETH you want to deposit, or click **MAX** to use your full balance, then click **Request Deposit** and confirm the transaction in your wallet.
3. The deposit shows as Pending settlement until the next epoch.
4. Once it has settled, a Ready to claim row appears above the input.
5. Click **Claim** to receive your vault shares.

## Withdraw

1. Switch to the **Withdraw** tab when you want to exit.
2. If you still have unclaimed shares from a deposit, claim them first.
3. Enter an amount and click **Request Withdraw**.
4. Withdrawals are batched and processed on the next cycle, and the request shows as Pending settlement until then.
5. Once it has been processed, the amount appears in a Ready to claim row.
6. Click **Claim** to send the WETH to your wallet.

## Learn more

- [Mix-Yield Token](./mix-yield-token.md)
- [Transmuter](./transmuter.md)
