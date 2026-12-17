import React from "react";
import DocBreadcrumbs from "@theme-original/DocBreadcrumbs";

// The breadcrumbs alone. The "Copy for LLMs" button sits at the foot of the
// page (src/theme/DocPaginator).
export default function DocBreadcrumbsWrapper(props) {
  return <DocBreadcrumbs {...props} />;
}
