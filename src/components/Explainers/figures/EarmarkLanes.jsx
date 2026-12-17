import React from "react";
import Frame from "../Frame";
import styles from "./EarmarkLanes.module.css";

// Redemption Rate, Temporal leverage: two rows on one timeline.
//
// AlchemistV3.redeem converts the redeemed debt to MYT at the claim
// (collRedeemed = convertDebtTokensToYield(effectiveRedeemed)), and the
// transfer out of the vault happens then, so the collateral earns until it.

const SR =
  "Two timelines from earmark to claim. Alchemix v3: the earmarked collateral stays in the vault and keeps earning until the claim, " +
  "when it transfers out. That extra yield is temporal leverage. Many other protocols: the matching collateral is sold at the earmark and stops earning.";

export default function EarmarkLanes() {
  return (
    <Frame label="Temporal leverage: from earmark to settlement" srSummary={SR}>
      <div className={styles.lanes} aria-hidden="true">
        <span className={styles.laneName}>Alchemix v3</span>
        <div className={styles.lane}>
          <div className={styles.earning}>
            <span>Earmarked collateral keeps earning</span>
          </div>
          <span className={styles.endNote}>Transfers out at the claim</span>
        </div>

        <span className={styles.laneName}>Many other protocols</span>
        <div className={styles.lane}>
          <div className={styles.idle}>
            <span>Sold at the earmark, stops earning</span>
          </div>
        </div>

        <span />
        <div className={styles.axis}>
          <span>Earmark</span>
          <span>Claim</span>
        </div>
      </div>
    </Frame>
  );
}
