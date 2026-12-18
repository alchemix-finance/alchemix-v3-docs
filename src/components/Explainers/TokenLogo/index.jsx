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

// Marks the app draws itself, in the page ink. The Transmuter is the flask
// from the app's landing page (src/components/landing/graphics/Transmuter.tsx
// in the frontend), without the plate behind it.
const DRAWN = {
  Transmuter: {
    viewBox: "21 19 112 112",
    paths: [
      "M48.7378 110.978C48.7378 120.566 62.2958 128.344 79.0231 128.344C95.7505 128.344 109.308 120.576 109.308 110.978L87.24 45.6338H70.8257L48.7573 110.978H48.7378Z",
      "M79.0231 110.978V39.0787C79.0231 18.8757 49.7844 16.1657 46.8205 39.0787C43.9641 61.1308 57.9916 74.6517 66.0618 81.9209C79.023 93.6122 79.0231 110.968 79.0231 110.968V110.978Z",
    ],
  },
};

// No published logo in the packages we use: a letter in a ring.
const MONO = {
  Tokemak: "T",
  EtherFi: "e",
  Morpho: "M",
  Swap: "S",
  Exchanges: "Ex",
  Liquidator: "L",
  Wallet: "W",
};

export const TOKEN_KEYS = [...Object.keys(BRAND), ...Object.keys(ICONS), ...Object.keys(DRAWN), ...Object.keys(MONO)];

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
  const drawn = DRAWN[token];
  if (drawn && !mono) {
    return (
      <svg width={size} height={size} viewBox={drawn.viewBox} fill="none" className={`${styles.icon} ${className}`} aria-hidden="true">
        {drawn.paths.map((d) => (
          <path key={d} d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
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
