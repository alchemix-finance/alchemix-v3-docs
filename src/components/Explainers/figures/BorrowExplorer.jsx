// Take a Loan, Step 4: the health bar with a draggable debt edge. The result
// row is the collateral value at which the unchanged debt reaches the
// liquidation LTV. Max LTV and liquidation LTV are read from chain
// (useChainParams).
import React, { useState } from "react";
import Frame from "../Frame";
import HealthSlider from "../HealthSlider";
import useChainParams from "../useChainParams";
import { formatValue, say } from "../hooks";

// The deposit matches the app's Deposit tile in the Step 3 screenshot (1.00 WETH).
const DEPOSIT = 1;
const UNIT = "WETH";
const DEBT = "alETH";
const AMT = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

export default function BorrowExplorer() {
  const p = useChainParams("ethereum", "eth");
  const maxPct = Math.round((p?.maxLtv ?? 0.9) * 1000) / 10;
  const liqPct = Math.round((p?.liqLtv ?? 0.95) * 1000) / 10;

  const [ltv, setLtv] = useState(50);
  const borrow = (ltv / 100) * DEPOSIT;
  const fmt = (v) => formatValue(v, { format: AMT });
  // The collateral value at which the unchanged debt is the liquidation LTV of it.
  const floor = borrow / (liqPct / 100);
  const THREE = { minimumFractionDigits: 3, maximumFractionDigits: 3 };
  const PCT1 = { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 };

  const readoutText = `Borrow ${fmt(borrow)} ${DEBT} against ${fmt(DEPOSIT)} ${UNIT}, LTV ${ltv}%`;

  const summary =
    say(
      `Example. Borrowing ${fmt(borrow)} ${DEBT} against a ${fmt(DEPOSIT)} ${UNIT} deposit is ${ltv}% LTV`,
      `Max LTV is ${maxPct}% and liquidation LTV is ${liqPct}%`,
    ) + ".";

  return (
    <Frame
      label="Borrow amount and LTV"
      srSummary={summary}
      facts={[
        { label: "You deposited", value: DEPOSIT, format: AMT, suffix: ` ${UNIT}`, token: "ETH" },
        { label: "You borrow", value: borrow, format: AMT, suffix: ` ${DEBT}`, token: DEBT },
      ]}
      result={
        ltv === 0
          ? [{ label: "With no debt", text: "Cannot be liquidated" }]
          : [
              {
                label: "Liquidated if your collateral’s value falls to",
                value: floor,
                format: THREE,
                suffix: ` ${UNIT}`,
                note: `Your ${fmt(borrow)} ${DEBT} of debt is ${liqPct}% of that`,
              },
              { label: "A loss of", value: 1 - floor / DEPOSIT, format: PCT1, note: `from ${fmt(DEPOSIT)} ${UNIT}` },
            ]
      }
    >
      <HealthSlider
        label="Drag to change the amount you borrow"
        value={ltv}
        max={Math.floor(maxPct)}
        onChange={setLtv}
        valueText={readoutText}
        markers={[
          { at: maxPct, label: "Max LTV", tone: "max" },
          { at: liqPct, label: "Liquidation LTV", tone: "liq" },
        ]}
      />
    </Frame>
  );
}
