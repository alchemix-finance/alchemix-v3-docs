# Explainers

The figures used in the docs, and the blocks they are built from. Each figure is in `figures/` and is registered in `src/theme/MDXComponents.js`, so a page uses it without an import. Props are documented at the top of each component file.

## Blocks

| Block | Use it for |
|---|---|
| `Frame` | The wrapper every figure sits in: accessible name, screen-reader summary, the example's settings and results |
| `BeamStage` | A flow between tokens and contracts, with numbered steps |
| `BarChart` | Amounts compared side by side (`@nivo/bar`) |
| `TimeChart` | A value over time (`@nivo/line`) |
| `HealthSlider` | The health bar with a draggable LTV |
| `LtvTrack` | The health bar without a control |
| `Formula` | A calculation, one line per step |
| `Slider`, `MarketToggle` | Controls |
| `StatReadout`, `TokenLogo` | Labeled values and token marks |
| `AnimatedBeam` | A single beam, used by `BeamStage`. From Magic UI, MIT, attribution in the file |
| `useChainParams` | Live fees, LTV bounds and Transmuter terms, with fallbacks |
| `projectLoan` | Collateral and debt per period for the loan chart |

## Conventions

- Colors come from the `--b-*` tokens in `src/css/custom.css`. Copper is only for what a reader operates.
- Fees, LTV bounds and Transmuter terms are read from chain with `useChainParams` or `useAlchemixFees`. When a parameter changes, update the fallback values and `FALLBACK_DATE` too.
- In v3, debt falls only through redemptions or a manual repayment. Yield grows the collateral and never reduces debt.
- Every figure needs a `label` and an `srSummary`.
- The phone layout follows the width of the figure, not the window (`PHONE_MAX`, 560px). `BeamStage` takes `layout.phoneMax` for a row that needs more room.
- Reduced motion is handled inside the blocks: the final frame shows at once.

## CSS module class names

`src/css/custom.css` has global rules that match parts of class names, such as `[class*="wrap_"]`. Do not name a CSS module class `wrap`, `track`, `fill`, `grid`, `strip`, `stat`, `label`, `value`, `number`, `title` or `body`.

## Text export

`scripts/generate-llms-full.js` writes a text version of each figure. When you add a figure, add it to the `FIGURES` table in that script.
