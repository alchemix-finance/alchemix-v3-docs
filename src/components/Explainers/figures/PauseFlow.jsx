// Security & Audits, "Real-time threat monitoring". A line is drawn only to what
// a pause can stop. The pause flags are depositsPaused and loansPaused on
// AlchemistV3.
import React from "react";
import BeamStage from "../BeamStage";

const STOPPED = [
  { id: "deposits", label: "New deposits" },
  { id: "loans", label: "New loans" },
];
const OPEN = [
  { id: "withdrawals", label: "Withdrawals" },
  { id: "repayments", label: "Repayments" },
  { id: "liquidations", label: "Liquidations" },
  { id: "claims", label: "Transmuter claims" },
];
const OPEN_TAGS = Object.fromEntries(OPEN.map((a) => [a.id, "Open"]));
const BEFORE = { ...Object.fromEntries(STOPPED.map((a) => [a.id, "Open"])), ...OPEN_TAGS };
const AFTER = { ...Object.fromEntries(STOPPED.map((a) => [a.id, "Paused"])), ...OPEN_TAGS };

const SR =
  "Hypernative’s alerts feed the Guardian circuit breaker. Any Guardian can pause new deposits and new loans. Withdrawals, repayments, liquidations, and Transmuter claims are never blocked by a pause.";

export default function PauseFlow({ label = "What a pause stops" }) {
  return (
    <BeamStage
      label={label}
      srSummary={SR}
      steps={[
        "Hypernative’s alerts feed the Guardian circuit breaker.",
        "Any Guardian can pause new deposits and new loans.",
        "Withdrawals, repayments, liquidations, and Transmuter claims are never blocked by a pause.",
      ]}
      controls="none"
      nodes={[
        { id: "watch", label: "Hypernative", mono: "H", caseSensitive: true, step: 0 },
        { id: "guardian", label: "Guardian", mono: "G", caseSensitive: true, step: 1 },
        ...STOPPED.map((a) => ({ id: a.id, kind: "chip", group: "stopped", label: a.label, step: 1 })),
        ...OPEN.map((a) => ({ id: a.id, kind: "chip", group: "open", label: a.label, step: 2 })),
      ]}
      beams={[
        { id: "alert", from: "watch", to: "guardian" },
        ...STOPPED.map((a, i) => ({ id: `pause-${a.id}`, from: "guardian", to: a.id, curvature: (0.5 - i) * 14, phoneCurvature: 0 })),
      ]}
      frames={[
        { beams: ["alert"], tags: BEFORE, step: 0 },
        { beams: STOPPED.map((a) => `pause-${a.id}`), tags: AFTER, step: 1 },
        { lit: OPEN.map((a) => a.id), tags: AFTER, step: 2 },
      ]}
      stepMs={4500}
      loop
      layout={{ wide: ['"watch guardian stopped"', '". . open"'], columns: "0.8fr 0.8fr 1.6fr", rows: "auto auto", phone: "column", minHeight: 0 }}
    />
  );
}
