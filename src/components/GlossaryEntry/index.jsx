import React from "react";
import { getTerm } from "@site/src/data/glossary";
import ArrowLink from "@site/src/components/ArrowLink";

// Renders one glossary entry's body (definition + concept link) from the shared
// glossary data. The heading above it stays in the Markdown source so the
// right-rail table of contents and the #anchor are generated normally. The
// concept link is drawn as the site's "go there next" button.
export default function GlossaryEntry({ id }) {
  const term = getTerm(id);
  if (!term) return null;

  return (
    <>
      <p>{term.definition}</p>
      {term.href ? (
        <ArrowLink>
          <a href={term.href}>{term.linkLabel}</a>
        </ArrowLink>
      ) : null}
    </>
  );
}
