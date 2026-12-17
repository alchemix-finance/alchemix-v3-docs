// Liquidations, "Reading the health bar": one still position with the app's two
// lines ("MAX LTV" and "LIQ LTV"). The position is the page's example (10,000
// USDC deposit, 8,000 alUSD debt). The lines are read live (Ethereum alUSD
// market).
import React from "react";
import Frame from "../Frame";
import LtvTrack from "../LtvTrack";
import useChainParams from "../useChainParams";

const EXAMPLE = { collateral: 10000, debt: 8000 };

export default function HealthBar() {
  const p = useChainParams("ethereum", "usdc");
  const maxAt = Math.round((p?.maxLtv ?? 0.9) * 1000) / 10;
  const liqAt = Math.round((p?.liqLtv ?? 0.95) * 1000) / 10;
  const ltv = (EXAMPLE.debt / EXAMPLE.collateral) * 100;

  return (
    <Frame
      label="The health bar"
      heading="Keep your current LTV well below the liquidation marker."
      eyebrow="Example position"
      srSummary={`Example position at ${ltv}% LTV. The MAX LTV line is at ${maxAt}% and the LIQ LTV line at ${liqAt}%.`}
    >
      <LtvTrack
        value={ltv}
        animated={false}
        markers={[
          { at: maxAt, label: "MAX LTV", style: "dashed" },
          { at: liqAt, label: "LIQ LTV", style: "solid" },
        ]}
        valueLabel="Your LTV"
      />
    </Frame>
  );
}
