import React from "react";
import BrowserOnly from "@docusaurus/BrowserOnly";
import styles from "./styles.module.css";

// A faint, still layer of film grain on the page's ground, behind all
// content, from Paper's StaticMeshGradient shader (its grain overlay on a
// clear ground). It is drawn once, not animated: moving grain reads as a TV
// screen, and per-pixel static reads as cheap next to Paper's softer grain.
export default function PageGrain() {
  return (
    <BrowserOnly>
      {() => {
        const { StaticMeshGradient } = require("@paper-design/shaders-react");
        return (
          <div className={styles.grain} aria-hidden="true">
            <StaticMeshGradient
              style={{ width: "100%", height: "100%" }}
              colors={["#00000000"]}
              grainMixer={0}
              grainOverlay={1}
              speed={0}
            />
          </div>
        );
      }}
    </BrowserOnly>
  );
}
