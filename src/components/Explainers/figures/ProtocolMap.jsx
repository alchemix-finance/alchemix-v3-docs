// The three parts of Alchemix v3 and how they connect.
//
//   1 Vault -> 2 Self-repaying loan: the vault deposit is the loan's collateral.
//   3 Transmuter -> 2 Self-repaying loan: Transmuter redemptions pay the debt
//     down from that collateral (a claim redeems alAssets 1:1 for collateral
//     taken from borrowers' positions and cancels the same amount of debt).
//
// Plain HTML and CSS instead of BeamStage: the stops are links, and
// BeamStage's stage is aria-hidden.
//
// Props
//   links    false drops the section links. Default true.
//   heading  the line above the drawing.
//   layout   "auto" (default): side by side when the figure has 680px or more,
//            stacked below that. "row": always side by side. "stack": always
//            stacked.
import React from "react";
import Frame from "../Frame";
import styles from "./ProtocolMap.module.css";

const STOPS = [
  { n: 1, name: "Vault", text: "Deposit ETH or USDC to earn yield", href: "#1-grow-savings-with-vaults" },
  { n: 2, name: "Self-repaying loan", text: "Borrow alETH or alUSD", href: "#2-access-credit-with-self-repaying-loans" },
  { n: 3, name: "Transmuter", text: "Deposit alETH or alUSD for fixed returns", href: "#3-lock-in-fixed-returns-with-the-transmuter" },
];

const HEADING = "Alchemix v3 combines three functions in one app.";

const ARROWS = { in: "Collateral for the loan", back: "Redemptions pay the debt down from collateral" };

const SR =
  "1, Vault: deposit ETH or USDC to earn yield. 2, Self-repaying loan: borrow alETH or alUSD. 3, Transmuter: deposit alETH or alUSD for fixed returns. " +
  `An arrow from the vault to the loan reads “${ARROWS.in}”. An arrow from the Transmuter to the loan reads “${ARROWS.back}”.`;

function Arrow({ text, dir }) {
  return (
    <div className={`${styles.conn} ${dir === "down" ? styles.down : styles.up}`} aria-hidden="true">
      <span className={styles.shaft}>
        <span className={styles.line} />
        <span className={styles.tip} />
      </span>
      <span className={styles.connText}>{text}</span>
    </div>
  );
}

function Stop({ stop, links }) {
  const name = `${stop.n}. ${stop.name}`;
  return (
    <div className={`${styles.stop} ${styles[`at${stop.n}`]}`}>
      <p className={styles.stopName}>
        {links ? (
          <a className={styles.stopLink} href={stop.href}>
            {name}
          </a>
        ) : (
          name
        )}
      </p>
      <p className={styles.stopText}>{stop.text}</p>
    </div>
  );
}

const LAYOUTS = { auto: styles.layAuto, row: styles.layRow, stack: "" };

export default function ProtocolMap({ links = true, heading = HEADING, layout = "auto", label = "How the vault, the loan and the Transmuter connect" }) {
  const lay = LAYOUTS[layout] ?? LAYOUTS.auto;
  return (
    <Frame label={label} heading={heading} srSummary={`${SR} ${heading}`}>
      <div className={`${styles.map} ${lay}`}>
        <div className={styles.route}>
          <Stop stop={STOPS[0]} links={links} />
          <Arrow text={ARROWS.in} dir="down" />
          <Stop stop={STOPS[1]} links={links} />
          <Arrow text={ARROWS.back} dir="up" />
          <Stop stop={STOPS[2]} links={links} />
        </div>
      </div>
    </Frame>
  );
}
