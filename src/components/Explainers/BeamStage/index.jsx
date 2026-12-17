import React, { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import AnimatedBeam from "../AnimatedBeam";
import Frame from "../Frame";
import TokenLogo from "../TokenLogo";
import StatReadout from "../StatReadout";
import MarketToggle from "../MarketToggle";
import usePlay from "../usePlay";
import { useWidth, PHONE_MAX } from "../hooks";
import styles from "./styles.module.css";

/**
 * Real logos in ringed nodes (no glow), light moving along beams, rolling
 * numbers. The figure is a list of frames; each frame lights some beams, dims
 * some nodes and sets some values. It plays once in view (usePlay), and a
 * reader with reduced motion sees the last frame at once, with no travel.
 *
 * Example:
 *
 *   <BeamStage
 *     label="Depositing into the mixWETH vault"
 *     srSummary="Example. 10 ETH in, 10 MYT held..."
 *     eyebrow="Example numbers"
 *     nodes={[
 *       { id: "you", label: "You deposit", token: "ETH", value: "eth", suffix: " ETH" },
 *       { id: "vault", label: "You hold", token: "mixWETH", size: "lg", glow: true, value: "myt", suffix: " MYT" },
 *       { id: "s1", kind: "chip", group: "strategies", label: "Yearn WETH-1", sub: "34.5%", token: "YFI" },
 *     ]}
 *     beams={[{ id: "in", from: "you", to: "vault" }, { id: "out1", from: "vault", to: "s1", curvature: 20 }]}
 *     frames={[
 *       { beams: ["in"], values: { eth: 10, myt: 10 } },
 *       { beams: ["out1"], tags: { s1: "Strategy loss" }, caption: "..." },
 *     ]}
 *     layout={{ wide: '"you vault strategies"', columns: "1fr 1.2fr 1.6fr", phone: "column" }}
 *     readout={[{ key: "myt", label: "Your MYT", format: { maximumFractionDigits: 2 } }]}
 *   />
 *
 * nodes    [{ id, label, sub, token, step (index of the numbered step this node belongs to: pointing at its column holds that step), mono, size: "sm" | "md" | "lg" | px, glow, kind: "circle" | "chip",
 *            group (chips that share one grid cell), value (key into frame values), format, prefix, suffix,
 *            anchor: "center" | "left" | "right" | "top" | "bottom" (where beams meet a chip), phone: false,
 *            caseSensitive: true (keep the label's own case, for names like "mixUSDC vault"; labels are set in capitals otherwise) }]
 *          A node in a frame's `dim` list keeps its circle or chip opaque (beams never show through);
 *          its logo, text and ring fade.
 * beams    [{ id, from, to, label, badge, reverse, dashed, still (brightens with its step but no light travels:
 *            a link, not a transfer), ghost, curvature, phoneCurvature, delay, phone: false }]
 *          For light coming back along the same path, repeat from/to and set reverse: true
 *          (swapping from and to draws a different curve). ghost: light only, no resting path.
 * frames   [{ beams: [lit ids], lit: [node ids to light with no beam], progress: [node ids that get a ring filling
 *            around them: time passing, as in vesting or a lock], dim: [node ids], values: { key: number }, tags: { nodeId: text },
 *            caption, step (index into steps), label (stepper button) }]
 *          Values carry forward: a frame only lists what changes.
 * layout   { wide: grid-template-areas, columns, rows, phone: "column" | grid areas, phoneColumns,
 *            phoneMax (stage width in px below which the phone layout is used, default PHONE_MAX),
 *            phoneOrder: [area names], phoneCurvature, phoneNodes: "row" | "stack", minHeight, phoneMinHeight }
 *          phone "column" stacks the cells in order, and each node becomes a row (logo left,
 *          text right) so vertical beams never cross a label. Chips indent past the logo column.
 *          A node's grid area is its id, or its group for chips.
 * readout  [{ key, label, format, prefix, suffix, token, tag }] a StatReadout under the stage
 * toggle   { options, value, onChange, label } a MarketToggle in the header. Changing it replays.
 * controls "replay" (default) | "stepper" (a row of frame buttons, from frame.label) | "none"
 * steps    [full sentences] numbered under the stage; the frame's `step` is shown at full ink, and the
 *          nodes that frame does not light rest. Every step needs a frame that lights something.
 *          Pointing at a step or a node (hover, focus, tap) holds its frame until the reader moves away.
 * restState "last" (default) | "all-dim" (after the last frame, every beam goes back to its faint path)
 * frame    pass a number to drive the frame yourself (a scrubber); autoplay is then off
 * replay   false hides the Replay button
 * loop     plays the frames over and over at stepMs; no Replay button
 * heading, eyebrow, srSummary, label, caption, footer   passed to the Frame. bare renders without it.
 */

const SIZES = { sm: 48, md: 64, lg: 96 };

export default function BeamStage({
  nodes = [],
  beams = [],
  frames = [{}],
  layout = {},
  readout,
  toggle,
  controls = "replay",
  steps,
  restState = "last",
  replay = true,
  loop = false,
  frame: controlledFrame,
  stepMs = 1400,
  beamDuration,
  heading,
  eyebrow,
  srSummary,
  label,
  caption,
  footer,
  bare = false,
  children,
}) {
  const stage = useRef(null);
  const refs = useRef({});
  const refFor = (id) => {
    if (!refs.current[id]) refs.current[id] = React.createRef();
    return refs.current[id];
  };
  const W = useWidth(stage, 760);
  const phone = W < (layout.phoneMax ?? PHONE_MAX);
  const play = usePlay(stage, { frames: frames.length, stepMs, loop });
  const controlled = typeof controlledFrame === "number";
  // A step or a node the reader points at (hover, focus, tap) takes over from the
  // loop: its frame holds until they move away, then the loop carries on.
  const [held, setHeld] = useState(null);
  const release = () => setHeld(null);
  // While a frame is held, its light keeps travelling: the beams replay on a beat.
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (held == null || play.reduced) return undefined;
    const beat = setInterval(() => setPulse((p) => p + 1), Math.min(1600, stepMs * 0.9) + 500);
    return () => clearInterval(beat);
  }, [held, stepMs, play.reduced]);
  const k = Math.max(0, Math.min(frames.length - 1, held ?? (controlled ? controlledFrame : play.frame)));
  const f = frames[k] || {};

  // Changing the toggle replays the sequence with the new numbers.
  const lastToggle = useRef(toggle?.value);
  useEffect(() => {
    if (!toggle) return;
    if (lastToggle.current !== toggle.value) {
      lastToggle.current = toggle.value;
      play.replay();
    }
  }, [toggle?.value]); // eslint-disable-line react-hooks/exhaustive-deps

  const values = {};
  for (let i = 0; i <= k; i++) Object.assign(values, frames[i]?.values);
  const resting = restState === "all-dim" && !controlled && !play.reduced && play.done && frames.length > 1;
  const lit = new Set(resting ? [] : f.beams || []);
  const dim = new Set(f.dim || []);
  const tags = f.tags || {};
  // Nodes where time passes in this frame (vesting, a lock): a ring fills around them.
  const filling = new Set(f.progress || []);

  const shownNodes = nodes.filter((n) => !(phone && n.phone === false));
  const shownIds = new Set(shownNodes.map((n) => n.id));
  const shownBeams = beams.filter((b) => !(phone && b.phone === false) && shownIds.has(b.from) && shownIds.has(b.to));
  const litNodes = new Set([...shownBeams.filter((b) => lit.has(b.id)).flatMap((b) => [b.from, b.to]), ...(f.lit || [])]);
  // With numbered steps, the nodes a step is not about rest, so the reader sees
  // what each sentence points at.
  const guided = !!steps?.length;
  const focus = guided && litNodes.size > 0;
  const frameOfStep = (i) => frames.findIndex((fr) => fr.step === i);
  const frameOfNode = (id) => {
    const direct = frames.findIndex((fr) => (fr.lit || []).includes(id));
    if (direct >= 0) return direct;
    return frames.findIndex((fr) => (fr.beams || []).some((bid) => beams.some((b) => b.id === bid && (b.from === id || b.to === id))));
  };
  const frameFor = (n) => (n.step != null ? frameOfStep(n.step) : frameOfNode(n.id));
  // Entering a node's column holds its step; the hold lasts across the lines
  // between nodes and ends when the pointer leaves the drawing.
  const point = (i) => (guided && i >= 0 ? { onMouseEnter: () => setHeld(i) } : {});

  // Cells: one per node, or one per group of chips.
  const cells = [];
  const byArea = {};
  for (const n of shownNodes) {
    const area = n.group || n.id;
    if (!byArea[area]) {
      byArea[area] = { area, nodes: [], group: !!n.group };
      cells.push(byArea[area]);
    }
    byArea[area].nodes.push(n);
  }
  if (phone && layout.phoneOrder) cells.sort((a, b) => layout.phoneOrder.indexOf(a.area) - layout.phoneOrder.indexOf(b.area));

  const areas = (v) => (Array.isArray(v) ? v.join(" ") : v);
  const column = phone && (!layout.phone || layout.phone === "column");
  const gridStyle = column
    ? { gridTemplateColumns: "minmax(0, 1fr)", minHeight: layout.phoneMinHeight }
    : phone
      ? { gridTemplateAreas: areas(layout.phone), gridTemplateColumns: layout.phoneColumns, minHeight: layout.phoneMinHeight }
      : { gridTemplateAreas: areas(layout.wide), gridTemplateColumns: layout.columns, gridTemplateRows: layout.rows, minHeight: layout.minHeight ?? 320, alignItems: layout.align };

  // On a one-column phone stage each node lays out as a row (logo, then its
  // text), so beams run down the logo column and never cross a label.
  const rowNodes = phone && (layout.phoneNodes ?? (column ? "row" : "stack")) === "row";
  const circleCol = Math.max(48, ...shownNodes.filter((n) => n.kind !== "chip").map((n) => (typeof n.size === "number" ? n.size : SIZES[n.size || "md"])));
  gridStyle["--circle-col"] = `${circleCol}px`;

  const nodeState = (n) => `${dim.has(n.id) ? styles.dim : ""} ${litNodes.has(n.id) ? styles.lit : focus ? styles.rest : ""}`; // `glow` is accepted and draws nothing

  // Plain functions, not components: a component defined in here would remount
  // every frame and NumberFlow would lose its roll.
  const valueOf = (n) =>
    n.value != null && values[n.value] != null ? (
      <p className={styles.nodeValue}>
        <NumberFlow className={styles.nf} value={values[n.value]} format={n.format} prefix={n.prefix} suffix={n.suffix} />
      </p>
    ) : null;

  const tagOf = (n) => <span className={`${styles.tag} ${tags[n.id] ? styles.tagOn : ""}`}>{tags[n.id] || " "}</span>;

  const circle = (n) => {
    const px = typeof n.size === "number" ? n.size : SIZES[n.size || "md"];
    return (
      <div key={n.id} className={`${styles.nodeCell} ${nodeState(n)}`}>
        <div ref={refFor(n.id)} className={styles.circle} style={{ width: px, height: px }}>
          {filling.has(n.id) && !play.reduced ? (
            <svg key={playKey} className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
              <motion.circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: "linear" }} />
            </svg>
          ) : null}
          <TokenLogo token={n.token} mono={n.mono} ring={false} size={Math.round(px * (n.size === "lg" ? 0.58 : 0.52))} />
        </div>
        <div className={styles.nodeText}>
          {n.label ? <p className={`${styles.nodeLabel} ${n.caseSensitive ? styles.keepCase : ""}`}>{n.label}</p> : null}
          {valueOf(n)}
          {n.sub ? <p className={styles.nodeSub}>{n.sub}</p> : null}
          {n.tagSpace || frames.some((fr) => fr.tags?.[n.id]) ? tagOf(n) : null}
        </div>
      </div>
    );
  };

  const chip = (n) => {
    const side = (phone ? n.phoneAnchor : null) || n.anchor || "left";
    return (
      <li key={n.id} className={`${styles.chip} ${nodeState(n)}`} {...point(frameFor(n))}>
        <span ref={refFor(n.id)} className={`${styles.anchor} ${styles[`at_${side}`]}`} />
        {n.token || n.mono ? <TokenLogo token={n.token} mono={n.mono} size={20} /> : null}
        <span className={styles.chipLabel}>{n.label}</span>
        {n.value != null && values[n.value] != null ? (
          <span className={styles.chipSub}>
            <NumberFlow className={styles.nf} value={values[n.value]} format={n.format} prefix={n.prefix} suffix={n.suffix} />
          </span>
        ) : n.sub ? (
          <span className={styles.chipSub}>{n.sub}</span>
        ) : null}
        {tags[n.id] ? <span className={`${styles.chipTag}`}>{tags[n.id]}</span> : null}
      </li>
    );
  };

  const dur = beamDuration ?? Math.min(1.6, (stepMs / 1000) * 0.9);
  const litOrder = shownBeams.filter((b) => lit.has(b.id));
  const playKey = `${k}-${play.run}-${toggle?.value ?? ""}-${held == null ? "" : pulse}`;

  const stepper =
    controls === "stepper" ? (
      <MarketToggle
        label="Steps"
        options={frames.map((fr, i) => ({ id: String(i), label: fr.label || String(i + 1) }))}
        value={String(k)}
        onChange={(id) => play.setFrame(Number(id))}
      />
    ) : null;

  const body = (
    <>
      <div ref={stage} className={`${styles.stage} ${column ? styles.column : ""} ${rowNodes ? styles.rows : ""}`} style={gridStyle} aria-hidden="true" onMouseLeave={guided ? release : undefined}>
        {cells.map((c) =>
          c.group ? (
            <ul key={c.area} className={`${styles.chips} ${rowNodes ? styles.chipsIndent : ""}`} style={column ? undefined : { gridArea: c.area }}>
              {c.nodes.map(chip)}
            </ul>
          ) : (
            <div key={c.area} className={styles.cell} style={column ? undefined : { gridArea: c.area }} {...(c.nodes.length === 1 ? point(frameFor(c.nodes[0])) : {})}>
              {c.nodes.map((n) => (n.kind === "chip" ? <ul key={n.id} className={styles.chips}>{chip(n)}</ul> : circle(n)))}
            </div>
          ),
        )}
        {shownBeams.map((b) => {
          const on = lit.has(b.id);
          return (
            <AnimatedBeam
              key={b.id}
              containerRef={stage}
              fromRef={refFor(b.from)}
              toRef={refFor(b.to)}
              curvature={phone ? (b.phoneCurvature ?? layout.phoneCurvature ?? b.curvature ?? 0) : b.curvature ?? 0}
              reverse={b.reverse}
              dashed={b.dashed}
              badge={b.badge}
              pathOpacity={b.ghost ? 0 : undefined}
              litOpacity={b.ghost ? 0 : undefined}
              active={on && !b.still}
              lit={on}
              playKey={playKey}
              duration={dur}
              delay={b.delay ?? Math.max(0, litOrder.indexOf(b)) * 0.12}
              measureKey={`${phone}-${W}`}
            />
          );
        })}
      </div>
      {f.caption ? (
        <p className={styles.frameCaption} aria-hidden="true">
          {f.caption}
        </p>
      ) : null}
      {steps?.length ? (
        <ol className={styles.steps}>
          {steps.map((s, i) => {
            const at = frameOfStep(i);
            const hold = () => at >= 0 && setHeld(at);
            return (
              <li key={i} className={i === f.step ? styles.stepOn : ""}>
                <button
                  type="button"
                  className={styles.stepButton}
                  aria-current={i === f.step ? "step" : undefined}
                  onMouseEnter={hold}
                  onMouseLeave={release}
                  onFocus={hold}
                  onBlur={release}
                  onClick={hold}
                >
                  {s}
                </button>
              </li>
            );
          })}
        </ol>
      ) : null}
      {stepper ? <div className={styles.stepper}>{stepper}</div> : null}
      {readout?.length ? (
        <div className={styles.readout} aria-hidden="true">
          <StatReadout items={readout.map((r) => ({ ...r, value: values[r.key] }))} />
        </div>
      ) : null}
      {children}
    </>
  );

  if (bare) return body;
  return (
    <Frame
      label={label}
      heading={heading}
      srSummary={srSummary}
      eyebrow={eyebrow}
      caption={caption}
      footer={footer}
      controls={toggle ? <MarketToggle label={toggle.label} options={toggle.options} value={toggle.value} onChange={toggle.onChange} /> : null}
      onReplay={replay && !loop && controls !== "stepper" && !controlled && frames.length > 1 ? play.replay : undefined}
      replayHidden={play.reduced}
    >
      {body}
    </Frame>
  );
}
