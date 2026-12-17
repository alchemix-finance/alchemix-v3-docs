import React from "react";
import Link from "@docusaurus/Link";
import useChainParams from "../useChainParams";
import TokenLogo from "../TokenLogo";
import styles from "./ChainVariants.module.css";

/**
 * Mix-Yield Token, "Per-chain variants": one row per chain with its MYTs, its
 * alAssets, the Transmuter term, its status and its alAsset bridge route.
 *
 * Terms are read live (useChainParams, timeToTransmute x block time). Status
 * and bridge facts match Risk Considerations, "The Alchemix Bridge". The vault
 * addresses are the "MYT Vault" rows of docs/dev/contracts/<chain>.md; change
 * them there and here together.
 */

const ROWS = [
  {
    chain: "ethereum",
    markets: [
      { asset: "eth", myt: "mixWETH", al: "alETH", vault: "https://etherscan.io/address/0x29bcfeD246ce37319d94eBa107db90C453D4c43D" },
      { asset: "usdc", myt: "mixUSDC", al: "alUSD", vault: "https://etherscan.io/address/0x9B44efCa3e2a707B63Dc00CE79d646E5E5D24bA5" },
    ],
    status: "Live",
    bridge: "Closed on October 26, 2026",
  },
  {
    chain: "optimism",
    markets: [
      { asset: "eth", myt: "mixWETH", al: "alETH", vault: "https://optimistic.etherscan.io/address/0x91b8657aea26Caa8A0E9D6DD4E24727Ccf32F822" },
      { asset: "usdc", myt: "mixUSDC", al: "alUSD", vault: "https://optimistic.etherscan.io/address/0xAf510a560744880410f0f65e3341A020FBC2cA41" },
    ],
    status: "Live",
    bridge: "Open, into Optimism only",
  },
  {
    chain: "arbitrum",
    markets: [
      { asset: "eth", myt: "mixWETH", al: "alETH", vault: "https://arbiscan.io/address/0xfe8F223F3d81462F55bf8609897B8cEcfA4B195C" },
      { asset: "usdc", myt: "mixUSDC", al: "alUSD", vault: "https://arbiscan.io/address/0xEba62B842081CeF5a8184318Dc5C4E4aACa9f651" },
    ],
    status: "Deposits and new loans paused since November 5, 2026",
    // The Arbitrum OFTs still have Optimism as a peer.
    bridge: "Open to Optimism only. Other routes closed on October 29, 2026",
  },
  {
    chain: "base",
    markets: [{ asset: "usdc", myt: "mixUSDC", al: "alUSDb", vault: "https://basescan.org/address/0xb8BeFE5a6941ca4022a52042075ff269C3C67467" }],
    status: "Live",
    bridge: "alUSDb cannot be bridged",
  },
];

const LABELS = { ethereum: "Ethereum", optimism: "Optimism", arbitrum: "Arbitrum", base: "Base" };

// 105 -> "105 days"; 120.8 -> "~121 days".
const days = (p) => {
  if (!p) return "–";
  const d = Math.round(p.termDays);
  return `${Math.abs(p.termDays - d) < 0.05 ? "" : "~"}${d} days`;
};

function Token({ token, href, title }) {
  return (
    <span className={styles.line}>
      <TokenLogo token={token} size={20} />
      {href ? (
        <Link href={href} title={title}>
          {token}
        </Link>
      ) : (
        token
      )}
    </span>
  );
}

export default function ChainVariants() {
  const all = useChainParams();
  return (
    <div>
      <table className="alx-fee-schedule">
        <thead>
          <tr>
            <th>Chain</th>
            <th>MYT</th>
            <th>alAsset</th>
            <th>Transmuter term</th>
            <th>Status</th>
            <th>alAsset bridge</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.chain}>
              <td data-label="Chain">
                <strong>{LABELS[r.chain]}</strong>
              </td>
              <td data-label="MYT">
                <span className="alx-cell">
                  {r.markets.map((m) => (
                    <Token key={m.asset} token={m.myt} href={m.vault} title={`${m.myt} vault contract on ${LABELS[r.chain]}`} />
                  ))}
                </span>
              </td>
              <td data-label="alAsset">
                <span className="alx-cell">
                  {r.markets.map((m) => (
                    <Token key={m.asset} token={m.al} />
                  ))}
                </span>
              </td>
              <td data-label="Transmuter term">
                <span className="alx-cell">
                  {r.markets.map((m) => (
                    <span key={m.asset} className={styles.line}>
                      {days(all[r.chain]?.[m.asset])}
                      {r.markets.length > 1 ? <span className={styles.which}>({m.al})</span> : null}
                    </span>
                  ))}
                </span>
              </td>
              <td data-label="Status">{r.status}</td>
              <td data-label="alAsset bridge">{r.bridge}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
