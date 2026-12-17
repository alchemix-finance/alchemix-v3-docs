// Architecture Overview: the three core contracts and the links between them.
//
//   MYT -> Alchemist: collateral. AlchemistV3 deposit pulls MYT shares.
//   Alchemist -> Transmuter: MYT shares from repay, _forceRepay,
//     _doLiquidation and selfLiquidate.
//   Transmuter -> Alchemist: claimRedemption calls alchemist.redeem
//     (onlyTransmuter).
import React from "react";
import BeamStage from "../BeamStage";

const STEPS = [
  "Users deposit MYT into the Alchemist as collateral and mint alAssets against it as debt.",
  "Repayments and liquidations send MYT shares from the Alchemist to the Transmuter.",
  <>
    The Transmuter pays claims in MYT shares it already holds, and calls <code>redeem()</code> on the Alchemist for the remainder.
  </>,
];

const SR =
  "A link labeled Collateral runs from Mix-Yield Token (MYT) to the Alchemist. " +
  "A link labeled MYT shares runs from the Alchemist to the Transmuter, and a link labeled redeem() runs from the Transmuter to the Alchemist. " +
  "MYT is the collateral for the Alchemist. The Transmuter pays claims in MYT shares it already holds, and calls redeem() on the Alchemist for the remainder.";

export default function ContractMap() {
  return (
    <BeamStage
      label="How the core contracts connect"
      srSummary={SR}
      steps={STEPS}
      controls="none"
      nodes={[
        { id: "myt", label: "Mix-Yield Token (MYT)", token: "mixWETH", caseSensitive: true, step: 0 },
        { id: "alchemist", label: "Alchemist", token: "AlchemixMark", size: "lg", caseSensitive: true, step: 1 },
        { id: "transmuter", label: "Transmuter", token: "Transmuter", caseSensitive: true, step: 2 },
      ]}
      beams={[
        { id: "collateral", from: "myt", to: "alchemist", badge: "Collateral" },
        { id: "shares", from: "alchemist", to: "transmuter", badge: "MYT shares", curvature: 44, phoneCurvature: 0 },
        { id: "redeem", from: "alchemist", to: "transmuter", reverse: true, badge: "redeem()", curvature: -44, phone: false },
      ]}
      frames={[
        { beams: ["collateral"], step: 0 },
        { beams: ["shares"], step: 1 },
        { beams: ["redeem"], step: 2 },
      ]}
      stepMs={3200}
      loop
      layout={{ wide: '"myt alchemist transmuter"', columns: "1fr 1.2fr 1fr", phone: "column", minHeight: 240 }}
    />
  );
}
