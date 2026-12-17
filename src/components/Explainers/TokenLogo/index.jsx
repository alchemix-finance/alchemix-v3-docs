import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { TokenETH, TokenUSDC, TokenYFI, TokenLDO, TokenSDT, TokenSFRXETH, TokenAAVE, TokenFLUID } from "@web3icons/react";
import styles from "./styles.module.css";

/**
 * One map from a token key to its real logo. Alchemix marks come from the
 * brand SVGs in static/img/BrandAssets/Svg (full color, as the brand draws
 * them). Other tokens come from @web3icons/react in its mono variant, so they
 * take the page ink. Anything without a published logo gets a letter in a
 * ring. Never draw a logo that does not exist.
 */
const BRAND = {
  alETH: "alETH_01.svg",
  alUSD: "alUSD_01.svg",
  alUSDb: "alUSDb_01.svg",
  mixWETH: "mixWETH_01.svg",
  mixUSDC: "mixUSDC_01.svg",
  AlchemixMark: "AlchemixMark_01.svg",
};

// Marks drawn on a transparent ground (alUSD is a pale copper disc with the
// symbol cut out, alETH a blue outline). On the light page they get a Coal
// disc behind them, the ground the brand draws its other marks on.
const BACKED = new Set(["alETH", "alUSD"]);

const ICONS = {
  ETH: TokenETH,
  WETH: TokenETH,
  USDC: TokenUSDC,
  YFI: TokenYFI,
  LDO: TokenLDO,
  SDT: TokenSDT,
  SFRXETH: TokenSFRXETH,
  AAVE: TokenAAVE,
  FLUID: TokenFLUID,
};

// No published logo in the packages we use: a letter in a ring.
const MONO = {
  Tokemak: "T",
  EtherFi: "e",
  Morpho: "M",
  Swap: "S",
  Exchanges: "Ex",
  Transmuter: "Tr",
  Liquidator: "L",
  Wallet: "W",
};

export const TOKEN_KEYS = [...Object.keys(BRAND), ...Object.keys(ICONS), ...Object.keys(MONO)];

export default function TokenLogo({ token, size = 24, mono, ring = true, className = "" }) {
  const brand = BRAND[token];
  const src = useBaseUrl(brand ? `/img/BrandAssets/Svg/${brand}` : "/");
  if (brand) {
    const backed = BACKED.has(token);
    const mark = token === "AlchemixMark";
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className={`${styles.brand} ${backed ? styles.backed : ""} ${mark ? styles.mark : ""} ${className}`}
        style={backed ? { "--backing-pad": `${Math.max(2, Math.round(size * 0.1))}px` } : undefined}
        draggable={false}
      />
    );
  }
  const Icon = ICONS[token];
  if (Icon && !mono) {
    return <Icon size={size} variant="mono" className={`${styles.icon} ${className}`} aria-hidden="true" />;
  }
  const letter = mono || MONO[token] || (token ? String(token).charAt(0) : "?");
  return (
    <span
      className={`${styles.mono} ${ring ? "" : styles.bare} ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, Math.round(size * (letter.length > 1 ? 0.36 : 0.46))) }}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}
