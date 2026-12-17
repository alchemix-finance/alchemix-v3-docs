// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import remarkLinkCards from "./src/plugins/remark-link-cards.mjs";
import rehypeTableLabels from "./src/plugins/rehype-table-labels.mjs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Alchemix Docs",
  tagline: "Alchemix v3 documentation",
  favicon: "img/favicon.png",

  // Set the production url of your site here
  url: "https://docs.alchemix.fi",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "alchemix-finance", // Usually your GitHub org/user name.
  projectName: "alchemix-v3-docs", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },
  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        docsRouteBasePath: ["user", "dev", "governance", "projects"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          id: "default",
          path: "docs/user",
          routeBasePath: "user",
          sidebarPath: require.resolve("./sidebars/sidebarsUser.js"),
          // "Learn more" lists become link cards, "→" links become buttons.
          beforeDefaultRemarkPlugins: [remarkLinkCards],
          rehypePlugins: [rehypeTableLabels],
          editUrl:
            "https://github.com/alchemix-finance/alchemix-v3-docs/edit/main/",
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  plugins: [
    // Developer docs, /dev
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "dev",
        path: "docs/dev",
        routeBasePath: "dev",
        sidebarPath: require.resolve("./sidebars/sidebarsDev.js"),
        beforeDefaultRemarkPlugins: [remarkLinkCards],
        rehypePlugins: [rehypeTableLabels],
        // Docusaurus appends the doc path relative to the site dir (e.g.
        // "docs/dev/faq.md") to a string editUrl, so the base must NOT
        // repeat the docs/<section>/ segment.
        editUrl:
          "https://github.com/alchemix-finance/alchemix-v3-docs/edit/main/",
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],

    // Governance docs, /governance
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "governance",
        path: "docs/governance",
        routeBasePath: "governance",
        sidebarPath: require.resolve("./sidebars/sidebarsGovernance.js"),
        beforeDefaultRemarkPlugins: [remarkLinkCards],
        rehypePlugins: [rehypeTableLabels],
        editUrl:
          "https://github.com/alchemix-finance/alchemix-v3-docs/edit/main/",
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],

    // Integrations docs, /projects
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "projects",
        path: "docs/projects",
        routeBasePath: "projects",
        sidebarPath: require.resolve("./sidebars/sidebarsProjects.js"),
        beforeDefaultRemarkPlugins: [remarkLinkCards],
        rehypePlugins: [rehypeTableLabels],
        editUrl:
          "https://github.com/alchemix-finance/alchemix-v3-docs/edit/main/",
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],

    // Redirects
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            from: "/",
            to: "/user",
          },
          {
            from: "/resources/audits-and-reports/financial-reports",
            to: "/user/trust/financial-reports",
          },
          // User docs are grouped by goal: every old URL forwards to its new
          // home. The redirect keeps the #anchor and the query string.
          ...[
            ["/user/concepts/myt-and-yield", "/user/earn/mix-yield-token"],
            ["/user/tutorials/use-passive-myt", "/user/earn/mixed-yield"],
            ["/user/concepts/transmuter", "/user/earn/transmuter"],
            ["/user/tutorials/redeem-alassets", "/user/earn/fixed-yield"],
            ["/user/tutorials/ecosystem-vaults", "/user/earn/ecosystem-vaults"],
            ["/user/concepts/self-repaying-loans", "/user/borrow/self-repaying-loans"],
            ["/user/tutorials/borrowing-in-alchemix", "/user/borrow/take-a-loan"],
            ["/user/tutorials/repay-loan", "/user/borrow/repay"],
            ["/user/tutorials/withdraw", "/user/borrow/withdraw"],
            ["/user/concepts/redemption-rate", "/user/borrow/redemption-rate"],
            ["/user/concepts/liquidations", "/user/borrow/liquidations"],
            ["/user/concepts/alAssets", "/user/protocol/alassets"],
            ["/user/concepts/how-peg-is-maintained", "/user/protocol/peg"],
            ["/user/concepts/fees", "/user/protocol/fees"],
            ["/user/safety/risk-considerations", "/user/trust/risks"],
            ["/user/safety/security", "/user/trust/security"],
            ["/user/financial-reports", "/user/trust/financial-reports"],
            ["/user/independent-research", "/user/trust/financial-reports#outside-coverage"],
            // Pages folded into others.
            ["/user/trust/research", "/user/trust/financial-reports#outside-coverage"],
            ["/projects/support/brand-assets", "/projects/support/co-marketing#brand-assets"],
            ["/projects/support/security", "/user/trust/security"],
            ["/governance/onchain/onchain-governance-infrastructure", "/governance/intro"],
            // The section root has no page of its own, so /governance forwards to the intro.
            ["/governance", "/governance/intro"],
            ["/user/links", "/user/resources/links"],
            ["/user/marketing-material", "/user/resources/marketing-material"],
            ["/user/v3-migration", "/user/resources/v3-migration"],
          ].map(([from, to]) => ({ from, to })),
          // Removed pages. Old links go to the closest live page.
          {
            from: "/user/tutorials/deposit-and-borrow",
            to: "/user/borrow/take-a-loan",
          },
          {
            from: "/governance/onchain/how-to-vote",
            to: "/governance/onchain/governance-process",
          },
          {
            from: "/governance/onchain/vqalcx",
            to: "/governance/onchain/alcx-token",
          },
          {
            from: "/dev/faq",
            to: "/user/faq",
          },
          {
            from: "/user/tutorials/lending",
            to: "/user/earn/ecosystem-vaults",
          },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // announcementBar: {
      //   id: "beta-2025-audit",
      //   content:
      //     "<strong>Public BETA:</strong> These docs are in active development. Expect gaps and changes. " +
      //     '<a href="https://discord.gg/alchemix">Get support</a> · ' +
      //     '<a href="https://github.com/alchemix-finance/alchemix-v3-docs/issues/new">Report an issue</a>',
      //   backgroundColor: "#0d0e10",
      //   textColor: "#f5c09a",
      //   isCloseable: true,
      // },
      //   announcementBar: {
      //   id: "v3_launch2",
      //   content:
      //     '🎉 <b>Alchemix V3 is live! </b><a target="_blank" rel="noopener noreferrer" href="https://app.alchemix.fi">Launch App</a>',
      //   backgroundColor: "#f5c09a",
      //   textColor: "#1b1b1d",
      //   isCloseable: true,
      // },
      // The link preview card. When the card is re-rendered, save it under a new
      // file name so link previews drop their cached copy.
      image: "img/docs-social-card.png",
      metadata: [
        { property: "og:image:width", content: "2400" },
        { property: "og:image:height", content: "1260" },
        { property: "og:image:alt", content: "Alchemix v3 docs: a protocol for saving, borrowing, and earning fixed-yield returns." },
        { name: "twitter:image:alt", content: "Alchemix v3 docs: a protocol for saving, borrowing, and earning fixed-yield returns." },
      ],
      colorMode: {
        defaultMode: "dark", // start in dark
        disableSwitch: false, // the light/dark button in the header
        respectPrefersColorScheme: false, // ignore OS preference
      },
      navbar: {
        // title: "Alchemix",
        logo: {
          alt: "Alchemix Logo",
          src: "img/alchemix-full.svg",
          href: "/user",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "Users",
          },
          {
            type: "docSidebar",
            sidebarId: "devSidebar",
            docsPluginId: "dev",
            position: "left",
            label: "Developers",
          },
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            docsPluginId: "governance",
            position: "left",
            label: "Governance",
          },
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            docsPluginId: "projects",
            position: "left",
            label: "Integrations",
          },
          {
            href: "https://github.com/alchemix-finance/alchemix-v3-docs",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Documentation",
            items: [
              {
                label: "Users",
                to: "/user",
              },
              {
                label: "Developers",
                to: "/dev",
              },
              {
                label: "Governance",
                to: "/governance/intro",
              },
              {
                label: "Integrations",
                to: "/projects",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Alchemix App",
                href: "https://alchemix.fi/",
              },
              {
                label: "Discord",
                href: "https://discord.gg/alchemix",
              },
              {
                label: "X (Twitter)",
                href: "https://x.com/AlchemixFi",
              },
              {
                label: "Newsletter",
                href: "https://alchemixfi.substack.com/",
              },
            ],
          },
          {
            title: "More",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/alchemix-finance",
              },
              {
                label: "Forum",
                href: "https://forum.alchemix.fi/public/",
              },
              {
                label: "DefiLlama",
                href: "https://defillama.com/protocol/alchemix",
              },
              {
                label: "Snapshot",
                href: "https://snapshot.org/#/alchemixstakers.eth",
              },
            ],
          },
        ],
        logo: {
          alt: "Alchemix Logo",
          src: "img/alchemix-full.svg",
          href: "https://alchemix.fi/",
          width: 160,
        },
        copyright: `Copyright © 2020 - ${new Date().getFullYear()} Alchemix Labs.
        <br>
        <span style="font-size: 0.75em;">
        All rights reserved, no guarantees given. DeFi tools are not toys. Use at your own risk.
      </span>`,
      },
      // Code blocks stay Coal in both modes, so both use the dark colors.
      prism: {
        theme: prismThemes.dracula,
      },
    }),
};

export default config;
