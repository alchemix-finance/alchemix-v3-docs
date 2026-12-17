// Risk Considerations, Liquidation risk. The first bar sets the share of the
// MYT lost, the second sets the position's LTV.
//
//   LTV after loss = LTV / (1 - loss)
//
// Max and liquidation LTV come from chain (useChainParams; AlchemistV3
// minimumCollateralization and collateralizationLowerBound).
import React, { useState } from "react";
import Frame from "../Frame";
import HealthSlider from "../HealthSlider";
import useChainParams from "../useChainParams";
import { formatValue } from "../hooks";
import styles from "./LossExplorer.module.css";

// One decimal where it matters: 94.9% must not read as "95%" next to "Not
// subject to liquidation". Whole numbers stay whole (90%, 95%).
const PCT1 = { style: "percent", maximumFractionDigits: 1 };

function status(after, liqPct) {
  // The page's own definition: "bad debt (user debt is worth more than user collateral)".
  if (after > 100) return { name: "Bad debt", why: "The debt is worth more than the collateral" };
  if (after >= liqPct) return { name: "Eligible for liquidation", why: `At or above the ${liqPct}% liquidation LTV` };
  return { name: "Not subject to liquidation", why: `Below the ${liqPct}% liquidation LTV` };
}

export default function LossExplorer({ chain = "ethereum", asset = "eth", initialLtv = 36, initialLoss = 60 }) {
  const p = useChainParams(chain, asset);
  const maxPct = Math.round((p?.maxLtv ?? 0.9) * 1000) / 10;
  const liqPct = Math.round((p?.liqLtv ?? 0.95) * 1000) / 10;

  const [ltv, setLtv] = useState(initialLtv);
  const [loss, setLoss] = useState(initialLoss);
  // True while either bar is dragged, so the other follows the pointer without easing.
  const [live, setLive] = useState(false);
  const after = ltv / (1 - loss / 100);
  const state = status(after, liqPct);
  const afterText = formatValue(after / 100, { format: PCT1 });

  const valueText = `Share of the MYT lost ${loss}%. Your LTV ${ltv}%. LTV after the loss ${afterText}, ${state.name.toLowerCase()}.`;
  const summary =
    `A position at ${ltv}% LTV. A loss of ${loss}% in the MYT shrinks the collateral and leaves the debt the same, so the LTV moves to ${afterText} ` +
    `(${state.name.toLowerCase()}). Max LTV ${maxPct}% and liquidation LTV ${liqPct}% do not move.`;

  return (
    <Frame
      label="LTV after a loss in the MYT"
      srSummary={summary}
      result={[
        {
          label: "LTV after the loss",
          value: after / 100,
          format: PCT1,
          note: loss === 0 ? undefined : `Your ${ltv}% LTV ÷ the ${100 - loss}% of collateral left`,
        },
        { label: "Your position", text: state.name, note: state.why },
      ]}
    >
      <div className={styles.explorer}>
        <HealthSlider
          label="Drag to change the share of the MYT lost"
          valueLabel="MYT lost"
          value={loss}
          max={90}
          onChange={setLoss}
          valueText={valueText}
          parts={[]}
          instant={live}
          onDragChange={setLive}
        />
        <HealthSlider
          label="Drag to change your LTV"
          value={ltv}
          min={1}
          max={Math.floor(maxPct)}
          onChange={setLtv}
          valueText={valueText}
          after={{ value: after, label: "After the loss" }}
          parts={[]}
          markers={[
            { at: maxPct, label: "Max LTV", tone: "max" },
            { at: liqPct, label: "Liquidation LTV", tone: "liq" },
          ]}
          instant={live}
          onDragChange={setLive}
        />
      </div>
    </Frame>
  );
}
