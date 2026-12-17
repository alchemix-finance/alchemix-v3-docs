// Transmuter, "How transmutations flow". The earmark is a marking, not a
// transfer, so its line is dashed and no light travels along it. The claim is
// paid in MYT from borrower collateral (Transmuter.claimRedemption calls
// alchemist.redeem), so the light runs from the collateral to you.
import React from "react";
import BeamStage from "../BeamStage";

const SR =
  "Deposit: send alUSD or alETH to the Transmuter contract. Vesting: each deposit vests linearly over the Transmutation Time. " +
  "Earmark: as your position vests, the protocol earmarks a matching amount of borrower debt. That debt can only be settled with MYT collateral, which stays in place and keeps earning until you claim. " +
  "Claim: you receive 1 asset-worth of MYT from borrower collateral for every 1 alAsset that has vested. You can claim at any time after maturity, and the claimed alAssets are burned.";

const SIZE = 56;

export default function TransmuterFlow({ label = "How a transmutation flows" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      controls="none"
      steps={[
        <>
          <strong>Deposit:</strong> Send alUSD or alETH to the Transmuter contract.
        </>,
        <>
          <strong>Vesting:</strong> Each deposit vests linearly over the Transmutation Time.
        </>,
        <>
          <strong>Earmark:</strong> As your position vests, the protocol earmarks a matching amount of borrower debt. That debt can only be settled with
          MYT collateral, which stays in place and keeps earning until you claim.
        </>,
        <>
          <strong>Claim:</strong> You receive 1 asset-worth of MYT from borrower collateral for every 1 alAsset that has vested. You can claim at any
          time after maturity, and the claimed alAssets are burned.
        </>,
      ]}
      nodes={[
        { id: "you", label: "You deposit", token: "alUSD", size: SIZE, sub: "alUSD or alETH", step: 0 },
        { id: "transmuter", label: "Transmuter", token: "Transmuter", size: SIZE, sub: "Vesting", caseSensitive: true, step: 1 },
        { id: "collateral", label: "Borrower loans", token: "mixUSDC", size: SIZE, sub: "MYT collateral", step: 2, caseSensitive: true },
        { id: "out", label: "You claim", token: "mixUSDC", size: SIZE, sub: "MYT", step: 3 },
      ]}
      beams={[
        { id: "deposit", from: "you", to: "transmuter" },
        { id: "earmark", from: "transmuter", to: "collateral", dashed: true, still: true },
        { id: "claim", from: "collateral", to: "out" },
      ]}
      frames={[
        { beams: ["deposit"], step: 0 },
        { beams: [], lit: ["transmuter"], progress: ["transmuter"], step: 1 },
        { beams: ["earmark"], tags: { collateral: "Debt earmarked" }, step: 2 },
        { beams: ["claim"], step: 3 },
      ]}
      stepMs={3200}
      loop
      layout={{ wide: '"you transmuter collateral out"', columns: "repeat(4, minmax(0, 1fr))", align: "start", phone: "column", minHeight: 150 }}
    />
  );
}
