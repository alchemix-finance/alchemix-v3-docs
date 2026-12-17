/**
 * Single source of truth for Alchemix glossary terms.
 *
 * Both the Glossary page (via <GlossaryEntry/>) and the inline <Term/> popover
 * read from this array, so a definition lives in exactly one place and the two
 * surfaces can never drift apart.
 *
 * @typedef {Object} GlossaryTerm
 * @property {string} id          Short, stable slug. Doubles as the Glossary
 *                                page heading anchor (/user/glossary#<id>) and
 *                                as the <Term id="..."> authoring key.
 * @property {string} term        Display name: the entry heading and the
 *                                popover title.
 * @property {string} definition  Plain-text definition (one to three sentences).
 * @property {string} href        Site-absolute path to the fuller concept page.
 * @property {string} linkLabel   Visible label for the concept-page link.
 */

/** @type {GlossaryTerm[]} */
export const GLOSSARY = [
  {
    id: "alasset",
    term: "alAsset",
    definition:
      "A synthetic token minted by borrowing against collateral in Alchemix. alUSD mirrors USDC; alETH mirrors ETH; alUSDb mirrors USDC on Base. Inside the protocol, 1 alAsset cancels 1 unit of unearmarked debt at face value regardless of its external market price; earmarked debt is repaid with MYT instead.",
    href: "/user/protocol/alassets",
    linkLabel: "alAssets",
  },
  {
    id: "alchemist",
    term: "Alchemist",
    definition:
      "The core smart contract that accepts MYT collateral, issues alAsset loans, and manages LTV enforcement, earmarking, and liquidation logic.",
    href: "/user/borrow/self-repaying-loans",
    linkLabel: "Self-Repaying Loans",
  },
  {
    id: "alcx",
    term: "ALCX",
    definition:
      "The ERC-20 governance and incentive token for the Alchemix protocol. Holders vote on proposals covering vault strategies, MYT allocation and risk limits, protocol fees, collateral and LTV parameters, and protocol upgrades.",
    href: "/governance/onchain/alcx-token",
    linkLabel: "ALCX Token",
  },
  {
    id: "alusdb",
    term: "alUSDb",
    definition:
      "The USD alAsset of Alchemix on Base, borrowed against USDC deposited into the Base MYT and redeemed for USDC 1:1 by the Base Transmuter. alUSDb is minted and burned only on Base and cannot be bridged, so alUSD that reached Base through the bridge cannot repay alUSDb debt.",
    href: "/user/protocol/alassets#alusdb-on-base",
    linkLabel: "alUSDb on Base",
  },
  {
    id: "cover",
    term: "Cover (redemption cover)",
    definition:
      "MYT that reaches the Transmuter outside of redemptions: repayments of debt that has not been earmarked, made with MYT or the underlying asset, and collateral used to clear debt in a liquidation or self-liquidation. The Alchemist settles matured redemptions from cover first and only earmarks borrower debt for whatever remains.",
    href: "/user/borrow/redemption-rate#cover",
    linkLabel: "Redemption Rate",
  },
  {
    id: "early-exit-fee",
    term: "Early exit fee",
    definition:
      "The fee charged when you claim a Transmuter position before maturity. It applies only to the unvested share, which is returned as alAssets, while the vested share is paid out in MYT in full.",
    href: "/user/protocol/fees#early-exit-fee",
    linkLabel: "Fees",
  },
  {
    id: "earmarked-debt",
    term: "Earmarked debt",
    definition:
      "A slice of a borrower’s outstanding debt that the protocol reserves as Transmuter positions vest. The collateral behind it continues earning yield until the moment of settlement. Earmarked debt must be repaid with MYT or the underlying asset and cannot be cleared with alAssets.",
    href: "/user/borrow/redemption-rate",
    linkLabel: "Redemption Rate",
  },
  {
    id: "fixed-yield",
    term: "Fixed Yield",
    definition:
      "The app page for Transmuter deposits, under Earn → Fixed Rate. Depositing alAssets there, or letting the app swap ETH or USDC into their alAsset form, locks in a known return that settles on the term’s maturity date.",
    href: "/user/earn/fixed-yield",
    linkLabel: "Deposit into Fixed Yield",
  },
  {
    id: "flash-repay",
    term: "Flash Repay",
    definition:
      "A Repay tab option that pays down your loan with alAssets bought on the market below 1.00, funded by a flashloan within one transaction. Each alAsset clears a full unit of unearmarked debt, and the difference stays in your position as collateral.",
    href: "/user/borrow/flash-repay",
    linkLabel: "Flash Repay",
  },
  {
    id: "chronicle-oracle",
    term: "alAsset oracle (Chronicle)",
    definition:
      "A dedicated external price feed, provided by Chronicle Labs, for each alAsset (one per alUSD, alETH). Inside Alchemix, collateral is valued at the MYT share price; these feeds let external protocols verifiably price alAssets so they can be used as collateral across DeFi.",
    href: "/user/protocol/alassets#using-alassets-across-defi",
    linkLabel: "Using alAssets across DeFi",
  },
  {
    id: "guardian",
    term: "Guardian",
    definition:
      "An emergency role: any Guardian can pause and unpause deposits and new loans, and no Guardian can change protocol parameters, access funds, or affect withdrawals, repayments, or liquidations. On Ethereum, Optimism, and Arbitrum, the Guardians are that chain’s DAO multisig (3-of-7) and seven individual contributor wallets, and on Base the Guardians are the v3 admin multisig and the same seven wallets.",
    href: "/user/trust/security#governance--protocol-changes",
    linkLabel: "Security & Audits",
  },
  {
    id: "health-factor",
    term: "Health factor",
    definition:
      "A position stat at the top of the vault page that compares your LTV with the 90% maximum. It reads 1.00 at 90% LTV and rises as you repay debt or add collateral.",
    href: "/user/borrow/take-a-loan#step-3-review-position-stats",
    linkLabel: "Take a Loan",
  },
  {
    id: "ltv",
    term: "LTV (Loan-to-Value)",
    definition:
      "The ratio of outstanding debt to collateral value, expressed as a percentage. Alchemix allows borrowing up to 90% LTV. Positions at or above 95% LTV become eligible for liquidation.",
    href: "/user/borrow/liquidations",
    linkLabel: "Liquidations",
  },
  {
    id: "mixed-yield",
    term: "Mixed Yield",
    definition:
      "The app page for depositing into Mix-Yield Token vaults, under Earn → Variable Rate. Most MYTs pool capital across several yield strategies and compound automatically, with no lock-up on withdrawals.",
    href: "/user/earn/mixed-yield",
    linkLabel: "Deposit into Mixed Yield",
  },
  {
    id: "mix-tokens",
    term: "mixWETH and mixUSDC",
    definition:
      "The token symbols of the Mix-Yield Token vaults. mixWETH is the ETH-denominated MYT and mixUSDC is the USDC-denominated one, shown in the app as Mix ETH and Mix USDC.",
    href: "/user/earn/mix-yield-token#per-chain-variants",
    linkLabel: "Mix-Yield Token",
  },
  {
    id: "myt",
    term: "Mix-Yield Token (MYT)",
    definition:
      "An ERC-20 token representing a share of a diversified portfolio of yield strategies managed by the Alchemix DAO. MYT is the collateral accepted by the Alchemist. Its redemption value rises as underlying strategies earn yield, and falls if a strategy records a loss.",
    href: "/user/earn/mix-yield-token",
    linkLabel: "Mix-Yield Token",
  },
  {
    id: "redemption-rate",
    term: "Redemption rate",
    definition:
      "An annualized measure of how quickly borrower debt is being paid down through Transmuter redemptions. A higher rate means faster deleveraging. Calculated as annualized Transmuter volume divided by total system debt.",
    href: "/user/borrow/redemption-rate",
    linkLabel: "Redemption Rate",
  },
  {
    id: "risk-tiers",
    term: "Risk tiers (Conservative, Moderate, Aggressive)",
    definition:
      "The three classifications every MYT strategy receives before it is added, with caps on how much of an MYT the Moderate and Aggressive ones can occupy. Conservative strategies enter and exit through the strategy contract and are priced by their backing against outstanding shares, Moderate ones depend on a DEX or an external oracle or can lock withdrawals, and Aggressive ones carry an added risk factor on top.",
    href: "/user/earn/mix-yield-token#how-strategies-are-classified",
    linkLabel: "Mix-Yield Token",
  },
  {
    id: "self-repaying-loan",
    term: "Self-repaying loan",
    definition:
      "An Alchemix loan whose balance decreases over time without the borrower taking action. Scheduled Transmuter redemptions draw MYT from the borrower’s collateral and cancel the same amount of debt, while the remaining collateral keeps earning yield. Interest rate is 0%; debt only moves downward unless the borrower mints more.",
    href: "/user/borrow/self-repaying-loans",
    linkLabel: "Self-Repaying Loans",
  },
  {
    id: "temporal-leverage",
    term: "Temporal leverage",
    definition:
      "The additional yield earned because earmarked collateral continues compounding from the moment debt is earmarked until the moment it is settled. This yield would not accrue in a system that converted collateral immediately at earmark time.",
    href: "/user/borrow/redemption-rate",
    linkLabel: "Redemption Rate",
  },
  {
    id: "transmuter",
    term: "Transmuter",
    definition:
      "A contract that accepts alAsset deposits and, after a fixed term set by the DAO, redeems them 1:1 for an equivalent value of MYT. The Transmuter is the primary mechanism for alAsset supply contraction and peg maintenance.",
    href: "/user/earn/transmuter",
    linkLabel: "Transmuter",
  },
];

/**
 * Look up a single term by its id.
 * @param {string} id
 * @returns {GlossaryTerm | null}
 */
export function getTerm(id) {
  return GLOSSARY.find((t) => t.id === id) || null;
}
