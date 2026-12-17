---
sidebar_position: 4
hide_title: true
title: Flash Repay
description: "Flash Repay buys alAssets below 1.00 with a flashloan, burns them against your debt, and keeps the surplus as collateral."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Flash Repay" />

Flash Repay pays down your loan with <Term id="alasset">alAssets</Term> bought on the market below 1.00. A flashloan funds the purchase, so an open position is all you need. It has its own entry box below the main Repay input.

## How it works

When you confirm a Flash Repay, the app carries out every step below for you. It borrows the USDC or WETH it needs from Morpho, a lending protocol, as a flashloan: a loan with no collateral that must be paid back before the same transaction ends. If any step fails, the whole transaction is undone and your position is unchanged. You need no funds of your own and no Morpho account.

The whole sequence runs in one transaction, routed through Enso:

1. Flashloan the underlying asset (USDC or WETH) from Morpho.
2. Swap it for the alAsset at the market rate.
3. Burn the alAsset against your position, which clears the same amount of debt at 1:1.
4. Withdraw only the collateral needed to repay the flashloan, as <Term id="myt">MYT</Term>.
5. Redeem that MYT for the underlying asset.
6. Repay the flashloan.
7. Keep what remains in your position as collateral.

Each alAsset clears a full unit of debt but costs less than 1.00, so the flashloan is smaller than the debt it clears. The difference stays in your position as collateral. Click **View transaction details** in the confirmation window to see these steps with the quoted amounts.

## Loan cost

On most lending platforms, a loan costs its borrow rate: the interest you pay while it is open. An Alchemix loan charges no interest. Its main cost is the [market discount](../protocol/peg.md#borrowing-selling-and-the-market-discount) you accepted if you sold the borrowed alAssets for less than 1.00. Redemptions also carry the [borrower redemption fee](../protocol/fees.md#borrower-redemption-fee).

Redemptions settle your debt at 1:1, which locks that discount in as a cost. Repaying with alAssets bought below 1.00 settles debt for less than its face value and recovers part or all of it.

The confirmation window shows the numbers:

| Row                         | What it shows                                                                                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current Loan Cost           | The discount on each of your borrows, priced from the alAsset’s market price when you borrowed. It assumes each borrow was sold at that price, and it includes debt that has since been cleared. |
| Flash Repay alAsset Price   | How much of the underlying asset each alAsset costs at the quoted swap rate for your amount.                                                                                              |
| Flash Repay alAsset Target  | The amount of debt you are clearing.                                                                                                                                                      |
| Recovered Loan Cost         | The estimated surplus, after a 0.05% swap fee.                                                                                                                                            |
| Loan Cost After Repay       | Current Loan Cost minus Recovered Loan Cost. It turns green when the recovery is larger than the cost, meaning you were paid to take the loan.                                            |
| Savings Kept in Position    | The estimated amount left in your position as collateral. It matches Recovered Loan Cost. With **Withdraw available collateral** on, this row reads **Returned to Wallet**.                 |

The price and target rows name the vault’s alAsset, for example **Flash Repay alUSD Price**.

## Flash Repay example

If you sold your borrowed alUSD below 1.00 and it still trades below 1.00, a Flash Repay recovers part or all of that cost. In this example you deposited 1,000 USDC, borrowed 900 alUSD, and sold it at 0.97, which cost you 27 USDC. alUSD now trades at 0.99, and none of your debt is earmarked.

<FlashRepayExample />

Your debt is cleared, and your loan cost falls from 27 USDC to about 18.45 USDC. About 108.55 USDC of collateral, plus any yield it has earned, stays in the vault for you to withdraw.

If alUSD trades lower than it did when you sold it, the recovery is larger than the loan cost, and **Loan Cost After Repay** turns green. At 0.96, the same Flash Repay leaves you with a gain.

| Flash Repay              | At 0.99                               | At 0.96                                    |
| ------------------------ | ------------------------------------- | ------------------------------------------ |
| Flashloaned              | About 891.45 USDC                     | About 864.43 USDC                          |
| Kept in your position    | About 8.55 USDC                       | About 35.57 USDC                           |
| Loan cost                | About 18.45 USDC (2.05% of the debt)  | A gain of about 8.57 USDC (0.95% of the debt) |

These figures use example prices. The app quotes real ones before you confirm.

## Where your collateral goes

Flash Repay withdraws only the collateral needed to repay the flashloan. The rest stays in your position and keeps earning, and the confirmation window lists the surplus under **Savings Kept in Position**. With your debt lower, more of that collateral is free to withdraw from the Withdraw tab. The app withdraws 0.1% more than the flashloan as a rounding margin and sends what is left of it to your wallet.

Turn on **Withdraw available collateral** in the confirmation window and Flash Repay withdraws all of your available collateral instead. It repays the flashloan and sends the rest to your wallet in the underlying asset, listed under **Returned to Wallet**.

If the swap buys more of the alAsset than your remaining debt, Flash Repay sends the extra alAsset to your wallet.

## Limits

- **Unearmarked debt only** – Like any alAsset repayment, Flash Repay clears unearmarked debt. The most you can enter is your unearmarked debt, or the Global Burnable amount if that is lower. Repay <Term id="earmarked-debt">earmarked debt</Term> with MYT or the underlying asset.
- **Needs a discount** – The surplus is the gap between the alAsset’s market price and 1.00. At 1.00 or above, there is no surplus to recover.
- **Needs a swap route** – If the market is too thin for your amount, the window shows “No swap route available at this size.” Try a smaller amount.
- **Estimates can move** – The quote allows up to 1% slippage, and the final surplus depends on the price when the transaction executes.

## Transactions to sign

Only the position owner can withdraw collateral, so Enso moves your position NFT into your Enso wallet (a contract Enso sets up for your address) while the transaction runs and hands it back before the transaction ends. You approve this each time.

- Wallets that support batched transactions sign once, with the approval and the repayment combined.
- Other wallets sign **Approve Position Access** and then **Flash Repay alUSD** (or alETH). The app skips the approval if it is already in place from an earlier failed attempt.

## Flash Repay or self-liquidation

Both clear debt using your collateral. Self-liquidation, on the Liquidate tab, repays all of your debt from collateral at 1:1 and returns the remaining collateral, so it recovers none of your loan cost. Flash Repay clears unearmarked debt at the alAsset’s market price, keeps the difference in your position, and leaves the rest of your collateral there.

To close a position entirely, the Liquidate tab also offers **Flash Close Position**. It flashloans the underlying asset to buy the alAsset below 1.00 and repay your loan, and clears any debt that cannot be repaid that way from your collateral at 1:1. It then withdraws all of your collateral, repays the flashloan, and returns the rest to your wallet.

## Learn more

- [Repay Your Loan](./repay.md)
- [Self-Repaying Loans](./self-repaying-loans.md)
- [Fees](../protocol/fees.md)
