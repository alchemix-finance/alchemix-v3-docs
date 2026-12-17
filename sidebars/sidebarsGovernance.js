/**
 * Governance docs, grouped by what the reader came to find. Files stay where
 * they are, so URLs are unchanged. Each page shows under its own title.
 *
 * onchain/governance-process is off-chain Snapshot voting today, even though
 * the file sits in /onchain/.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebarsGovernance = {
  tutorialSidebar: [
    "intro",
    "onchain/governance-process",
    "onchain/alcx-token",
    {
      type: "category",
      label: "Who Controls What",
      className: "sidebarBold",
      collapsed: false,
      items: ["guides/contract-roles", "guides/myt-strategies"],
    },
  ],
};

module.exports = sidebarsGovernance;
