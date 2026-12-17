// Transmuter, "Fixed-rate yield example" (alUSD = 0.96 USDC, 90-day term): buy
// alUSD below face value, lock it for the term, receive the full value.
import React from "react";
import BeamStage from "../BeamStage";

const SR =
  "Example. alUSD trades at 0.96 USDC on exchanges and the Transmuter term is 90 days. Buy alUSD on an exchange: 10,000 USDC buys about 10,416 alUSD. Deposit the 10,416 alUSD into the Transmuter, which locks it for the 90-day term. At maturity, claim 10,416 USDC (via MYT). The profit is 416 USDC, 4.16% in 90 days or about 16.9% APR.";

const TAGS = { out: "+416 USDC" };
const SIZE = 56;

export default function TransmuterReturn({ label = "Buying alUSD below face value and redeeming it in the Transmuter" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      steps={[
        "Buy alUSD on an exchange. At 0.96 USDC each, 10,000 USDC buys about 10,416 alUSD.",
        "Deposit the 10,416 alUSD into the Transmuter.",
        "The Transmuter locks the alUSD for the 90-day term.",
        "At maturity, claim 10,416 USDC from the Transmuter, 1 for each alUSD. You paid 10,000 USDC, so the profit is 416 USDC: 4.16% in 90 days, about 16.9% APR.",
      ]}
      controls="none"
      nodes={[
        { id: "pay", label: "You pay", token: "USDC", size: SIZE, sub: "10,000 USDC", step: 0 },
        { id: "exchange", label: "Exchange", token: "Exchanges", size: SIZE, sub: "0.96 USDC", caseSensitive: true, step: 0 },
        { id: "alusd", label: "You get", token: "alUSD", size: SIZE, sub: "~10,416 alUSD", step: 1 },
        { id: "transmuter", label: "Transmuter", token: "Transmuter", size: SIZE, sub: "90 days", caseSensitive: true, step: 2 },
        { id: "out", label: "You claim", token: "USDC", size: SIZE, sub: "10,416 USDC", step: 3 },
      ]}
      beams={[
        { id: "buy", from: "pay", to: "exchange" },
        { id: "bought", from: "exchange", to: "alusd" },
        { id: "deposit", from: "alusd", to: "transmuter" },
        { id: "claim", from: "transmuter", to: "out" },
      ]}
      frames={[
        { beams: ["buy", "bought"], tags: TAGS, step: 0 },
        { beams: ["deposit"], tags: TAGS, step: 1 },
        { beams: [], lit: ["transmuter"], progress: ["transmuter"], tags: TAGS, step: 2 },
        { beams: ["claim"], tags: TAGS, step: 3 },
      ]}
      stepMs={3200}
      loop
      layout={{ wide: '"pay exchange alusd transmuter out"', columns: "repeat(5, minmax(0, 1fr))", align: "start", phone: "column", phoneMax: 640, minHeight: 170 }}
    />
  );
}
