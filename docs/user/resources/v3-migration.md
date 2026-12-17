---
hide_title: true
title: V3 Migration & Mana
description: "How v2 positions moved to v3 in April 2026, and how the closed Mana program paid out."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="V3 Migration & Mana" />

Alchemix v3 runs on a different architecture than v2. The migration moved existing positions into the new system, consolidating liquidity, activating the 90% <Term id="ltv">LTV</Term> framework, and launching the <Term id="myt">Mix-Yield Token (MYT)</Term>.

<StatStrip items={[
{ label: "Positions moved", value: "6,413" },
{ label: "Stablecoins moved", value: "About $4.87M" },
{ label: "ETH moved", value: "12,107 ETH" },
{ label: "Chains covered", value: "3" },
{ label: "Signers used", value: "7" },
{ label: "Transactions to recreate and distribute positions", value: "156" },
]} columns={3} />

:::info Migration complete
The v2 to v3 migration completed in April 2026. Migrated positions are live on v3 and the new UI is up. No user action is required. This page is retained as a record of how the migration worked.
:::

## The great v2 to v3 migration

Alchemix v2 and v3 operate on fundamentally different architectural logic. To prevent debt cannibalization and ensure all users benefit from the upgraded <Term id="transmuter">Transmuter</Term> and MYT vaults, v2 positions were migrated into the v3 ecosystem.

### Migration mechanics

The migration was conducted via a coordinated protocol upgrade (governance-approved under [AIP-123](https://alchemix.fi/governance/0xa3228100b34d6063dc03d35132c044a93ea1fbcce10a960bd43fb5a8454ec4b9)). The process followed this sequence:

1. **Freeze:** v2 smart contracts were paused, disabling user-facing functions to lock the state of all positions.
2. **Snapshot:** A record of every user position (collateral and debt) was captured.
3. **Asset conversion:** Collateral was moved and converted into the primary underlying assets (USDC and wETH).
4. **Positions:** The Alchemix multisig recreated each migrated position within the v3 architecture. Users were credited with the exact fundamental deposit value and debt recorded during the snapshot.
5. **Initialization:** New v3 position NFTs were distributed to the respective owner wallets, and the protocol was formally launched.

### Key parameters

- **Migration date** – Completed April 2026.
- **Duration** – Approximately one week.
- **Slippage protection** – The Alchemix DAO treasury covered conversion slippage up to 0.25%.
- **Dust threshold** – Positions valued at less than $0.01 USD at the time of the snapshot were not migrated.

## The migration Mana program

**Mana** was a loyalty-reward system that incentivized a coordinated migration and rewarded long-term participation within the Alchemix ecosystem. The earning period has closed, and Mana can no longer be earned.

### Earning logic

Mana was awarded proportionally based on historical and current participation across Alchemix vaults and Liquidity Provider (LP) positions.

| Participation type    | Earning rate / logic                                      | Eligibility requirement                       |
| :-------------------- | :-------------------------------------------------------- | :-------------------------------------------- |
| **v2 vault deposits** | 1 Mana per $100 value per day                             | Must complete the v2 to v3 migration.         |
| **Standard LP pools** | Average balance Jan 15, 2025 compared to current snapshot | Retroactive, based on on-chain history.       |
| **CL pools**          | Flat 1,000 Mana bonus                                     | One-time reward for eligible CL pool history. |

- **Look-back period** – Retroactive rewards date back to January 15th, 2025.
- **Minimum threshold** – A minimum of **1.337 Mana** is required to be eligible for reward distribution.

### Reward distribution

At the end of the earning period, a fixed pool of **10,000 ALCX** is distributed proportionally based on each participant’s total Mana relative to the global total.

## Eligible strategies & pools

<details>
<summary>All 33 eligible pools, by chain</summary>

| Chain | Pool | Address |
| --- | --- | --- |
| Ethereum | Curve alUSD-3CRV | [`0x43b4FdFD4Ff969587185cDB6f0BD875c5Fc83f8c`](https://etherscan.io/address/0x43b4FdFD4Ff969587185cDB6f0BD875c5Fc83f8c) |
| Ethereum | Curve alUSD-FRAXBP | [`0xB30dA2376F63De30b42dC055C93fa474F31330A5`](https://etherscan.io/address/0xB30dA2376F63De30b42dC055C93fa474F31330A5) |
| Ethereum | Curve alUSD-sDOLA | [`0x460638e6F7605B866736e38045C0DE8294d7D87f`](https://etherscan.io/address/0x460638e6F7605B866736e38045C0DE8294d7D87f) |
| Ethereum | Curve alUSD-fxUSD | [`0x27cB9629aE3Ee05cb266B99cA4124EC999303c9D`](https://etherscan.io/address/0x27cB9629aE3Ee05cb266B99cA4124EC999303c9D) |
| Ethereum | Curve alETH-WETH | [`0x8eFD02a0a40545F32DbA5D664CbBC1570D3FedF6`](https://etherscan.io/address/0x8eFD02a0a40545F32DbA5D664CbBC1570D3FedF6) |
| Ethereum | Curve alETH-frxETH | [`0xB657B895B265C38c53FFF00166cF7F6A3C70587d`](https://etherscan.io/address/0xB657B895B265C38c53FFF00166cF7F6A3C70587d) |
| Ethereum | Curve alETH-pxETH | [`0x30bf3E17CAD0baF1d6B64079Ec219808d2708fEb`](https://etherscan.io/address/0x30bf3E17CAD0baF1d6B64079Ec219808d2708fEb) |
| Ethereum | Balancer WETH-ALCX | [`0xf16aEe6a71aF1A9Bc8F56975A4c2705ca7A782Bc`](https://etherscan.io/address/0xf16aEe6a71aF1A9Bc8F56975A4c2705ca7A782Bc) |
| Ethereum | Balancer v3 WETH-ALCX | [`0x1535d7ca00323aa32bd62aeddf7ca651e4b95966`](https://etherscan.io/address/0x1535d7ca00323aa32bd62aeddf7ca651e4b95966) |
| Ethereum | Curve ALCX-FRAXBP | [`0xf985005a3793DbA4cCe241B3C19ddcd3Fe069ff4`](https://etherscan.io/address/0xf985005a3793DbA4cCe241B3C19ddcd3Fe069ff4) |
| Optimism | Velodrome UniV2 alUSD-USDC | [`0x124D69DaeDA338b1b31fFC8e429e39c9A991164e`](https://optimistic.etherscan.io/address/0x124D69DaeDA338b1b31fFC8e429e39c9A991164e) |
| Optimism | Velodrome UniV2 alUSD-USDC.e | [`0x4d7959d17b9710be87e3657e69d946914221bb88`](https://optimistic.etherscan.io/address/0x4d7959d17b9710be87e3657e69d946914221bb88) |
| Optimism | Velodrome UniV2 alUSD-FRAX | [`0xaF03f51DE7a0E62BF061F6Fc3931cF79166B0a29`](https://optimistic.etherscan.io/address/0xaF03f51DE7a0E62BF061F6Fc3931cF79166B0a29) |
| Optimism | Velodrome UniV2 alUSD-DOLA | [`0x67C253eB6C2e69F9E1114aEeAD0DB4FA8F417AC3`](https://optimistic.etherscan.io/address/0x67C253eB6C2e69F9E1114aEeAD0DB4FA8F417AC3) |
| Optimism | Velodrome UniV2 alUSD-OP | [`0x60BE3FB22DDF30C17604b86eC005F6173B1170Aa`](https://optimistic.etherscan.io/address/0x60BE3FB22DDF30C17604b86eC005F6173B1170Aa) |
| Optimism | Velodrome UniV2 alUSD-HAI | [`0x2408dc2b6cad3af2bd65474f0167a107b8b0be0b`](https://optimistic.etherscan.io/address/0x2408dc2b6cad3af2bd65474f0167a107b8b0be0b) |
| Optimism | Velodrome UniV2 alETH-WETH | [`0xa1055762336F92b4B8d2eDC032A0Ce45ead6280a`](https://optimistic.etherscan.io/address/0xa1055762336F92b4B8d2eDC032A0Ce45ead6280a) |
| Optimism | Velodrome UniV2 alETH-frxETH | [`0x1AD06Ca54de04DBe9e2817F4C13eCB406DCbeAf0`](https://optimistic.etherscan.io/address/0x1AD06Ca54de04DBe9e2817F4C13eCB406DCbeAf0) |
| Optimism | Velodrome UniV2 alETH-pxETH | [`0x03799d6A59624AbDd50f8774D360A64f4FBfdCF5`](https://optimistic.etherscan.io/address/0x03799d6A59624AbDd50f8774D360A64f4FBfdCF5) |
| Optimism | Velodrome UniV2 alETH-OP | [`0xA5EDb0EF932f7c2f37B8FC75CB01948F6258a4f8`](https://optimistic.etherscan.io/address/0xA5EDb0EF932f7c2f37B8FC75CB01948F6258a4f8) |
| Optimism | Velodrome UniV2 ALCX-USDC | [`0x4b322314d6f7239f094f40d93e7d9c4a3081c625`](https://optimistic.etherscan.io/address/0x4b322314d6f7239f094f40d93e7d9c4a3081c625) |
| Optimism | Velodrome CL alETH-alUSD | [`0x844BdA8C554D3F14C2C068314b294A5b0Ed2E0dF`](https://optimistic.etherscan.io/address/0x844BdA8C554D3F14C2C068314b294A5b0Ed2E0dF) |
| Arbitrum | Ramses UniV2 alUSD-FRAX | [`0xfd599db360cd9713657c95df66650a427d213010`](https://arbiscan.io/address/0xfd599db360cd9713657c95df66650a427d213010) |
| Arbitrum | Ramses UniV2 alUSD-USDC | [`0xb1736c14d949c49668a280222888d3695e96c69a`](https://arbiscan.io/address/0xb1736c14d949c49668a280222888d3695e96c69a) |
| Arbitrum | Ramses UniV2 alETH-frxETH | [`0xfb4fe921f724f3c7b610a826c827f9f6ecef6886`](https://arbiscan.io/address/0xfb4fe921f724f3c7b610a826c827f9f6ecef6886) |
| Arbitrum | Ramses UniV2 alETH-ALCX | [`0x9c99764ad164360cf85eda42fa2f4166b6cba2a4`](https://arbiscan.io/address/0x9c99764ad164360cf85eda42fa2f4166b6cba2a4) |
| Arbitrum | Ramses UniV2 alETH-WETH | [`0xeb047610c8d099aef19a7362ff3fb8cc56e7d5bb`](https://arbiscan.io/address/0xeb047610c8d099aef19a7362ff3fb8cc56e7d5bb) |
| Arbitrum | Ramses CL alETH-alUSD | [`0xb69d60d0690733c0cc4db1c1aedeeaa308f30328`](https://arbiscan.io/address/0xb69d60d0690733c0cc4db1c1aedeeaa308f30328) |
| Linea | Nile UniV2 alUSD-frxUSD | [`0x6916e44Ce8BcEB671D96F4e837abE1920f723030`](https://lineascan.build/address/0x6916e44Ce8BcEB671D96F4e837abE1920f723030) |
| Linea | Lynex UniV2 alUSD-USDC | [`0x5Db4533ECC4C455504821fA2dee56c2Ea459Ce37`](https://lineascan.build/address/0x5Db4533ECC4C455504821fA2dee56c2Ea459Ce37) |
| Linea | Nile UniV2 alETH-frxETH | [`0x2E7911dCDb6C638499522632976D8732CD62F7dd`](https://lineascan.build/address/0x2E7911dCDb6C638499522632976D8732CD62F7dd) |
| Linea | Lynex UniV2 alETH-WETH | [`0x51b41Ed7d7869B84bE5647e9BeEC9F8B7e70bA1D`](https://lineascan.build/address/0x51b41Ed7d7869B84bE5647e9BeEC9F8B7e70bA1D) |
| Linea | Lynex UniV2 ALCX-USDC | [`0xaC73C5f3d110Bb051100cfD8Afa4aC4339f239E7`](https://lineascan.build/address/0xaC73C5f3d110Bb051100cfD8Afa4aC4339f239E7) |

</details>

## Learn more

- [Alchemix v3 app](https://alchemix.fi)
- [AIP-123 Governance Proposal](https://alchemix.fi/governance/0xa3228100b34d6063dc03d35132c044a93ea1fbcce10a960bd43fb5a8454ec4b9)
- [Mana announcement thread (X)](https://x.com/AlchemixFi/status/2014381213465940470) – The in-app Mana calculator was retired when the earning period closed
