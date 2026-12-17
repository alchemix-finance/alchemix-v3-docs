#!/usr/bin/env node
// Refreshes the data behind the ALCX supply chart
// (src/components/Explainers/figures/AlcxSupply.data.json). Read-only: it
// makes eth_call requests to a public archive RPC and rewrites that one file.
//
//   node scripts/fetch-alcx-supply.mjs
//
// What it reads, at one block every 28 days from launch to now:
//   supply = ALCX.totalSupply() - ALCX.balanceOf(0x...dEaD)
//
// Why the burn address is subtracted: the 478,612 ALCX pre-mine was minted
// twice at launch (blocks 11,937,364 and 11,937,813), and the duplicate was
// sent to 0x000000000000000000000000000000000000dEaD in block 11,939,247. A
// transfer does not lower totalSupply(), so the contract's total has read
// 478,612 too high ever since. The chart shows the supply that can circulate.
//
// The blocks already in the file are kept, so the history does not shift
// between runs. New 28-day reads are added as time passes, and the last point
// is always a fresh read at the latest block.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "../src/components/Explainers/figures/AlcxSupply.data.json");
const ALCX = "0xdBdb4d16EdA451D0503b854CF79D55697F90c8DF";
const DEAD = "0x000000000000000000000000000000000000dEaD";
const STAKING_POOLS = "0xAB8e74017a8Cc7c15FFcCd726603790d26d7DeCa";
const BURN_BLOCK = 11939247; // the duplicate pre-mine reaches the burn address
const TAIL_BLOCK = 19357757; // first block where StakingPools rewardRate() reads 0.05 ALCX per block
const RPCS = ["https://eth.drpc.org", "https://ethereum-rpc.publicnode.com"];
const STEP_DAYS = 28;
const DAY = 86400;

async function rpc(method, params, tries = 4) {
  let last;
  for (let t = 0; t < tries; t++) {
    for (const url of RPCS) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json", "user-agent": "docs-supply-check/1.0" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
        });
        const json = await res.json();
        if (json.error || json.result == null) {
          last = new Error(`${url}: ${JSON.stringify(json.error || "empty result").slice(0, 160)}`);
          continue;
        }
        return json.result;
      } catch (e) {
        last = e;
      }
    }
    await new Promise((r) => setTimeout(r, 800 * (t + 1)));
  }
  throw last;
}

const hex = (n) => "0x" + n.toString(16);
const whole = (wei) => Number(BigInt(wei) / 10n ** 14n) / 1e4;
const call = (to, data, block) => rpc("eth_call", [{ to, data }, hex(block)]);
const timeOf = async (block) => Number((await rpc("eth_getBlockByNumber", [hex(block), false])).timestamp);
const dateOf = (ts) => new Date(ts * 1000).toISOString().slice(0, 10);

async function read(block) {
  const [total, burned, ts] = await Promise.all([
    call(ALCX, "0x18160ddd", block), // totalSupply()
    call(ALCX, "0x70a08231" + DEAD.slice(2).toLowerCase().padStart(64, "0"), block), // balanceOf(dEaD)
    timeOf(block),
  ]);
  return { date: dateOf(ts), block, supply: Math.round(whole(total) - whole(burned)), ts };
}

// The first block at or after a timestamp, by bisection.
async function blockAt(ts, lo, hi) {
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if ((await timeOf(mid)) < ts) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const old = JSON.parse(readFileSync(FILE, "utf8"));
const latest = Number(await rpc("eth_blockNumber", []));

// Keep the regular 28-day blocks. The series starts at the burn block, so a
// first read from between the second mint and the burn is moved there. A
// trailing point less than 28 days after the one before it is a "latest" read
// and is replaced below.
let blocks = old.points.map((p) => p.block);
blocks[0] = BURN_BLOCK;
const lastTwo = old.points.slice(-2).map((p) => Date.parse(`${p.date}T00:00:00Z`) / 1000);
if (lastTwo.length === 2 && lastTwo[1] - lastTwo[0] < STEP_DAYS * DAY) blocks.pop();

const points = [];
for (const b of blocks) {
  points.push(await read(b));
  process.stdout.write(".");
}

// Add 28-day reads up to now, then the latest block.
const latestTs = await timeOf(latest);
for (;;) {
  const prev = points[points.length - 1];
  const next = prev.ts + STEP_DAYS * DAY;
  if (next >= latestTs) break;
  points.push(await read(await blockAt(next, prev.block, latest)));
  process.stdout.write("+");
}
points.push(await read(latest));

const tail = await read(TAIL_BLOCK);
const burnedNow = whole(await call(ALCX, "0x70a08231" + DEAD.slice(2).toLowerCase().padStart(64, "0"), latest));

const out = {
  about:
    `ALCX supply on Ethereum: totalSupply() less the balance of the burn address ${DEAD}, read at archive blocks every 28 days from launch to asOf. ` +
    `The 478,612 ALCX pre-mine was minted twice at launch and the duplicate was sent to the burn address in block ${BURN_BLOCK}; totalSupply() still counts it, so the contract's total is higher than these figures by burnedAtAsOf. ` +
    `Whole ALCX, rounded. tailStart is the first block where StakingPools (${STAKING_POOLS}) rewardRate() reads 0.05 ALCX per block. ` +
    `Refresh with: node scripts/fetch-alcx-supply.mjs`,
  asOf: points[points.length - 1].date,
  burnedAtAsOf: Math.round(burnedNow),
  tailStart: { date: tail.date, block: tail.block, supply: tail.supply },
  points: points.map(({ date, block, supply }) => ({ date, block, supply })),
};
writeFileSync(FILE, JSON.stringify(out, null, 2) + "\n");
console.log(`\n${out.points.length} reads, ${out.points[0].date} to ${out.asOf}. Supply ${out.points[0].supply} to ${out.points[out.points.length - 1].supply}. At the burn address: ${out.burnedAtAsOf}.`);
