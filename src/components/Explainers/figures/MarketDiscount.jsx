// How the Peg Works, market discount example. The debt is in alUSD, not USDC.
import React from "react";
import BeamStage from "../BeamStage";

const SR =
  "Example. Deposit 1,000 USDC into an Alchemix vault as collateral and borrow 900 alUSD against it (90% LTV). Your debt is 900 alUSD. Sell the 900 alUSD on an exchange, where alUSD trades at 0.97 USDC: selling yields 873 USDC, 27 USDC less than the face value of the debt. That 27 USDC is the market discount, the cost of the loan.";

const TAGS = { out: "−27 USDC" };
const SIZE = 56;

export default function MarketDiscount({ label = "Borrowing alUSD at face value and selling it at the market price" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      steps={[
        "Deposit 1,000 USDC into an Alchemix vault as collateral.",
        "Borrow 900 alUSD against it (90% LTV). The vault mints the alUSD, and your debt is 900 alUSD.",
        "Sell the 900 alUSD on an exchange, where alUSD trades at 0.97 USDC.",
        "Selling yields 873 USDC, 27 USDC less than the 900 alUSD of debt at face value. That 27 USDC is the market discount, the cost of the loan.",
      ]}
      controls="none"
      nodes={[
        { id: "deposit", label: "You deposit", token: "USDC", size: SIZE, sub: "1,000 USDC", step: 0 },
        { id: "vault", label: "Alchemix vault", token: "AlchemixMark", size: SIZE, caseSensitive: true, step: 0 },
        { id: "alusd", label: "You borrow", token: "alUSD", size: SIZE, sub: "900 alUSD", step: 1 },
        { id: "exchange", label: "Exchange", token: "Exchanges", size: SIZE, sub: "0.97 USDC", caseSensitive: true, step: 2 },
        { id: "out", label: "You receive", token: "USDC", size: SIZE, sub: "873 USDC", step: 3 },
      ]}
      beams={[
        { id: "collateral", from: "deposit", to: "vault" },
        { id: "mint", from: "vault", to: "alusd" },
        { id: "sell", from: "alusd", to: "exchange" },
        { id: "sold", from: "exchange", to: "out" },
      ]}
      frames={[
        { beams: ["collateral"], tags: TAGS, step: 0 },
        { beams: ["mint"], tags: TAGS, step: 1 },
        { beams: ["sell"], tags: TAGS, step: 2 },
        { beams: ["sold"], tags: TAGS, step: 3 },
      ]}
      stepMs={3200}
      loop
      layout={{ wide: '"deposit vault alusd exchange out"', columns: "repeat(5, minmax(0, 1fr))", align: "start", phone: "column", phoneMax: 640, minHeight: 170 }}
    />
  );
}
