---
sidebar_position: 1
hide_title: true
title: Governance Process
description: "A proposal moves from a Discord draft to an AIP vote on Snapshot, and the DAO multisig executes passed AIPs."
---

import PageBanner from "@site/src/components/PageBanner";

<PageBanner title="Governance Process" />

The Alchemix DAO is currently run through a multisig of founders, contributors, and community members that executes decisions, with the community signaling through the Snapshot app. Proposals and their results are also viewable in the app at [alchemix.fi/governance](https://alchemix.fi/governance).

On-chain voting is being introduced incrementally; see [On-chain Governance](../intro.md) for the broader framework.

ALCX Tokens give holders governance rights over the direction of the protocol and use of the treasury. Community members may create proposals by following the community governance process. If you are interested in submitting a proposal to the Alchemix DAO, you must follow the process below.

If you want to apply directly for a grant, please see [Questbook](https://alchemix.questbook.app/).

## Community governance process

| Step | Where | What it needs |
| :--- | :---- | :------------ |
| 0: Draft proposal discussion | Discord server, fireside chats, DMs | A draft document to share |
| 1: Proposal draft | #governance-proposals channel of the Discord server | A new thread |
| 2: Community discussion | The proposal’s thread | Feedback from relevant contributors |
| 3: Off-chain signaling via Snapshot | [Alchemixed Opinions](https://snapshot.org/#/alchemixedopinions.eth) | A minimum of 5 days after Step 1 and Step 2. A minimum of 50 ALCX to post. Live for 3 days |
| 4: AIP | [Alchemix Proposal Snapshot](https://snapshot.org/#/alchemixstakers.eth) | Greater than 50% of the non-abstain vote “For” in Step 3, and a quorum of 5k ALCX voting |
| 5: AIP vote | [Alchemix Proposal Snapshot](https://snapshot.org/#/alchemixstakers.eth) | A quorum of 35k ALCX and more than 50% of the non-abstain vote For |

### Step 0: Draft proposal discussion

Gather sentiment for your proposal idea through discussion with the community in the Discord server, fireside chats, DMs with other community members, and writing a draft document to share. Refine your proposals with the comments and interests of the community.

### Step 1: Proposal draft

Post your proposal as a new thread in the #governance-proposals channel of the Discord server.

### Step 2: Community discussion

Ping any relevant contributors thus far in the thread and engage in discussion related to the proposal. This step is important, as you want your proposal to gather as much feedback as possible.

### Step 3: Off-chain signaling via Snapshot

After a minimum of 5 days after completing Step 1 AND Step 2, you may post your proposal to the “Alchemixed Opinions” Snapshot (the platform for Alchemix governance temperature checks).

**Snapshot link:** [Alchemixed Opinions](https://snapshot.org/#/alchemixedopinions.eth)

- A minimum of 50 ALCX is necessary to post a proposal. If you do not have 50 ALCX, you can ask someone with 50 ALCX to post on your behalf.
- Proposals will be live for 3 days.
- Voting options must only be For, Against, or Abstain.

### Step 4: AIP

If greater than 50% of the non-abstain vote is “For” and a quorum of 5k ALCX voting is met, the proposal will move to the official [Alchemix Proposal Snapshot](https://snapshot.org/#/alchemixstakers.eth) as an AIP (Alchemix Improvement Proposal).

### Step 5: AIP vote

Official AIPs have a quorum of 35k ALCX and pass with more than 50% of the non-abstain vote For. The result is a non-binding signal: the DAO multisig executes passed proposals at its discretion.

## Supplementary information

### The Alchemix Association

Under AIP-113, the DAO moved some operational work, including payroll, signing agreements, and marketing, to the Alchemix Association, a Swiss association funded by DAO grants. The Association holds no admin, pause, or upgrade powers over the protocol and cannot execute DAO proposals. Its own operations require 2 of 3 board signers.

### Common proposal types

- A change to the protocol treasury and how it is used.
- A change to protocol parameters (such as the Transmuter’s transmutation time or fees, or the Alchemist’s LTV and fee settings).
- A grant, donation, or funding request for a specific feature.
- Deploying a new protocol-related contract or upgrading an existing one by the core team (e.g., introducing a new yield strategy or launching on a new chain).

### What makes a good proposal?

1. The proposals should have a structure or format that makes giving context and background information easy.
2. The first item in the proposal should summarize only the action items on what is being proposed. To be as brief as possible, it should not include any justification. This section intends to detail every step necessary to execute the proposal.
3. The introduction of the proposal should be an introduction giving context to the reason for the proposal and what the body of the proposal contains. This section should include the necessary background information or minimum context to understand the proposal.
4. The body of the proposal should include an in-depth analysis and justification for what is being proposed. This section should include the area of impact, justification, charts and analysis, in-depth technical specifications, budget allocations, and implementation.
5. The end of the proposal should state the voting options that will appear on the snapshot and what they mean (For, Against, Abstain). This section should clarify what each voting option means in precise and direct language.
6. Any proposal that requires a high level of effort (new features, new deployments, grant requests etc) should identify who will do the work or who exactly will implement the proposal. For example, a poorly written proposal might suggest a new feature, while a well-written proposal suggests the feature and provides verification that the Core team is willing and able to build it, or specify who will build it if a third party is involved.

If a grant request is included, then there is more onus on the proposer to justify why they will be able to build the feature. Treasury actions and changing protocol parameters will typically only take a handful of multi-sig transactions - in these cases, it can be assumed that the multi-sig will carry out the proposal if passed.

## Learn more

- [ALCX Token](./alcx-token.md)
- [Contract Roles](../guides/contract-roles.md)
