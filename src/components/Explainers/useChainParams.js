import { useChainReads, FALLBACK, FEE_SPEC, wad } from "@site/src/components/FeeValue/useAlchemixFees";

/**
 * Live market parameters for the figures, so no figure hard-codes a fee, an
 * LTV bound or a Transmuter term. Built on useAlchemixFees' reader (the fees
 * come from the same cached calls, so FeeValue and the figures never disagree)
 * plus four more reads from the same contracts:
 *
 *   Alchemist.minimumCollateralization()           0xe8b6571b  WAD  1.1111 -> 90% max LTV
 *   Alchemist.collateralizationLowerBound()        0x53e5bce6  WAD  1.0526 -> 95% liquidation LTV
 *   Alchemist.liquidationTargetCollateralization() 0x13bf77e6  WAD  1.1111 -> 90% target after a liquidation
 *   Transmuter.timeToTransmute()                   0xaadf155e  blocks
 *
 *   const p = useChainParams("ethereum", "eth");
 *   p.protocolFee   0.0025      p.maxLtv   0.9      p.termDays  120.8
 *   p.asOf          "2026-12-15" until the live read lands, then today's date
 *   p.live          true once all nine reads for the market have landed
 *
 *   const all = useChainParams();   // { ethereum: { eth, usdc }, optimism: {...}, arbitrum: {...}, base: { usdc } }
 *
 * Every value has a fallback, read from chain on FALLBACK_DATE, so a figure always shows a true number. Show `asOf`
 * next to any value a figure prints. A market is live as a whole or falls back
 * as a whole, so `asOf` is true for every value of that market.
 *
 * Only the markets asked for are read, each value once per page load (the
 * cache and request batching live in useAlchemixFees.js).
 */

export const FALLBACK_DATE = "2026-12-15";

// Seconds per block, as each Transmuter counts blocks. Arbitrum's block.number
// is the Ethereum (L1) block number, so it counts 12 s blocks.
export const BLOCK_SECONDS = { ethereum: 12, optimism: 2, arbitrum: 12, base: 0.2 };

export const CHAIN_LABELS = { ethereum: "Ethereum", optimism: "Optimism", arbitrum: "Arbitrum", base: "Base" };

const SEL = {
  minimumCollateralization: "0xe8b6571b",
  collateralizationLowerBound: "0x53e5bce6",
  liquidationTargetCollateralization: "0x13bf77e6",
  timeToTransmute: "0xaadf155e",
};

const MIN_COLL = 1.111111111111111111;
const LOWER = 1.05263157895;
const BOUNDS = { minimumCollateralization: MIN_COLL, collateralizationLowerBound: LOWER, liquidationTargetCollateralization: MIN_COLL };

const EXTRA_FALLBACK = {
  ethereum: { eth: { ...BOUNDS, timeToTransmute: 870000 }, usdc: { ...BOUNDS, timeToTransmute: 870000 } },
  optimism: { eth: { ...BOUNDS, timeToTransmute: 4536000 }, usdc: { ...BOUNDS, timeToTransmute: 3888000 } },
  arbitrum: { eth: { ...BOUNDS, timeToTransmute: 1095750 }, usdc: { ...BOUNDS, timeToTransmute: 1095750 } },
  base: { usdc: { ...BOUNDS, timeToTransmute: 12096000 } },
};

const num = (v) => (v == null ? null : Number(v));

// One spec for the nine reads a market needs: the five fees (FEE_SPEC, the
// same calls FeeValue makes, so they share one cache) and the four above.
const SPEC = {
  ...FEE_SPEC,
  minimumCollateralization: ["alchemist", SEL.minimumCollateralization, wad],
  collateralizationLowerBound: ["alchemist", SEL.collateralizationLowerBound, wad],
  liquidationTargetCollateralization: ["alchemist", SEL.liquidationTargetCollateralization, wad],
  timeToTransmute: ["transmuter", SEL.timeToTransmute, num],
};

// Read the date once per page load: every live value on the page was read in it.
let _today = null;
const today = () => (_today ??= new Date().toISOString().slice(0, 10));

// A market is either wholly live (every one of its nine reads answered, dated
// today) or wholly the fallback (dated FALLBACK_DATE). Never a mix, so the
// date a figure prints always belongs to every value it shows.
function market(chain, asset, read) {
  const fb = { ...FALLBACK[chain]?.[asset], ...EXTRA_FALLBACK[chain]?.[asset] };
  if (!FALLBACK[chain]?.[asset]) return null;
  const r = read?.[chain]?.[asset];
  const live = !!r && Object.values(r).every((x) => x != null);
  const v = live ? r : fb;
  const blockSeconds = BLOCK_SECONDS[chain];
  return {
    chain,
    asset,
    chainLabel: CHAIN_LABELS[chain],
    protocolFee: v.redemption,
    liquidatorFee: v.liquidator,
    exitFee: v.earlyExit,
    transmutationFee: v.transmuter,
    performanceFee: v.myt,
    minimumCollateralization: v.minimumCollateralization,
    collateralizationLowerBound: v.collateralizationLowerBound,
    liquidationTargetCollateralization: v.liquidationTargetCollateralization,
    maxLtv: 1 / v.minimumCollateralization,
    liqLtv: 1 / v.collateralizationLowerBound,
    targetLtv: 1 / v.liquidationTargetCollateralization,
    timeToTransmute: v.timeToTransmute,
    blockSeconds,
    termDays: (v.timeToTransmute * blockSeconds) / 86400,
    live,
    asOf: live ? today() : FALLBACK_DATE,
  };
}

const ALL = Object.entries(EXTRA_FALLBACK).flatMap(([c, assets]) => Object.keys(assets).map((a) => [c, a]));

export default function useChainParams(chain, asset) {
  const a = chain ? asset || (chain === "base" ? "usdc" : "eth") : null;
  // Only the market asked for is read; useChainParams() reads all seven.
  const { values } = useChainReads(SPEC, chain ? [[chain, a]] : ALL);
  if (chain) return market(chain, a, values);
  const all = {};
  for (const [c, assets] of Object.entries(EXTRA_FALLBACK)) {
    all[c] = {};
    for (const x of Object.keys(assets)) all[c][x] = market(c, x, values);
  }
  return all;
}
