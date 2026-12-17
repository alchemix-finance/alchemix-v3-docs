import React from "react";
import { useAlchemixFees, marketsOf } from "./useAlchemixFees";

const pct = (v) => (v == null ? "–" : (v * 100).toFixed(2) + "%");
const amount = (v) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const CHAIN_LABELS = { ethereum: "Ethereum", optimism: "Optimism", arbitrum: "Arbitrum", base: "Base" };
const ASSET_LABELS = { eth: "ETH", usdc: "USDC" };

// Inline live fee value.
//   <FeeValue metric="redemption" />                 -> reads Ethereum
//   <FeeValue metric="redemption" chain="base" />    -> another chain (Base differs)
//   <FeeValue metric="earlyExit" asset="eth" />      -> single asset
//   <FeeValue metric="earlyExit" />                  -> both, if they differ
//   <FeeValue metric="redemption" asset="usdc" of="1000" />  -> the fee on that amount, "2.50"
//     (for a worked example in page text, so its numbers follow the live rate; needs asset)
export function FeeValue({ metric, chain = "ethereum", asset, of }) {
  // Reads only the one fee it prints, on its own chain.
  const fees = useAlchemixFees({ markets: asset ? [[chain, asset]] : marketsOf(chain), metrics: [metric] });
  const row = fees[chain];
  if (!row) return <span>–</span>;

  if (asset) {
    const v = row[asset]?.[metric];
    if (of != null && v != null) return <span>{amount(v * Number(of))}</span>;
    return <span>{pct(v)}</span>;
  }

  const ethVal = row.eth?.[metric];
  const usdcVal = row.usdc?.[metric];
  // Base has a USDC market only.
  if (ethVal === undefined) return <span>{pct(usdcVal)}</span>;
  if (ethVal === usdcVal) return <span>{pct(ethVal)}</span>;
  // The performance fee belongs to the MYT vault, the others to the market.
  const [a, b] = metric === "myt" ? ["ETH vault", "USDC vault"] : ["alETH", "alUSD"];
  return (
    <span>
      {pct(ethVal)} ({a}), {pct(usdcVal)} ({b})
    </span>
  );
}

// The lowest and highest live value of one fee across every chain and vault.
//   <FeeRange metric="myt" />   -> "5.00% to 17.50%"
// One value is printed alone when they all match.
export function FeeRange({ metric }) {
  const fees = useAlchemixFees({ metrics: [metric] });
  const values = [];
  for (const row of Object.values(fees)) {
    for (const cell of Object.values(row || {})) {
      const v = cell?.[metric];
      if (typeof v === "number") values.push(v);
    }
  }
  if (!values.length) return <span>–</span>;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return <span>{lo === hi ? pct(lo) : `${pct(lo)} to ${pct(hi)}`}</span>;
}

// Full live fee schedule table.
export function FeeSchedule() {
  const fees = useAlchemixFees();
  const rows = [];
  for (const chain of ["ethereum", "optimism", "arbitrum", "base"]) {
    for (const asset of ["eth", "usdc"]) {
      const cell = fees[chain]?.[asset];
      if (!cell) continue;
      rows.push({ chain, asset, ...cell });
    }
  }
  return (
    // Seven columns do not fit a phone. The table scrolls sideways inside this
    // box, so the page itself stays put.
    <div style={{ overflowX: "auto" }}>
    <table className="alx-fee-schedule">
      <thead>
        <tr>
          <th style={{ textAlign: "left" }}>Chain</th>
          <th style={{ textAlign: "left" }}>Base asset</th>
          <th style={{ textAlign: "left" }}>Borrower redemption fee</th>
          <th style={{ textAlign: "left" }}>Liquidator fee</th>
          <th style={{ textAlign: "left" }}>Transmuter fee</th>
          <th style={{ textAlign: "left" }}>Early exit fee</th>
          <th style={{ textAlign: "left" }}>MYT performance fee</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.chain + r.asset}>
            <td data-label="Chain">
              <strong>{CHAIN_LABELS[r.chain]}</strong>
            </td>
            <td data-label="Base asset">{ASSET_LABELS[r.asset]}</td>
            <td data-label="Borrower redemption fee">{pct(r.redemption)}</td>
            <td data-label="Liquidator fee">{pct(r.liquidator)}</td>
            <td data-label="Transmuter fee">{pct(r.transmuter)}</td>
            <td data-label="Early exit fee">{pct(r.earlyExit)}</td>
            <td data-label="MYT performance fee">{pct(r.myt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default FeeValue;
