import MDXComponents from "@theme-original/MDXComponents";
import Term from "@site/src/components/GlossaryTerm";
import GuideStart from "@site/src/components/GuideStart";
import Doors from "@site/src/components/Doors";
import Faq from "@site/src/components/Faq";
import ButtonLink from "@site/src/components/ButtonLink";
import ArrowLink from "@site/src/components/ArrowLink";
import LearnMore, { LearnMoreCard } from "@site/src/components/LearnMore";
import Formula from "@site/src/components/Explainers/Formula";
import MytAllocation from "@site/src/components/Explainers/figures/MytAllocation";
import TransmuterClaim from "@site/src/components/Explainers/figures/TransmuterClaim";
import LoanProjection from "@site/src/components/Explainers/figures/LoanProjection";
import EarmarkLanes from "@site/src/components/Explainers/figures/EarmarkLanes";
import CoverFlow from "@site/src/components/Explainers/figures/CoverFlow";
import BorrowExplorer from "@site/src/components/Explainers/figures/BorrowExplorer";
import LiquidationSteps from "@site/src/components/Explainers/figures/LiquidationSteps";
import PauseFlow from "@site/src/components/Explainers/figures/PauseFlow";
import GovernancePath from "@site/src/components/Explainers/figures/GovernancePath";
import FlashRepayExample from "@site/src/components/Explainers/figures/FlashRepayExample";
import LossExplorer from "@site/src/components/Explainers/figures/LossExplorer";
import AlcxSupply from "@site/src/components/Explainers/figures/AlcxSupply";
import { RiskCaps, RiskCap } from "@site/src/components/RiskCaps";
import StatStrip from "@site/src/components/StatStrip";
import StepLine from "@site/src/components/Explainers/StepLine";
import AmountBars from "@site/src/components/Explainers/AmountBars";
import Compare, { Side } from "@site/src/components/Explainers/Compare";

// Available in every .md / .mdx file without a per-file import.
//   <Term>        glossary popover
//   <GuideStart>  the video at the top of a step-by-step guide
//   <Doors>       the front-door panels on the Introduction
//   <Faq>         one question and its answer on a FAQ page
//   <ButtonLink>  a link drawn as a button
//   <Formula>     a calculation set in type (src/components/Explainers/Formula)
//   <RiskCaps>    the live MYT risk caps table, one row per chain; <RiskCap> is one cap inline
// The explainer figures (src/components/Explainers/figures), one idea each:
//   <MytAllocation>, <TransmuterClaim>, <LoanProjection>, <EarmarkLanes>,
//   <CoverFlow>, <BorrowExplorer>, <LiquidationSteps>, <LossExplorer>, <AlcxSupply>
// The unboxed forms (src/components/Explainers/README.md, "Unboxed forms"):
//   <StatStrip>   fact rows under a lead
//   <StepLine>    3 to 5 stops in order or over time
//   <AmountBars>  two or three amounts on one scale
//   <Compare>     two sides of one thing, each a <Side>
// Written by src/plugins/remark-link-cards.mjs from plain markdown, not by hand:
//   <LearnMore>, <LearnMoreCard>  the "Learn more" cards at the end of a page
//   <ArrowLink>   a "→" link on its own line, drawn as a button
export default {
  ...MDXComponents,
  Term,
  GuideStart,
  Doors,
  Faq,
  ButtonLink,
  ArrowLink,
  LearnMore,
  LearnMoreCard,
  Formula,
  MytAllocation,
  TransmuterClaim,
  LoanProjection,
  EarmarkLanes,
  CoverFlow,
  BorrowExplorer,
  LiquidationSteps,
  PauseFlow,
  GovernancePath,
  FlashRepayExample,
  LossExplorer,
  AlcxSupply,
  RiskCaps,
  RiskCap,
  StatStrip,
  StepLine,
  AmountBars,
  Compare,
  Side,
};
