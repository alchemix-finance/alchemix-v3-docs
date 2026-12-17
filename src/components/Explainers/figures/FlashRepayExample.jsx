// Flash Repay example. The loan is the one on How the Peg Works (1,000 USDC
// deposited, 900 alUSD borrowed and sold at 0.97).
//
// 900 alUSD at 0.99 is 891 USDC, plus the 0.05% swap fee: about 891.45 USDC.
// 900 minus 891.45 leaves about 8.55 USDC. 27 minus 8.55 is 18.45.
import React from "react";
import BeamStage from "../BeamStage";

// The flashloan is a Morpho flashloan inside an Enso bundle: no user tokens
// enter the bundle.
const STEPS = [
  "The app borrows about 891.45 USDC from Morpho as a flashloan.",
  "It swaps that USDC for 900 alUSD at 0.99, after the 0.05% swap fee.",
  "It burns the 900 alUSD against your position, which clears 900 alUSD of debt at 1:1.",
  "It withdraws about 891.45 USDC of your collateral and pays the flashloan back.",
  "Clearing 900 alUSD of debt took about 891.45 USDC of your collateral. The 8.55 USDC difference stays in your position.",
];

const SR = `Example. alUSD trades at 0.99 USDC. ${STEPS.join(" ")}`;
// Amounts on the drawing are to the cent; the steps say "about".
const TAGS = { position: "8.55 USDC kept" };
const SIZE = 56;

export default function FlashRepayExample({ label = "A Flash Repay of 900 alUSD with alUSD at 0.99 USDC" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      steps={STEPS}
      controls="none"
      nodes={[
        { id: "loan", label: "Morpho lends", token: "Morpho", size: SIZE, sub: "891.45 USDC", caseSensitive: true, step: 0 },
        { id: "exchange", label: "Exchange", token: "Exchanges", size: SIZE, sub: "0.99 USDC", caseSensitive: true, step: 1 },
        { id: "alusd", label: "The app gets", token: "alUSD", size: SIZE, sub: "900 alUSD", caseSensitive: true, step: 1 },
        { id: "position", label: "Your position", token: "AlchemixMark", size: SIZE, sub: "−900 alUSD", caseSensitive: true, step: 2 },
        { id: "repaid", label: "Morpho repaid", token: "Morpho", size: SIZE, sub: "891.45 USDC", caseSensitive: true, step: 3 },
      ]}
      beams={[
        { id: "swap", from: "loan", to: "exchange" },
        { id: "bought", from: "exchange", to: "alusd" },
        { id: "burn", from: "alusd", to: "position" },
        { id: "repay", from: "position", to: "repaid" },
      ]}
      frames={[
        { beams: [], lit: ["loan"], tags: TAGS, step: 0 },
        { beams: ["swap", "bought"], tags: TAGS, step: 1 },
        { beams: ["burn"], tags: TAGS, step: 2 },
        { beams: ["repay"], tags: TAGS, step: 3 },
        { beams: [], lit: ["position"], tags: TAGS, step: 4 },
      ]}
      stepMs={6000}
      loop
      layout={{ wide: '"loan exchange alusd position repaid"', columns: "repeat(5, minmax(0, 1fr))", align: "start", phone: "column", phoneMax: 640, minHeight: 190 }}
    />
  );
}
