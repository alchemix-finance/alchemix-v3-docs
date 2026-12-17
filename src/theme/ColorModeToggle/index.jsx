import React from "react";
import clsx from "clsx";

// The light and dark button in the header. Replaces Docusaurus's own toggle
// so it matches the search field beside it: the same hairline box, corner and
// height. Both icons are drawn and CSS shows the right one from
// html[data-theme], so the icon is right before the page hydrates.

const Sun = () => (
  <svg className="alxModeToggle__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
  </svg>
);

const Moon = () => (
  <svg className="alxModeToggle__moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);

export default function ColorModeToggle({ className, value, onChange }) {
  const next = value === "light" ? "dark" : "light";
  return (
    <div className={clsx("alxModeToggleWrap", className)}>
      <button
        type="button"
        className="alxModeToggle"
        onClick={() => onChange(next)}
        aria-label={`Switch to ${next} mode`}
        title={`Switch to ${next} mode`}
      >
        <Sun />
        <Moon />
      </button>
    </div>
  );
}
