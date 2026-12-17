import React from "react";
import useRiskCaps, { CHAIN_ORDER } from "./useRiskCaps";

const CHAIN_LABELS = { ethereum: "Ethereum", optimism: "Optimism", arbitrum: "Arbitrum", base: "Base" };

// 0.25 -> "25%", 0.125 -> "12.5%"
const pct = (v) => (v == null ? "–" : `${Number((v * 100).toFixed(2))}%`);

// The live risk caps table: one row per chain, read from that chain's
// strategy classifier (see useRiskCaps.js). Conservative strategies have no
// cap on any chain, so the table shows the two classes that do.
//   <RiskCaps />
export function RiskCaps() {
  const caps = useRiskCaps();
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="alx-fee-schedule">
        <thead>
          <tr>
            <th style={{ textAlign: "left" }} rowSpan={2}>
              Chain
            </th>
            <th style={{ textAlign: "left" }} colSpan={2}>
              Moderate
            </th>
            <th style={{ textAlign: "left" }} colSpan={2}>
              Aggressive
            </th>
          </tr>
          <tr>
            <th style={{ textAlign: "left" }}>Max individual strategy</th>
            <th style={{ textAlign: "left" }}>Max all strategies</th>
            <th style={{ textAlign: "left" }}>Max individual strategy</th>
            <th style={{ textAlign: "left" }}>Max all strategies</th>
          </tr>
        </thead>
        <tbody>
          {CHAIN_ORDER.map((chain) => {
            const c = caps[chain];
            if (!c) return null;
            return (
              <tr key={chain}>
                <td data-label="Chain">
                  <strong>{CHAIN_LABELS[chain]}</strong>
                </td>
                <td data-label="Moderate, max individual strategy">{pct(c.moderate.one)}</td>
                <td data-label="Moderate, max all strategies">{pct(c.moderate.all)}</td>
                <td data-label="Aggressive, max individual strategy">{pct(c.aggressive.one)}</td>
                <td data-label="Aggressive, max all strategies">{pct(c.aggressive.all)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// One live cap, inline in a sentence.
//   <RiskCap tier="moderate" />                       Ethereum, all strategies -> "60%"
//   <RiskCap tier="aggressive" chain="base" />        -> "20%"
//   <RiskCap tier="moderate" scope="one" />           one strategy
export function RiskCap({ tier = "moderate", chain = "ethereum", scope = "all" }) {
  const c = useRiskCaps(chain);
  if (!c) return <span>–</span>;
  return <span>{pct(c[tier]?.[scope])}</span>;
}

export default RiskCaps;
