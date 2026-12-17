// Mix-Yield Token: a deposit spread across the vault's strategies. The light
// running back stands for value, not a transfer: yield accrues inside each
// strategy position and counts toward the vault's totalAssets.
//
// The weights are Ethereum mixWETH's split, read on-chain on AS_OF
// (allocation / totalAssets). Strategies registered at 0.00% are left out.
// Strategy names follow the Security & Audits table.
import React, { useRef } from "react";
import BeamStage from "../BeamStage";
import { useWidth, PHONE_MAX } from "../hooks";

const STRATEGIES = [
  { id: "toke", label: "Auto Finance (Tokemak)", token: "Tokemak", w: 28.72 },
  { id: "yearn2", label: "Yearn WETH-2", token: "YFI", w: 28.28 },
  { id: "lido", label: "Lido (wstETH)", token: "LDO", w: 22.66 },
  { id: "yearn1", label: "Yearn WETH-1", token: "YFI", w: 12.67 },
  { id: "sdt", label: "Stake DAO (ETH+/WETH)", token: "SDT", w: 5.65 },
  { id: "frax", label: "Frax (sfrxETH)", token: "SFRXETH", w: 1.47 },
];
const AS_OF = "2026-12-15";

const pct = (w) => `${w.toFixed(1)}%`;

const SR = [
  "You deposit ETH into the Ethereum mixWETH vault and hold MYT.",
  `The vault spreads deposits across strategies. On-chain split on ${AS_OF}: ${STRATEGIES.map((s) => `${s.label} ${pct(s.w)}`).join(", ")}.`,
  "Yield accrues in the strategies and is reflected in the redemption value of MYT.",
].join(" ");

export default function MytAllocation({ label = "Where a Mix-Yield Token deposit goes" }) {
  // On a phone the chips indent past the widest circle, so a smaller vault
  // circle leaves the strategy names room for two lines instead of three.
  const box = useRef(null);
  const phone = useWidth(box, 760) - 40 < PHONE_MAX;
  return (
    <div ref={box}>
      <BeamStage
        label={label}
        srSummary={SR}
        steps={[
          "You deposit ETH into the vault and receive MYT, the token for your share of the vault.",
          "The vault spreads its deposits across its yield strategies.",
          "As the strategies earn yield, the redemption value of each MYT increases.",
        ]}
        controls="none"
        nodes={[
          // tagSpace: same height as the vault's "Yield accrues" row, so the two circles stay level.
          { id: "you", label: "You deposit", token: "ETH", sub: "ETH" },
          { id: "vault", label: "Mix ETH vault", token: "mixWETH", size: phone ? "md" : "lg", sub: "You get MYT", caseSensitive: true },
          ...STRATEGIES.map((s) => ({ id: s.id, kind: "chip", group: "strategies", label: s.label, token: s.token, sub: pct(s.w) })),
        ]}
        beams={[
          { id: "in", from: "you", to: "vault" },
          ...STRATEGIES.map((s, i) => ({ id: `out-${s.id}`, from: "vault", to: s.id, curvature: (2.5 - i) * 16, phoneCurvature: 0 })),
          // Same paths, light running back, no second line drawn.
          ...STRATEGIES.map((s, i) => ({ id: `back-${s.id}`, from: "vault", to: s.id, reverse: true, ghost: true, curvature: (2.5 - i) * 16, phoneCurvature: 0 })),
        ]}
        frames={[
          { beams: ["in"], step: 0 },
          { beams: STRATEGIES.map((s) => `out-${s.id}`), step: 1 },
          { beams: STRATEGIES.map((s) => `back-${s.id}`), step: 2 },
        ]}
        stepMs={3200}
        loop
        layout={{ wide: '"you vault strategies"', columns: "0.75fr 0.95fr 2.1fr", phone: "column", minHeight: 340 }}
      />
    </div>
  );
}
