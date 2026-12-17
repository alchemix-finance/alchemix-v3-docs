/**
 * User docs, grouped by what the reader came to do. The groups and their
 * order follow the app's own navigation (Earn, Borrow), so a page sits under
 * the name the reader just clicked in the app.
 *
 * Inside a group the concept comes first and the guide for it follows.
 *
 * The folder a page lives in is its group, so the URL matches the sidebar:
 * /user/earn/..., /user/borrow/..., /user/protocol/..., /user/trust/...
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
module.exports = {
  tutorialSidebar: [
    {
      type: "doc",
      id: "index",
      className: "sidebarBold",
      label: "Introduction",
    },
    {
      type: "doc",
      id: "quick-start",
      label: "Quick Start",
    },
    {
      type: "category",
      label: "Earn",
      className: "sidebarBold",
      collapsed: false,
      items: [
        "earn/mix-yield-token",
        "earn/mixed-yield",
        "earn/transmuter",
        "earn/fixed-yield",
        "earn/ecosystem-vaults",
      ],
    },
    {
      type: "category",
      label: "Borrow",
      className: "sidebarBold",
      collapsed: false,
      items: [
        "borrow/self-repaying-loans",
        "borrow/take-a-loan",
        "borrow/repay",
        "borrow/flash-repay",
        "borrow/withdraw",
        "borrow/redemption-rate",
        "borrow/liquidations",
      ],
    },
    {
      type: "category",
      label: "Protocol",
      className: "sidebarBold",
      collapsed: true,
      items: ["protocol/alassets", "protocol/peg", "protocol/fees"],
    },
    {
      type: "category",
      label: "Trust & Safety",
      className: "sidebarBold",
      collapsed: true,
      items: [
        "trust/risks",
        "trust/security",
        "trust/financial-reports",
      ],
    },
    "faq",
    "glossary",
    {
      type: "category",
      label: "Resources",
      className: "sidebarBold",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "resources/links",
          label: "Links & Resources",
        },
        {
          type: "link",
          href: "/governance/onchain/alcx-token",
          label: "ALCX Token",
        },
        {
          type: "doc",
          id: "resources/marketing-material",
          label: "Marketing Material",
        },
        {
          type: "doc",
          id: "resources/v3-migration",
          label: "V3 Migration & Mana",
        },
      ],
    },
  ],
};
