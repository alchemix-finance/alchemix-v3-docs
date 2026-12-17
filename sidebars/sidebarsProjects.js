/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  tutorialSidebar: [
    // -----------------------------
    // Landing page
    { type: "doc", id: "index", label: "Welcome" },

    //   Why Integrate
    {
      type: "category",
      label: "Why Integrate",
      className: "sidebarBold",
      collapsed: true,
      items: ["why-integrate/use-cases", "why-integrate/feature-comparison"],
    },

    //  How to Integrate
    {
      type: "category",
      label: "How to Integrate",
      className: "sidebarBold",
      collapsed: true,
      items: ["how-to/getting-started", "how-to/friendly-fork"],
    },

    // Support is one page, so it sits at the top level like Apply to Partner:
    // a group of one page would hide it behind a collapsed heading.
    "support/co-marketing",

    // The section's call to action, at the top level.
    "contact/apply-to-partner",

    "faq",
  ],
};
