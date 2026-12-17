import { useState, useEffect } from "react";

// Live on-chain fee reader for the Alchemix v3 fee schedule.
//
// Fees are governance parameters stored on-chain. Each one is read directly from
// its contract so the docs cannot drift out of date:
//   redemption  -> Alchemist.protocolFee()        (BPS, /10000)
//   liquidator  -> Alchemist.liquidatorFee()      (BPS, /10000)
//   transmuter  -> Transmuter.transmutationFee()  (BPS, /10000)
//   earlyExit   -> Transmuter.exitFee()           (BPS, /10000)
//   myt         -> MYT Vault.performanceFee()     (WAD, /1e18)
//
// The FALLBACK values below are the confirmed on-chain values at the time of
// writing. They seed the tables so a reader always sees correct numbers even if
// the public RPCs are unavailable; live reads overlay them when they resolve.

const SELECTORS = {
  protocolFee: "0xb0e21e8a",
  liquidatorFee: "0xf3803f7f",
  transmutationFee: "0x05a909d4",
  exitFee: "0x6284ae41",
  performanceFee: "0x87788782",
};

// Base runs a single USDC market (alUSDb), so it has no `eth` entry. The v3
// deployer reused one address across chains, so several Base addresses match
// contracts of a different type on Ethereum, Optimism and Arbitrum. Verify any
// new Base address on Base itself rather than copying it from another chain.
const CHAINS = {
  ethereum: {
    rpcs: [
      "https://ethereum-rpc.publicnode.com",
      "https://cloudflare-eth.com",
      "https://eth.llamarpc.com",
    ],
    assets: {
      eth: {
        alchemist: "0xfa995B6ABc387376C3e7De5f6d394Ab5B6beE26B",
        transmuter: "0x073598132f37756a7E665FB52f1757463120bd3C",
        myt: "0x29bcfeD246ce37319d94eBa107db90C453D4c43D",
      },
      usdc: {
        alchemist: "0xeB83112d925268BeDe86654C13D423a987587e3E",
        transmuter: "0x2584E8b0616b3E750492c9629a3b27679C410cb9",
        myt: "0x9B44efCa3e2a707B63Dc00CE79d646E5E5D24bA5",
      },
    },
  },
  optimism: {
    rpcs: [
      "https://mainnet.optimism.io",
      "https://optimism-rpc.publicnode.com",
      "https://optimism.llamarpc.com",
    ],
    assets: {
      eth: {
        alchemist: "0xDeD3A04612FF12b57317abE38e68026Fc9D28114",
        transmuter: "0x2584E8b0616b3E750492c9629a3b27679C410cb9",
        myt: "0x91b8657aea26Caa8A0E9D6DD4E24727Ccf32F822",
      },
      usdc: {
        alchemist: "0x930750a3510E703535e943E826ABa3c364fFC1De",
        transmuter: "0x693b7594Ae0633d9c5574D0da46a040f92F5b281",
        myt: "0xAf510a560744880410f0f65e3341A020FBC2cA41",
      },
    },
  },
  arbitrum: {
    rpcs: [
      "https://arb1.arbitrum.io/rpc",
      "https://arbitrum-one-rpc.publicnode.com",
      "https://arbitrum.llamarpc.com",
    ],
    assets: {
      eth: {
        alchemist: "0xDeD3A04612FF12b57317abE38e68026Fc9D28114",
        transmuter: "0x2584E8b0616b3E750492c9629a3b27679C410cb9",
        myt: "0xfe8F223F3d81462F55bf8609897B8cEcfA4B195C",
      },
      usdc: {
        alchemist: "0x930750a3510E703535e943E826ABa3c364fFC1De",
        transmuter: "0x693b7594Ae0633d9c5574D0da46a040f92F5b281",
        myt: "0xEba62B842081CeF5a8184318Dc5C4E4aACa9f651",
      },
    },
  },
  base: {
    rpcs: [
      "https://mainnet.base.org",
      "https://base-rpc.publicnode.com",
      "https://base.llamarpc.com",
    ],
    assets: {
      usdc: {
        alchemist: "0xEb380d86EeD275C9F2eD77745aB1B2ccf364BF7A",
        transmuter: "0x5B1c7180C630d3B2b6782Df70f43aE5Ea80425ba",
        myt: "0xb8BeFE5a6941ca4022a52042075ff269C3C67467",
      },
    },
  },
};

// Confirmed on-chain values (fractions of 1). Used as seed + fallback.
// All values checked against the contracts on 2026-12-15.
const FALLBACK = {
  ethereum: {
    eth: { redemption: 0.0025, liquidator: 0.015, transmuter: 0, earlyExit: 0.01, myt: 0.05 },
    usdc: { redemption: 0.0025, liquidator: 0.015, transmuter: 0, earlyExit: 0.01, myt: 0.15 },
  },
  optimism: {
    eth: { redemption: 0.0001, liquidator: 0.015, transmuter: 0, earlyExit: 0.01, myt: 0.15 },
    usdc: { redemption: 0.0001, liquidator: 0.015, transmuter: 0, earlyExit: 0.01, myt: 0.15 },
  },
  arbitrum: {
    eth: { redemption: 0.0001, liquidator: 0.015, transmuter: 0, earlyExit: 0.025, myt: 0.15 },
    usdc: { redemption: 0.0001, liquidator: 0.015, transmuter: 0, earlyExit: 0.025, myt: 0.15 },
  },
  base: {
    usdc: { redemption: 0.001, liquidator: 0.015, transmuter: 0, earlyExit: 0.01, myt: 0.175 },
  },
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ─── Reads ───
// Every eth_call goes through readCall, which keeps one promise per
// (chain, contract, selector) for the page session: a value is fetched at most
// once per load however many components ask for it. Calls made in the same
// tick on one chain go out as one JSON-RPC batch (one HTTP request), so a page
// never fires dozens of requests at a public RPC. If an RPC refuses the batch
// or a call in it, the calls left over move on to the next RPC.

const _calls = new Map(); // key -> Promise<BigInt | null>
const _values = new Map(); // key -> BigInt | null, once settled
const _queues = {}; // chain -> [{ key, to, data, resolve }]

const callKey = (chain, to, data) => `${chain}|${to.toLowerCase()}|${data}`;

// mainnet.optimism.io refuses batches over 10 calls (HTTP 413), and
// mainnet.base.org counts each call toward 25 a second.
const BATCH_MAX = 10;

function flush(chain) {
  const queued = _queues[chain] || [];
  _queues[chain] = [];
  for (let i = 0; i < queued.length; i += BATCH_MAX) sendBatch(chain, queued.slice(i, i + BATCH_MAX));
}

async function sendBatch(chain, calls) {
  let pending = calls;
  for (const rpc of CHAINS[chain].rpcs) {
    if (!pending.length) break;
    const batch = pending.map((c, i) => ({ jsonrpc: "2.0", id: i, method: "eth_call", params: [{ to: c.to, data: c.data }, "latest"] }));
    try {
      const res = await fetch(rpc, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(batch.length === 1 ? batch[0] : batch),
      });
      if (!res.ok) continue;
      let json = await res.json();
      if (!Array.isArray(json)) json = [json];
      const byId = new Map(json.map((r) => [r?.id, r]));
      const left = [];
      pending.forEach((c, i) => {
        const r = byId.get(i);
        if (r && !r.error && r.result && r.result !== "0x") c.resolve(BigInt(r.result));
        else left.push(c);
      });
      pending = left;
    } catch (e) {
      continue;
    }
  }
  pending.forEach((c) => c.resolve(null));
}

/** One eth_call, deduped and cached for the page session. Resolves to a BigInt or null. */
function readCall(chain, to, data) {
  const key = callKey(chain, to, data);
  if (!_calls.has(key)) {
    const p = new Promise((resolve) => {
      if (!_queues[chain]) _queues[chain] = [];
      _queues[chain].push({ to, data, resolve });
      if (_queues[chain].length === 1) setTimeout(() => flush(chain), 0);
    }).then((v) => {
      _values.set(key, v);
      return v;
    });
    _calls.set(key, p);
  }
  return _calls.get(key);
}

// Kept for callers that pass an RPC list. A list that belongs to a chain in
// CHAINS shares the cache above; any other list is read directly.
async function ethCall(rpcs, to, data) {
  const chain = Object.keys(CHAINS).find((c) => CHAINS[c].rpcs === rpcs);
  if (chain) return readCall(chain, to, data);
  const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to, data }, "latest"] });
  for (const rpc of rpcs) {
    try {
      const res = await fetch(rpc, { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (!res.ok) continue;
      const json = await res.json();
      if (json.error || !json.result || json.result === "0x") continue;
      return BigInt(json.result);
    } catch (e) {
      continue;
    }
  }
  return null;
}

const bps = (v) => (v == null ? null : Number(v) / 10000);
const wad = (v) => (v == null ? null : Number(v) / 1e18);

// Every market, as [chain, asset] pairs.
const ALL_MARKETS = Object.entries(CHAINS).flatMap(([chain, cfg]) => Object.keys(cfg.assets).map((asset) => [chain, asset]));

/**
 * Reads named values for some markets, each through readCall.
 *   spec     { name: [contract ("alchemist" | "transmuter" | "myt"), selector, decode] }
 *   markets  [[chain, asset]]
 * Returns { [chain]: { [asset]: { [name]: value | null } } } plus `settled`
 * (true once every read has answered, live or not). A value read before (by
 * any component) is there on the first render.
 */
function snapshot(spec, markets) {
  const out = {};
  let settled = true;
  for (const [chain, asset] of markets) {
    const addrs = CHAINS[chain]?.assets?.[asset];
    if (!addrs) continue;
    if (!out[chain]) out[chain] = {};
    const cell = {};
    for (const [name, [contract, sel, decode]] of Object.entries(spec)) {
      const key = callKey(chain, addrs[contract], sel);
      if (_values.has(key)) cell[name] = decode(_values.get(key));
      else {
        cell[name] = null;
        settled = false;
      }
    }
    out[chain][asset] = cell;
  }
  return { values: out, settled };
}

export function useChainReads(spec, markets = ALL_MARKETS) {
  const marketKey = markets.map((m) => m.join(":")).join(",");
  const specKey = Object.values(spec).map((s) => s[1]).join(",");
  const [state, setState] = useState(() => snapshot(spec, markets));
  useEffect(() => {
    let active = true;
    const now = snapshot(spec, markets);
    setState(now);
    if (now.settled) return undefined;
    const reads = [];
    for (const [chain, asset] of markets) {
      const addrs = CHAINS[chain]?.assets?.[asset];
      if (!addrs) continue;
      for (const [contract, sel] of Object.values(spec)) reads.push(readCall(chain, addrs[contract], sel));
    }
    Promise.all(reads).then(() => {
      if (active) setState(snapshot(spec, markets));
    });
    return () => {
      active = false;
    };
  }, [marketKey, specKey]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}

const FEE_SPEC = {
  redemption: ["alchemist", SELECTORS.protocolFee, bps],
  liquidator: ["alchemist", SELECTORS.liquidatorFee, bps],
  transmuter: ["transmuter", SELECTORS.transmutationFee, bps],
  earlyExit: ["transmuter", SELECTORS.exitFee, bps],
  myt: ["myt", SELECTORS.performanceFee, wad],
};

/** Every market on one chain, as [chain, asset] pairs. */
export const marketsOf = (chain) => ALL_MARKETS.filter(([c]) => c === chain);

/**
 * The fee table, FALLBACK with live reads laid over it.
 *   useAlchemixFees()                                         every market, every fee
 *   useAlchemixFees({ markets: [["base", "usdc"]], metrics: ["redemption"] })   only those reads
 * The returned object always has every chain and market (unread values keep
 * their FALLBACK), so callers can index it the same way either way.
 */
export function useAlchemixFees({ markets = ALL_MARKETS, metrics } = {}) {
  const spec = metrics ? Object.fromEntries(metrics.filter((m) => FEE_SPEC[m]).map((m) => [m, FEE_SPEC[m]])) : FEE_SPEC;
  const { values } = useChainReads(spec, markets);
  const out = clone(FALLBACK);
  for (const [chain, assets] of Object.entries(values)) {
    for (const [asset, cell] of Object.entries(assets)) {
      for (const [name, v] of Object.entries(cell)) if (v != null) out[chain][asset][name] = v;
    }
  }
  return out;
}

// CHAINS, ethCall and readCall are shared with src/components/Explainers/useChainParams.js,
// which reads the LTV bounds and Transmuter terms from the same contracts.
export { FALLBACK, CHAINS, ethCall, readCall, FEE_SPEC, ALL_MARKETS, bps, wad };
