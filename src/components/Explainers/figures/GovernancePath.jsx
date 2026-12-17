// On-chain Governance: two rows, each from token holders to the contracts.
// The upper row is governance today (Snapshot, then the multisig). The lower
// row is the on-chain system, drawn dashed and tagged "Not live". Each row has
// its own end circles, so every line is level.
import React from "react";
import BeamStage from "../BeamStage";

const STEPS = [
  "Today, token holders signal through Snapshot.",
  "DAO decisions are executed by the Alchemix multisig.",
  "The on-chain governance system is being built on the Aragon OSx DAO framework, with a new ALCX staking system, vqALCX, that administers the contracts.",
  "Once it is live, the multisig’s on-chain powers will move to on-chain governance in stages.",
];

const SR = STEPS.join(" ");
const TAGS = { holders: "Today", holders2: "Not live" };

export default function GovernancePath({ label = "From the multisig to on-chain governance" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      steps={STEPS}
      controls="none"
      nodes={[
        { id: "holders", label: "Token holders", mono: "T", caseSensitive: true, step: 0 },
        { id: "snapshot", label: "Snapshot", mono: "S", caseSensitive: true, step: 0 },
        { id: "multisig", label: "Alchemix multisig", mono: "M", caseSensitive: true, step: 1 },
        { id: "contracts", label: "Contracts", token: "AlchemixMark", caseSensitive: true, step: 1 },
        { id: "holders2", label: "Token holders", mono: "T", caseSensitive: true, step: 2 },
        { id: "vq", label: "vqALCX", mono: "vq", caseSensitive: true, step: 2 },
        { id: "contracts2", label: "Contracts", token: "AlchemixMark", caseSensitive: true, step: 2 },
      ]}
      beams={[
        { id: "signal", from: "holders", to: "snapshot" },
        { id: "result", from: "snapshot", to: "multisig" },
        { id: "execute", from: "multisig", to: "contracts" },
        { id: "stake", from: "holders2", to: "vq", dashed: true },
        { id: "administer", from: "vq", to: "contracts2", dashed: true },
      ]}
      frames={[
        { beams: ["signal"], tags: TAGS, step: 0 },
        { beams: ["result", "execute"], tags: TAGS, step: 1 },
        { beams: ["stake", "administer"], tags: TAGS, step: 2 },
        // The move is from one line into the contracts to the other: both light.
        { beams: ["execute", "administer"], tags: TAGS, step: 3 },
      ]}
      stepMs={6000}
      loop
      layout={{
        wide: ['"holders snapshot multisig contracts"', '"holders2 vq vq contracts2"'],
        columns: "repeat(4, minmax(0, 1fr))",
        rows: "auto auto",
        // Circles share a top edge, so a tag under one name does not tilt its line.
        align: "start",
        phone: ['"holders holders2"', '"snapshot vq"', '"multisig vq"', '"contracts contracts2"'],
        // The right column is wider, so its tag clears the screen edge.
        phoneColumns: "0.85fr 1.15fr",
        // Logo left, name right: the phone's lines run straight down between logos.
        phoneNodes: "row",
        minHeight: 0,
      }}
    />
  );
}
