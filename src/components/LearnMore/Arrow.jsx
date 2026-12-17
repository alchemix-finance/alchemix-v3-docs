import React from "react";

// The arrow on link cards and arrow links. Up and to the right for a link that
// leaves the docs.
export default function Arrow({ external = false, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {external ? <path d="M5 11 11 5M6 5h5v5" /> : <path d="M2.5 8h11M9.5 4l4 4-4 4" />}
    </svg>
  );
}
