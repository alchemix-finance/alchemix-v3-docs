import React from "react";
import TocMarker from "@site/src/components/TocMarker";
import PageGrain from "@site/src/components/PageGrain";

// Wraps the entire app; persists across client-side route changes.
// Mounts the marker on the contents rail and the page's film grain. The
// reading-progress bar (src/components/ReadingProgress) is not mounted: it
// carries no information on short pages. Mount it here to bring it back.
export default function Root({ children }) {
  return (
    <>
      {children}
      <TocMarker />
      <PageGrain />
    </>
  );
}
