import React from "react";
import DocPaginator from "@theme-original/DocPaginator";
import CopyForLLMButton from "@site/src/components/CopyForLLMButton";
import styles from "./styles.module.css";

// The foot of every docs page: the "Copy for LLMs" button, then the previous
// and next links. Above the title, beside the breadcrumbs, the button would
// be the first control on every page.
export default function DocPaginatorWrapper(props) {
  return (
    <>
      <div className={styles.tools}>
        <CopyForLLMButton />
      </div>
      <DocPaginator {...props} />
    </>
  );
}
