import React from "react";
import TokenLogo from "../TokenLogo";
import styles from "./styles.module.css";

/**
 * A segmented control made of plain buttons (aria-pressed). No package.
 *
 *   <MarketToggle
 *     label="Market"
 *     options={[{ id: "ethereum", label: "Ethereum" }, { id: "base", label: "Base" }]}
 *     value={market}
 *     onChange={setMarket}
 *   />
 *
 * options           id, label, token (optional logo key), disabled
 * value / onChange  the selected id, and the setter
 * label             accessible name of the group
 * fullWidthOnPhone  the buttons share the full width under 520px (default true)
 * size              "md" | "sm"
 */
export default function MarketToggle({ options = [], value, onChange, label, fullWidthOnPhone = true, size = "md", className = "" }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`${styles.toggle} ${fullWidthOnPhone ? styles.full : ""} ${size === "sm" ? styles.sm : ""} ${className}`}
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            disabled={o.disabled}
            className={`${styles.option} ${on ? styles.on : ""}`}
            onClick={() => !on && onChange && onChange(o.id)}
          >
            {o.token ? <TokenLogo token={o.token} size={16} mono={o.mono} /> : null}
            <span>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
