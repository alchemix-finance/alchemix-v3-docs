#!/usr/bin/env node
/**
 * Regenerates static/llms-full.txt from the markdown sources in docs/.
 *
 * Usage:  node scripts/generate-llms-full.js
 *
 * Scope: the user and projects sections (the completed, user-facing docs).
 * Dev and governance sections are still being written; add their dirs to
 * SECTIONS below once their content is final.
 *
 * The script strips Docusaurus-specific syntax (frontmatter, imports, JSX
 * components) so the output is plain markdown an LLM can ingest, and inlines
 * glossary definitions where the page uses <GlossaryEntry/>.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "static", "llms-full.txt");
const SITE = "https://docs.alchemix.fi";

const SECTIONS = [
  { dir: "docs/user", route: "/user", label: "User Documentation" },
  { dir: "docs/projects", route: "/projects", label: "Projects & Integrators" },
];

/* ── Glossary definitions (for <GlossaryEntry id="..."/>) ── */
function loadGlossary() {
  const src = fs.readFileSync(
    path.join(ROOT, "src", "data", "glossary.js"),
    "utf8"
  );
  const terms = {};
  const re =
    /id: "([^"]+)",\s*term: "([^"]+)",\s*definition:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    terms[m[1]] = { term: m[2], definition: m[3] };
  }
  return terms;
}

/* ── Fee rates (for <FeeValue/>, <FeeRange/>, <FeeSchedule/>) ──
 * The site reads these live. The export prints the confirmed values kept in
 * the reader's FALLBACK table, which is what the page shows before the live
 * read lands. */
function loadFees() {
  const src = fs.readFileSync(path.join(ROOT, "src", "components", "FeeValue", "useAlchemixFees.js"), "utf8");
  const m = src.match(/const FALLBACK = (\{[\s\S]*?\n\});/);
  return m ? new Function(`return ${m[1]}`)() : {};
}
const FEES = loadFees();
const pct = (v) => (v == null ? "n/a" : (v * 100).toFixed(2) + "%");
const CHAIN_NAMES = { ethereum: "Ethereum", optimism: "Optimism", arbitrum: "Arbitrum", base: "Base" };
function feeValue(metric, chain = "ethereum", asset, of) {
  const row = FEES[chain] || {};
  // of="1000": the fee on that amount, as the page prints it in a worked example.
  if (asset && of != null && row[asset] && row[asset][metric] != null)
    return (row[asset][metric] * Number(of)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (asset) return pct(row[asset] && row[asset][metric]);
  const e = row.eth && row.eth[metric];
  const u = row.usdc && row.usdc[metric];
  if (e === undefined) return pct(u);
  if (e === u) return pct(e);
  const [a, b] = metric === "myt" ? ["ETH vault", "USDC vault"] : ["alETH", "alUSD"];
  return `${pct(e)} (${a}), ${pct(u)} (${b})`;
}
function feeRange(metric) {
  const vals = [];
  for (const row of Object.values(FEES)) for (const cell of Object.values(row)) if (typeof cell[metric] === "number") vals.push(cell[metric]);
  if (!vals.length) return "n/a";
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  return lo === hi ? pct(lo) : `${pct(lo)} to ${pct(hi)}`;
}
function feeSchedule() {
  const rows = [
    "| Chain | Base asset | Borrower redemption fee | Liquidator fee | Transmuter fee | Early exit fee | MYT performance fee |",
    "| --- | --- | --- | --- | --- | --- | --- |",
  ];
  for (const chain of ["ethereum", "optimism", "arbitrum", "base"])
    for (const asset of ["eth", "usdc"]) {
      const c = FEES[chain] && FEES[chain][asset];
      if (c) rows.push(`| ${CHAIN_NAMES[chain]} | ${asset.toUpperCase()} | ${pct(c.redemption)} | ${pct(c.liquidator)} | ${pct(c.transmuter)} | ${pct(c.earlyExit)} | ${pct(c.myt)} |`);
    }
  return rows.join("\n");
}

/* ── Risk caps (for <RiskCaps/>, <RiskCap/>) ──
 * Read live on the site from each chain's strategy classifier. The export
 * prints the confirmed values kept in useRiskCaps.js FALLBACK. */
function loadCaps() {
  const src = fs.readFileSync(path.join(ROOT, "src", "components", "RiskCaps", "useRiskCaps.js"), "utf8");
  const m = src.match(/export const FALLBACK = (\{[\s\S]*?\n\});/);
  return m ? new Function(`return ${m[1]}`)() : {};
}
const CAPS = loadCaps();
const capPct = (v) => (v == null ? "n/a" : `${Number((v * 100).toFixed(2))}%`);
function riskCaps() {
  const rows = [
    "| Chain | Moderate, max individual strategy | Moderate, max all strategies | Aggressive, max individual strategy | Aggressive, max all strategies |",
    "| --- | --- | --- | --- | --- |",
  ];
  for (const chain of ["ethereum", "optimism", "arbitrum", "base"]) {
    const c = CAPS[chain];
    if (c) rows.push(`| ${CHAIN_NAMES[chain]} | ${capPct(c.moderate.one)} | ${capPct(c.moderate.all)} | ${capPct(c.aggressive.one)} | ${capPct(c.aggressive.all)} |`);
  }
  return rows.join("\n");
}
function riskCap(tier = "moderate", chain = "ethereum", scope = "all") {
  const c = CAPS[chain];
  if (!c) return "n/a";
  return capPct(c[tier] && c[tier][scope]);
}

/* Every string given for one key in a block of props: `title: "x"` or title="x". */
const strs = (block, key) => [...block.matchAll(new RegExp(`\\b${key}(?::\\s*|=)"([^"]*)"`, "g"))].map((m) => m[1]);
const str = (block, key) => strs(block, key)[0] || null;
/* The object literals in a block of props, one per `{ ... }`. */
const objs = (block) => block.match(/\{[^{}]*\}/g) || [];
/* One array prop out of a component block: name={[ ... ]}. */
const list = (block, name) => (block.match(new RegExp(`\\b${name}=\\{\\[([\\s\\S]*?)\\]\\}\\s*\\n`)) || [])[1] || "";

/* ── Figures (src/components/Explainers/figures, VaultVisualizer) ──
 * The site draws these; the export prints what each one shows, with its
 * example numbers. Keep a sentence in step with its figure's source when the
 * figure's numbers change. A function gets the tag's text, for figures that
 * take a variant. */
const FIGURES = {
  // user/index
  ProtocolMap:
    "Figure: Alchemix v3 combines three functions in one app. 1, Vault: deposit ETH or USDC to earn yield. 2, Self-repaying loan: borrow alETH or alUSD. 3, Transmuter: deposit alETH or alUSD for fixed returns. An arrow from the vault to the loan reads \"Collateral for the loan\", and an arrow from the Transmuter to the loan reads \"Redemptions pay the debt down from collateral\".",
  // user/earn/mix-yield-token
  ChainVariants:
    "Table, one row per chain (Transmuter terms read from chain 2026-12-15): Ethereum: mixWETH and mixUSDC, alETH and alUSD, Transmuter term about 121 days, live, alAsset bridge closed on October 26, 2026. Optimism: mixWETH and mixUSDC, alETH (105 days) and alUSD (90 days), live, alAsset bridge open, into Optimism only. Arbitrum: mixWETH and mixUSDC, alETH and alUSD, about 152 days, deposits and new loans paused since November 5, 2026, alAsset bridge open to Optimism only, other routes closed on October 29, 2026. Base: mixUSDC, alUSDb, 28 days, live, alUSDb cannot be bridged.",
  MytAllocation:
    "Figure: you deposit ETH into the Ethereum mixWETH vault and hold MYT. The vault spreads deposits across strategies (on-chain split 2026-12-15: Auto Finance (Tokemak) 28.7%, Yearn WETH-2 28.3%, Lido (wstETH) 22.7%, Yearn WETH-1 12.7%, Stake DAO (ETH+/WETH) 5.7%, Frax (sfrxETH) 1.5%).",
  // user/earn/transmuter
  TransmuterClaim:
    "Interactive example: 10,000 alUSD deposited in the Transmuter for a 90-day term vests in a straight line. A claim on day 45 pays MYT worth 5,000 USDC, returns 4,950 alUSD and charges a 50 alUSD early exit fee (1% on the Optimism alUSD Transmuter, read from chain). A claim at maturity pays MYT worth 10,000 USDC with nothing returned and no exit fee.",
  // user/borrow/self-repaying-loans
  LoanProjection: (b) =>
    /example="quickStart"/.test(b)
      ? "Example chart, on the app Visualizer's model (10,000 USDC deposited, 2,000 alUSD borrowed, 5% vault yield APY, an 80% a year redemption rate, the 0.25% Ethereum borrower redemption fee read from chain). One column per half year, its height the deposit, split into debt and net value (deposit minus debt). Start: deposit 10,000 USDC, debt 2,000 alUSD, net value 8,000 USDC. 6 months: about 9,507, 1,272, 8,235. 1 year: about 9,110 USDC, 649 alUSD, 8,461 USDC."
      : "Example chart (10 ETH deposited, 5 alETH borrowed, 4% vault yield, 20% of the debt redeemed a year, the 0.25% Ethereum borrower redemption fee read from chain). One column per half year, its height the collateral, split into debt and net value (collateral minus debt). Start: collateral 10.00 ETH, debt 5.00 alETH, net value 5.00 ETH. 6 months: 9.66, 4.47, 5.19. 1 year: 9.38, 4.00, 5.38. 18 months: 9.14, 3.58, 5.56. 2 years: 8.94 ETH, 3.20 alETH, 5.74 ETH. Debt falls through redemptions alone. Scheduled redemptions pay down the debt and take the same value out of the collateral. Vault yield refills part of it, so net value grows.",
  // user/borrow/redemption-rate
  EarmarkLanes:
    "Two timelines from earmark to claim. In Alchemix v3 the earmarked collateral stays in the vault and keeps earning until the claim, when it transfers out; that extra yield is temporal leverage. In many other protocols the matching collateral is sold at the earmark and stops earning.",
  CoverFlow:
    "Example chart: 200 MYT of cover with 100 MYT of redemptions maturing each week. For the first two weeks matured redemptions are settled from cover and the vault shows a rate of 0%. Once the cover is used up, they are earmarked from borrowers and the vault shows the future rate, 8% in this example.",
  // user/borrow/take-a-loan
  BorrowExplorer:
    "Interactive example on Take a Loan: borrowing against a 1.00 WETH deposit. A slider sets the borrow amount, and the figure shows the LTV against the 90% max LTV and 95% liquidation LTV read from chain, and how much of its value the MYT would have to lose before the position reaches the liquidation threshold (1 - LTV/95%: 78.9% at 20% LTV, 47.4% at 50%, 21.1% at 75%, 5.3% at 90%). At 50% LTV that is 0.50 alETH of debt against 0.526 WETH of collateral.",
  // user/borrow/liquidations
  HealthBar:
    "Figure: the health bar on the app's vault page, drawn for an example position at 80% LTV, with the MAX LTV line at 90% and the LIQ LTV line at 95% (read from chain). Keep your current LTV well below the liquidation marker.",
  LiquidationSteps:
    "Worked example, drawn as the vault health bar playing four steps (a position in the alUSD market): 10,000 USDC of MYT collateral and 8,000 alUSD of debt, 400 of it earmarked, sit at 80% LTV. An 18% MYT loss leaves 8,200 USDC of collateral and moves the LTV to 97.6%, past the fixed 95% liquidation line, while the 90% max line stays where it is. Step 1 repays the 400 alUSD of earmarked debt 1:1 from collateral (plus a 1.00 USDC borrower redemption fee, 0.25%) and leaves 7,799 USDC of collateral, 7,600 alUSD of debt and 97.4%, still past the line. Step 2 takes enough collateral to bring the position back to 90%: 5,836 USDC of collateral to the Transmuter, which clears 5,836 alUSD of debt, and 2.99 USDC to the liquidator, leaving 1,960 USDC of collateral and 1,764 alUSD of debt. Deposit minus debt goes from 2,000 USDC before the loss to 200 USDC after it, 199 after step 1 and 196 after step 2: the loss took 1,800 USDC and the liquidation a further 3.99 USDC in fees.",
  // user/protocol/fees
  RedemptionFeeCap:
    "Interactive example, with the fee read from chain (values as of 2026-12-15): against a 10,000 USDC deposit, a slider sets the amount borrowed, and the figure prints the most the borrower redemption fee can cost on each chain, which is the fee times the amount borrowed. Borrowing 5,000 alUSD (50% LTV): 12.50 USDC on Ethereum (0.25% fee), 0.50 USDC on Optimism and Arbitrum (0.01% fee), 5.00 USDC on Base (0.10% fee, where the loan is alUSDb).",
  // user/trust/risks
  LossExplorer:
    "Interactive figure: a position at 36% LTV whose MYT loses 60% moves to 90% LTV (LTV after loss = LTV / (1 - loss)), the max LTV, and is not subject to liquidation; the 95% liquidation line, read from chain, stays fixed.",
  // governance/onchain/alcx-token (not in SECTIONS yet)
  AlcxSupply:
    "Chart of ALCX supply on Ethereum (the token contract's totalSupply() less the 478,634 ALCX at the burn address, the duplicate pre-mine burned at launch), read every four weeks as of Dec 1, 2026: it rose from 478,612 ALCX at launch on Feb 27, 2021 to 2,407,090 ALCX when the long tail started on Mar 3, 2024, then more slowly to 2,730,436 ALCX, with 112,114 ALCX minted between Nov 29, 2025 and Dec 1, 2026.",

  // Looping flows (BeamStage). Each sentence is the figure's own steps.
  TransmuterFlow:
    "Figure, how a transmutation flows. Deposit: send alUSD or alETH to the Transmuter contract. Vesting: each deposit vests linearly over the Transmutation Time. Earmark: as your position vests, the protocol earmarks a matching amount of borrower debt. That debt can only be settled with MYT collateral, which stays in place and keeps earning until you claim. Claim: you receive 1 asset-worth of MYT from borrower collateral for every 1 alAsset that has vested. You can claim at any time after maturity, and the claimed alAssets are burned.",
  TransmuterReturn:
    "Example. alUSD trades at 0.96 USDC on exchanges and the Transmuter term is 90 days. Buy alUSD on an exchange: 10,000 USDC buys about 10,416 alUSD. Deposit the 10,416 alUSD into the Transmuter, which locks it for the 90-day term. At maturity, claim 10,416 USDC (via MYT). The profit is 416 USDC, 4.16% in 90 days or about 16.9% APR.",
  MarketDiscount:
    "Example. Deposit 1,000 USDC into an Alchemix vault as collateral and borrow 900 alUSD against it (90% LTV). Your debt is 900 alUSD. Sell the 900 alUSD on an exchange, where alUSD trades at 0.97 USDC: selling yields 873 USDC, 27 USDC less than the face value of the debt. That 27 USDC is the market discount, the cost of the loan.",
  PauseFlow:
    "Figure, what a pause stops. Hypernative’s alerts feed the Guardian circuit breaker. Any Guardian can pause new deposits and new loans. Withdrawals, repayments, liquidations, and Transmuter claims are never blocked by a pause.",
  FlashRepayExample:
    "Figure, a Flash Repay of 900 alUSD with alUSD at 0.99 USDC. The app borrows about 891.45 USDC from Morpho as a flashloan. It swaps that USDC for 900 alUSD at 0.99, after the 0.05% swap fee. It burns the 900 alUSD against your position, which clears 900 alUSD of debt at 1:1. It withdraws about 891.45 USDC of your collateral and pays the flashloan back. Clearing 900 alUSD of debt took about 891.45 USDC of your collateral. The 8.55 USDC difference stays in your position.",
  // governance/intro and dev/architecture/overview (not in SECTIONS yet)
  GovernancePath:
    "Figure, from the multisig to on-chain governance. Today, token holders signal through Snapshot. DAO decisions are executed by the Alchemix multisig. The on-chain governance system is being built on the Aragon OSx DAO framework, with a new ALCX staking system, vqALCX, that administers the contracts. Once it is live, the multisig’s on-chain powers will move to on-chain governance in stages.",
  ContractMap:
    "Figure, how the core contracts connect. Users deposit MYT into the Alchemist as collateral and mint alAssets against it as debt. Repayments and liquidations send MYT shares from the Alchemist to the Transmuter. The Transmuter pays claims in MYT shares it already holds, and calls redeem() on the Alchemist for the remainder.",

  // The unboxed forms (Explainers README "Unboxed forms"). They take
  // their content as props, so the export prints that content as text: the
  // takeaway in bold, then one line per bar or line. <Compare> has
  // markdown children and is handled after this table (formCompare).
  AmountBars: (b) => {
    const rows = [...b.matchAll(/\{\s*label:\s*"([^"]*)",\s*parts:\s*\[([\s\S]*?)\]\s*\}/g)].map(([, name, parts]) => {
      const unit = str(b, "unit") || "";
      const amounts = objs(parts).map((o) => str(o, "label") || `${num(o, "value")}${unit}`);
      return `- ${name}: ${amounts.map((a, i) => (i ? a.replace(/^\+\s*/, "+ ") : a)).join(" ")}`;
    });
    return formText(b, rows);
  },
  StepLine: (b) => {
    const stops = (steps) =>
      objs(steps)
        .map((o, i) => `${i ? `→ ${str(o, "wait") ? `${str(o, "wait")} → ` : ""}` : ""}${str(o, "label")}${str(o, "detail") ? ` (${str(o, "detail")})` : ""}`)
        .join(" ");
    const named = [...b.matchAll(/\{\s*name:\s*"([^"]*)",\s*steps:\s*\[([\s\S]*?)\]\s*\}/g)];
    const rows = named.length ? named.map(([, name, steps]) => `- ${name}: ${stops(steps)}`) : [`- ${stops(list(b, "steps"))}`];
    return formText(b, rows);
  },
};

/* A number prop inside one object literal: `value: 10000` → "10,000". */
function num(block, key) {
  const m = block.match(new RegExp(`\\b${key}:\\s*(-?[\\d.]+)`));
  return m ? Number(m[1]).toLocaleString("en-US") : null;
}

/* A form's takeaway (title), its "Example" line, then its rows. */
function formText(b, rows) {
  const eyebrow = str(b, "eyebrow");
  return [`**${str(b, "title")}**${eyebrow ? ` (${eyebrow})` : ""}`, "", ...rows, ""].join("\n");
}

/* <Compare title="..."><Side title="..." value="..." note="...">markdown</Side>...</Compare>
   → the takeaway in bold, then each side as a bold line over its own markdown. */
const ATTRS = '((?:[^>"]|"[^"]*")*)';
function formCompare(s) {
  return s.replace(new RegExp(`<Compare\\b${ATTRS}>([\\s\\S]*?)<\\/Compare>\\n?`, "g"), (_, attrs, inner) => {
    const sides = inner.replace(new RegExp(`<Side\\b${ATTRS}>([\\s\\S]*?)<\\/Side>`, "g"), (__, a, body) => {
      const value = str(a, "value");
      const note = str(a, "note");
      return `**${str(a, "title")}${value ? `: ${value}` : ""}${note ? ` (${note})` : ""}**\n\n${body.trim()}\n\n`;
    });
    const title = str(attrs, "title");
    return `${title ? `**${title}**\n\n` : ""}${sides.trim()}\n`;
  });
}

/* ── Markdown/MDX → plain markdown ── */
function cleanDoc(raw, glossary) {
  // Strip a UTF-8 BOM if present (some source files carry one), then
  // normalize Windows line endings.
  let s = raw.replace(new RegExp("^\\uFEFF"), "").replace(/\r\n/g, "\n");

  // Frontmatter → title
  let title = null;
  s = s.replace(/^---\n([\s\S]*?)\n---\n/, (_, fm) => {
    const t = fm.match(/^title:\s*(.+)$/m);
    if (t) title = t[1].trim().replace(/^["']|["']$/g, "");
    return "";
  });

  // import lines
  s = s.replace(/^import .*$\n?/gm, "");

  // Mermaid init boilerplate (keep the diagram body — it reads fine as text)
  s = s.replace(/%%\{init:[\s\S]*?\}%%\n?/g, "");

  // <PageBanner title="X" /> → drop (title is emitted separately)
  s = s.replace(/<PageBanner[^>]*\/>\n?/g, "");

  // Content-less embeds
  s = s.replace(/<(?:FramedImage|Screenshot)\b[\s\S]*?\/>\n?/g, "");
  s = s.replace(/<GuideStart[^>]*\/>\n?/g, "");

  // Drawn figures → a sentence that says what the figure shows.
  s = s.replace(new RegExp(`<(${Object.keys(FIGURES).join("|")})\\b[\\s\\S]*?\\/>\\n?`, "g"), (b, name) => {
    const text = FIGURES[name];
    return `${typeof text === "function" ? text(b) : text}\n`;
  });
  s = formCompare(s);
  s = s.replace(/<Formula\b[\s\S]*?\n\s*\/>/g, (b) => {
    const rows = objs(list(b, "rows")).map((o) => {
      const t = (k) => `${str(o, k)}${str(o, k + "Value") ? ` (${str(o, k + "Value")})` : ""}`;
      // A formula written out in full: { is, eq, terms: [...] }
      const terms = (o.match(/terms:\s*\[([^\]]*)\]/) || [])[1];
      if (terms) return `- ${str(o, "is")} ${str(o, "eq") || "="} ${(terms.match(/"([^"]*)"/g) || []).map((x) => x.slice(1, -1)).join(" ")}`;
      return `- ${t("is")} = ${t("a")} ${str(o, "op")} ${t("b")}`;
    });
    return `*Formula: ${(b.match(/\blabel="([^"]*)"/) || [])[1]}*\n\n${rows.join("\n")}`;
  });

  // Live fee values → the confirmed rates
  s = s.replace(/<FeeSchedule\s*\/>/g, () => feeSchedule());
  s = s.replace(/<RiskCaps\s*\/>/g, () => riskCaps());
  s = s.replace(/<RiskCap\b([^>]*)\/>/g, (_, attrs) => riskCap(str(attrs, "tier") || "moderate", str(attrs, "chain") || "ethereum", str(attrs, "scope") || "all"));
  s = s.replace(/<FeeRange metric="([^"]+)"\s*\/>/g, (_, m) => feeRange(m));
  s = s.replace(/<FeeValue([^>]*)\/>/g, (_, attrs) => feeValue(str(attrs, "metric"), str(attrs, "chain") || "ethereum", str(attrs, "asset"), str(attrs, "of")));

  // FAQ entries → question and answer
  s = s.replace(/<Faq q="([^"]*)">\n?/g, "**Q: $1**\n");
  s = s.replace(/<\/Faq>\n?/g, "");

  // Buttons → links
  s = s.replace(/<ButtonLink href="([^"]*)"[^>]*>([\s\S]*?)<\/ButtonLink>/g, (_, href, text) => `[${text.replace(/\s*→\s*$/, "").trim()}](${href})`);

  // File lists and brand files → links
  s = s.replace(/<ReportList items=\{\[([\s\S]*?)\]\} \/>/g, (_, items) =>
    objs(items)
      .map((o) => `- ${str(o, "label")}: [PDF](${SITE}${str(o, "file")})`)
      .join("\n"),
  );
  s = s.replace(/<AssetGrid\b[\s\S]*?\]\} \/>/g, (b) =>
    objs(b)
      .map((o) => `- ${str(o, "name")}: ${["png", "svg"].filter((k) => str(o, k)).map((k) => `[${k.toUpperCase()}](${SITE}${str(o, k)})`).join(", ")}`)
      .join("\n"),
  );
  s = s.replace(/<Swatches items=\{\[([\s\S]*?)\]\} \/>/g, (_, items) =>
    objs(items)
      .map((o) => `- ${str(o, "name")}: ${str(o, "hex")} (RGB ${str(o, "rgb")})`)
      .join("\n"),
  );
  s = s.replace(/<TypeSpecimens items=\{\[([\s\S]*?)\]\} \/>/g, (_, items) =>
    objs(items)
      .map((o) => `- ${str(o, "name")}: ${str(o, "role")}`)
      .join("\n"),
  );

  // <Doors> on the Introduction → each panel as a short section
  s = s.replace(/<Doors items=\{\[[\s\S]*?\n\]\} \/>/g, (block) => {
    const out = [];
    for (const panel of block.split(/\n\{\ntag:/).slice(1)) {
      const title = (panel.match(/\ntitle:\s*"([^"]*)"/) || [])[1];
      const body = (panel.match(/\nbody:\s*(?:"([^"]*)"|<>([\s\S]*?)<\/>)/) || []).slice(1).find(Boolean);
      out.push(`**${title}**\n\n${body || ""}\n`);
      // A button's short label ("Learn more") says nothing out of context, so
      // the export uses its full wording (`name`) when there is one.
      const pairRe = /\{\s*label:\s*"([^"]+)",\s*(?:name:\s*"([^"]+)",\s*)?(value|href):\s*"([^"]+)"\s*\}/g;
      let m;
      while ((m = pairRe.exec(panel)) !== null) {
        out.push(m[3] === "value" ? `- **${m[1]}:** ${m[4]}` : `- [${m[2] || m[1]}](${SITE}${m[4]})`);
      }
      out.push("");
    }
    return out.join("\n");
  });

  // Live stats placeholder
  s = s.replace(/<AlchemixStat[^>]*\/>/g, "[live figure]");

  // Glossary entries → inline the definition
  s = s.replace(/<GlossaryEntry id="([^"]+)"\s*\/>/g, (_, id) => {
    const t = glossary[id];
    return t ? t.definition : "";
  });

  // <Term id="x">text</Term> → text ; self-closing → the term name
  s = s.replace(/<Term id="[^"]*">([\s\S]*?)<\/Term>/g, "$1");
  s = s.replace(/<Term id="([^"]+)"\s*\/>/g, (_, id) =>
    glossary[id] ? glossary[id].term : id
  );

  // FeatureCards / StatStrip: extract the text out of the props
  s = s.replace(/<(FeatureCards|StatStrip)[\s\S]*?\/>/g, (block) => {
    const items = [];
    const pairRe =
      /(?:title|label):\s*"([^"]+)",[\s\S]*?(?:body|value):\s*"([^"]+)"/g;
    let m;
    while ((m = pairRe.exec(block)) !== null) items.push(`- **${m[1]}:** ${m[2]}`);
    return items.join("\n");
  });

  // Tabs (Risk Considerations, "Show risks for") → each tab's label, then its content
  s = s.replace(/<p className="alx-hint">([^<]*)<\/p>\n?/g, "$1:\n");
  s = s.replace(/<Tabs\b[^>]*>\n?/g, "").replace(/<\/Tabs>\n?/g, "");
  s = s.replace(/<TabItem\b[^>]*\blabel="([^"]*)"[^>]*>\n?/g, "**$1**\n").replace(/<\/TabItem>\n?/g, "");

  // <details>/<summary> → plain markdown Q&A
  s = s.replace(/<details>\s*/g, "");
  s = s.replace(/<\/details>/g, "");
  s = s.replace(/<summary>\s*([\s\S]*?)\s*<\/summary>/g, (_, q) =>
    `**Q: ${q.replace(/\s+/g, " ").trim()}**\n`
  );

  // Inline style/JSX wrappers that only exist for layout
  s = s.replace(/<style>\{`[\s\S]*?`\}<\/style>\n?/g, "");
  s = s.replace(/<div[^>]*>\n?/g, "");
  s = s.replace(/<\/div>\n?/g, "");
  s = s.replace(/\{\/\*[\s\S]*?\*\/\}\n?/g, "");

  // Collapse leftover blank lines
  s = s.replace(/\n{3,}/g, "\n\n").trim();

  return { title, body: s };
}

/* Rewrite relative .md links to absolute site URLs so they work out of context.
 *
 * Markdown links resolve against the *directory* the file sits in, not the page
 * itself, so the base must be the directory URL with a trailing slash. Resolving
 * against the page URL instead (pageUrl + "/") treats the page as a folder and
 * pushes every link one level too deep: "../protocol/fees.md" on a page in
 * borrow/ came out as /user/borrow/protocol/fees, not /user/protocol/fees. */
function absolutizeLinks(body, dirUrl) {
  return (
    body
      // A docs page, with or without the .md ending.
      .replace(/\]\((\.\.?\/[^)#]+?)(?:\.md)?(#[^)]*)?\)/g, (_, rel, hash) => `](${new URL(rel, dirUrl).href}${hash || ""})`)
      // A bare file name ("marketing-material") is a page beside this one.
      .replace(/\]\(([a-z0-9][a-z0-9-]*)(?:\.md)?(#[^)]*)?\)/g, (_, rel, hash) => `](${new URL(rel, dirUrl).href}${hash || ""})`)
      // Links from the site root: other docs sections and static files.
      .replace(/\]\(\/(?!\/)([^)]*)\)/g, (_, rest) => `](${SITE}/${rest})`)
      // A link to a heading on the same page stays as it is.
  );
}

/* ── Collect files: index.md first, then sidebar_position, then name ── */
function collect(dir) {
  const abs = path.join(ROOT, dir);
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".md")) files.push(p);
    }
  })(abs);

  const pos = (f) => {
    const m = fs.readFileSync(f, "utf8").match(/^sidebar_position:\s*(\d+)/m);
    return m ? Number(m[1]) : 999;
  };
  return files.sort((a, b) => {
    const ia = path.basename(a) === "index.md" ? 0 : 1;
    const ib = path.basename(b) === "index.md" ? 0 : 1;
    if (ia !== ib) return ia - ib;
    const da = path.dirname(a), db = path.dirname(b);
    if (da !== db) return da.localeCompare(db);
    return pos(a) - pos(b);
  });
}

function routeFor(file, section) {
  const rel = path
    .relative(path.join(ROOT, section.dir), file)
    .replace(/\\/g, "/")
    .replace(/\.md$/, "")
    .replace(/(^|\/)index$/, "");
  return `${SITE}${section.route}${rel ? "/" + rel : ""}`;
}

/* URL of the directory a file lives in — the base relative links resolve against */
function dirUrlFor(file, section) {
  const rel = path
    .relative(path.join(ROOT, section.dir), path.dirname(file))
    .replace(/\\/g, "/");
  return `${SITE}${section.route}${rel ? "/" + rel : ""}/`;
}

/* ── Main ── */
const glossary = loadGlossary();
const today = new Date().toISOString().slice(0, 10);

let out = `# Alchemix Documentation — Full Reference

> This file contains the Alchemix v3 user and integrator documentation concatenated for AI consumption.
> Developer and governance sections are still being expanded and are indexed at ${SITE}/llms.txt.
> Source: ${SITE}
> Generated: ${today}
`;

for (const section of SECTIONS) {
  out += `\n\n---\n\n# ${section.label}\n`;
  for (const file of collect(section.dir)) {
    const { title, body } = cleanDoc(fs.readFileSync(file, "utf8"), glossary);
    const name = title || path.basename(file, ".md");
    const url = routeFor(file, section);
    out += `\n\n---\n\n## ${name}\n\nSource: ${url}\n\n${absolutizeLinks(body, dirUrlFor(file, section))}\n`;
  }
}

fs.writeFileSync(OUT, out.trim() + "\n");
console.log(
  `Wrote ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)`
);
