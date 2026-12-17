---
sidebar_position: 5
hide_title: true
title: alAssets
description: "alUSD, alETH, and alUSDb are the synthetic debt tokens you borrow, each redeemable 1:1 for its underlying in the Transmuter."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="alAssets" />

alAssets are synthetic tokens that mirror the value of their underlying asset. alUSD and alETH are minted on Ethereum and Optimism. New loans on Arbitrum are paused. Base has one alAsset of its own, [alUSDb](#alusdb-on-base).

They serve two purposes:

1. **Borrowing unit:** When you open a loan, new alAssets are minted to you.
2. **Redemption instrument:** Anyone can deposit alAssets into the <Term id="transmuter">Transmuter</Term>, while it has room, to redeem 1 alAsset for its underlying asset (alUSD and alUSDb → USDC, alETH → ETH) 1:1 after a fixed term.

alAssets are **synthetic debt tokens**, not algorithmic stablecoins. Every alAsset borrowed in v3 is minted against <Term id="myt">MYT</Term> collateral worth at least 1.11 times the debt (90% maximum <Term id="ltv">LTV</Term>). If that collateral ever loses value, liquidations and pro-rata Transmuter payouts restore the balance.

The protocol values 1 alAsset at 1 unit of its underlying, but market price can drift below that. Borrowing and redemption both create opportunities around that gap; see [How the Peg Works](./peg.md).

## Using alAssets across DeFi

Historically alAssets were used primarily inside the Alchemix ecosystem, because external protocols had no reliable way to price them. With dedicated **Chronicle Labs** oracles, one feed per alAsset, alAssets can now be verifiably priced by other protocols and used as productive collateral across DeFi.

You can hold an alAsset and put it to work elsewhere rather than selling it: for example, supplying alETH to an external lending market to borrow against it.

## alUSDb on Base

Alchemix on Base is a separate market with its own USD alAsset, **alUSDb**, approved by [AIP-125](https://snapshot.org/#/s:alchemixstakers.eth/proposal/0x79a8784ce547f9777044bcfe73b5017828b22727e37d333f3e6d6d4f4fd97b5f). You deposit USDC into the Base MYT (Mix USDC in the app) and borrow alUSDb against it. alUSD that reached Base through the Alchemix Bridge is a different token.

| Token on Base | Where it comes from | Repays alUSDb debt | Enters the Base Transmuter |
| --- | --- | --- | --- |
| **alUSDb** | Minted and burned only on Base. Cannot be bridged to or from any other chain | Yes | Yes |
| **Bridged alUSD** | Minted on Ethereum, Optimism, or Arbitrum. Reached Base through the Alchemix Bridge | No | No |

Check which token you hold before you buy an alAsset on Base. The main alUSDb market is the USDC/alUSDb pool on Aerodrome.

The Base Transmuter redeems alUSDb for USDC 1:1 after a four-week term, shorter than the terms on the other chains. Some Base fees also differ from the other chains; see [Fees](./fees.md).

## Learn more

- [Self-Repaying Loans](../borrow/self-repaying-loans.md)
- [Transmuter](../earn/transmuter.md)
