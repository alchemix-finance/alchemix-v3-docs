import { useState, useEffect } from "react";
import { readCall } from "@site/src/components/FeeValue/useAlchemixFees";

// Live MYT risk caps, read from each chain's strategy classifier.
//
// Every chain has its own classifier, and the DAO changes its caps when the
// strategy set changes (Optimism moved between September and November 2026),
// so the docs read the values instead of repeating them.
//
//   AlchemistStrategyClassifier.riskClasses(uint8)  0xf63a4cf0
//     returns (globalCap, localCap), both WAD (1e18 = 100% of the vault)
//     class 0 Conservative, 1 Moderate, 2 Aggressive
//     globalCap  all strategies of that class together
//     localCap   one strategy of that class
//
// How the allocator applies them (AlchemistAllocator._validateCaps): on every
// allocation it adds up the strategies of the SAME class and holds that total
// under globalCap. Classes are counted separately. localCap binds operators;
// the admin is held by the class total and the vault's own per-strategy caps.
//
// Optimism and Arbitrum use the same classifier address with different values
// on each chain. Verify any new address on its own chain.
const CLASSIFIERS = {
  ethereum: "0xdb7d25b0bfd1585a797f6BF7d7CCBa26E77253cc",
  optimism: "0x3C28ba0d3f400b29F75B5C79dca0614cF5cE3A70",
  arbitrum: "0x3C28ba0d3f400b29F75B5C79dca0614cF5cE3A70",
  base: "0x930750a3510E703535e943E826ABa3c364fFC1De",
};

const SELECTOR = "0xf63a4cf0";
const CLASSES = { conservative: 0, moderate: 1, aggressive: 2 };
const callData = (id) => SELECTOR + id.toString(16).padStart(64, "0");

// Read from chain on 2026-12-15. Shown until the live read lands, and kept if
// it fails, so the table is never blank. `all` and `one` are fractions of 1.
export const FALLBACK_DATE = "2026-12-15";
export const FALLBACK = {
  ethereum: { conservative: { all: 1, one: 1 }, moderate: { all: 0.6, one: 0.6 }, aggressive: { all: 0.1, one: 0.1 } },
  optimism: { conservative: { all: 1, one: 1 }, moderate: { all: 0.6, one: 0.4 }, aggressive: { all: 0.2, one: 0.2 } },
  arbitrum: { conservative: { all: 1, one: 1 }, moderate: { all: 0.4, one: 0.25 }, aggressive: { all: 0.1, one: 0.1 } },
  base: { conservative: { all: 1, one: 1 }, moderate: { all: 0.6, one: 0.4 }, aggressive: { all: 0.2, one: 0.2 } },
};

export const CHAIN_ORDER = ["ethereum", "optimism", "arbitrum", "base"];

// The call returns two 32-byte words. The shared reader hands them back as
// one number, so the first word is the high half and the second the low half.
const WORD = 256n;
const LOW = (1n << WORD) - 1n;
function decode(v) {
  if (v == null) return null;
  const all = Number(v >> WORD) / 1e18;
  const one = Number(v & LOW) / 1e18;
  // A cap is a share of the vault. Anything else is a bad read.
  if (!(all >= 0 && all <= 1 && one >= 0 && one <= 1)) return null;
  return { all, one };
}

/**
 * The caps for every chain, or for one.
 *   const caps = useRiskCaps();            // { ethereum: { conservative, moderate, aggressive }, ... }
 *   const caps = useRiskCaps("ethereum");  // { conservative, moderate, aggressive }
 * Each class is { all, one } as fractions of 1. Values start as FALLBACK and
 * are replaced chain by chain as the live reads land.
 */
export default function useRiskCaps(chain) {
  const chains = chain ? [chain] : CHAIN_ORDER;
  const key = chains.join(",");
  const [caps, setCaps] = useState(FALLBACK);

  useEffect(() => {
    let active = true;
    chains.forEach((c) => {
      const to = CLASSIFIERS[c];
      if (!to) return;
      Promise.all(Object.values(CLASSES).map((id) => readCall(c, to, callData(id)))).then((raw) => {
        const read = raw.map(decode);
        // A chain is shown live as a whole or not at all.
        if (!active || read.some((r) => r == null)) return;
        const names = Object.keys(CLASSES);
        setCaps((prev) => ({ ...prev, [c]: Object.fromEntries(names.map((n, i) => [n, read[i]])) }));
      });
    });
    return () => {
      active = false;
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return chain ? caps[chain] : caps;
}
