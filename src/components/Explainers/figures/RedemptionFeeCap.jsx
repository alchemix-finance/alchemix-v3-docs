// Fees, "Effective cost": the maximum borrower redemption fee on each chain for
// a borrow amount the reader sets.
//
// The fee is Alchemist.protocolFee(), read live per market through
// useAlchemixFees. Markets with the same fee share a result.
//
// Fee x LTV is the ceiling: the fee is taken on the collateral redeemed
// (AlchemistV3.redeem, feeCollateral = collRedeemed * protocolFee / BPS), and
// redemptions can clear at most the loan's starting debt, which is LTV x
// collateral.
//
// The example is a USDC deposit because every chain has a USDC market. On Base
// the loan is alUSDb; the amounts are the same.
import React, { useState } from "react";
import Frame from "../Frame";
import HealthSlider from "../HealthSlider";
import useChainParams from "../useChainParams";
import { formatValue } from "../hooks";
import { useAlchemixFees } from "@site/src/components/FeeValue/useAlchemixFees";

const CHAINS = [
  ["ethereum", "Ethereum"],
  ["optimism", "Optimism"],
  ["arbitrum", "Arbitrum"],
  ["base", "Base"],
];
const DEPOSIT = 10000;
const WHOLE = { maximumFractionDigits: 0 };
const CENTS = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

const pct = (v, max = 2) =>
  (v * 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: max }) + "%";

const joinNames = (names) =>
  names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;

// One result per fee value. A chain whose two markets differ is split by alAsset.
function groups(fees) {
  const byFee = new Map();
  for (const [id, name] of CHAINS) {
    const row = fees[id] || {};
    const values = Object.entries(row).map(([asset, cell]) => [asset, cell?.redemption]);
    if (!values.length) continue;
    const same = values.every(([, v]) => v === values[0][1]);
    const entries = same
      ? [[name, values[0][1]]]
      : values.map(([asset, v]) => [`${name} ${asset === "eth" ? "alETH" : "alUSD"}`, v]);
    for (const [label, v] of entries) {
      if (typeof v !== "number") continue;
      if (!byFee.has(v)) byFee.set(v, []);
      byFee.get(v).push(label);
    }
  }
  return [...byFee.entries()].map(([fee, names]) => ({ fee, names: joinNames(names) }));
}

export default function RedemptionFeeCap() {
  const fees = useAlchemixFees({ metrics: ["redemption"] });
  const p = useChainParams("ethereum", "usdc");
  const maxPct = Math.round((p?.maxLtv ?? 0.9) * 1000) / 10;
  const [ltv, setLtv] = useState(50);
  const borrow = (ltv / 100) * DEPOSIT;
  const list = groups(fees);
  const usd = (v, f = WHOLE) => formatValue(v, { format: f });

  const valueText = `Borrow ${usd(borrow)} alUSD against ${usd(DEPOSIT)} USDC, LTV ${ltv}%`;
  const summary =
    `Example. Borrowing ${usd(borrow)} alUSD against a ${usd(DEPOSIT)} USDC deposit is ${ltv}% LTV. ` +
    list.map((g) => `On ${g.names}, where the fee is ${pct(g.fee)}, the maximum fee is ${usd(g.fee * borrow, CENTS)} USDC.`).join(" ");

  return (
    <Frame
      label="Maximum borrower redemption fee on a loan"
      srSummary={summary}
      facts={[
        { label: "You deposited", value: DEPOSIT, format: WHOLE, suffix: " USDC", token: "USDC" },
        { label: "You borrow", value: borrow, format: WHOLE, suffix: " alUSD", token: "alUSD" },
      ]}
      result={list.map((g) => ({
        key: g.names,
        label: `Maximum fee on ${g.names}`,
        value: g.fee * borrow,
        format: CENTS,
        suffix: " USDC",
        // The working: the fee rate times what you borrowed.
        note: `${pct(g.fee)} of the ${usd(borrow)} ${g.names === "Base" ? "alUSDb" : "alUSD"} you borrow`,
      }))}
    >
      <HealthSlider
        label="Drag to change the amount you borrow"
        value={ltv}
        max={Math.floor(maxPct)}
        onChange={setLtv}
        valueText={valueText}
        markers={[{ at: maxPct, label: "Max LTV", tone: "max" }]}
      />
    </Frame>
  );
}
